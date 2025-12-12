import { useState, useEffect, useRef } from 'react';
import { db, auth } from '../../firebaseConfig';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Send, User, MessageSquare } from 'lucide-react';

export default function AdminChat() {
    const [chats, setChats] = useState([]);
    const [selectedChatId, setSelectedChatId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [reply, setReply] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const messagesEndRef = useRef(null);

    // simple login for admin (replace with robust auth if needed later)
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            setIsAuthenticated(true);
        } catch (error) {
            alert("Invalid Admin Credentials");
        }
    };

    // Check global auth state on mount
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(user => {
            if (user) setIsAuthenticated(true);
        });
        return unsubscribe;
    }, []);

    // Load active chats
    useEffect(() => {
        if (!isAuthenticated) return;

        // Fallback query if index is missing (try without orderBy first if you see errors)
        const q = query(collection(db, 'chats'), orderBy('lastMessageTime', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const chatsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setChats(chatsData);
        }, (error) => {
            console.error("Error fetching chats:", error);
            alert("Error fetching chats: " + error.message);
        });
        return unsubscribe;
    }, [isAuthenticated]);

    // Load messages for selected chat
    useEffect(() => {
        if (!selectedChatId) return;

        const q = query(
            collection(db, 'chats', selectedChatId, 'messages'),
            orderBy('timestamp', 'asc')
        );
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });

        // Mark as read
        updateDoc(doc(db, 'chats', selectedChatId), { unreadCount: 0 });

        return unsubscribe;
    }, [selectedChatId]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!reply.trim() || !selectedChatId) return;

        await addDoc(collection(db, 'chats', selectedChatId, 'messages'), {
            text: reply,
            sender: 'admin',
            timestamp: serverTimestamp()
        });

        await updateDoc(doc(db, 'chats', selectedChatId), {
            lastMessage: reply,
            lastMessageTime: serverTimestamp()
        });

        setReply('');
    };

    if (!isAuthenticated) {
        return (
            <div className="fixed inset-0 bg-black flex items-center justify-center z-[100]">
                <form onSubmit={handleLogin} className="bg-slate-900 p-8 rounded-xl border border-neon-purple w-96">
                    <h2 className="text-2xl text-white font-bold mb-6">Admin Access</h2>
                    <input
                        type="email"
                        placeholder="Admin Email"
                        className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full mb-6 p-3 rounded bg-slate-800 text-white"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button className="w-full bg-neon-purple text-white p-3 rounded font-bold">Login</button>
                    {/* Dev hint: Create user in firebase console manually */}
                </form>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black z-[100] flex text-white font-sans">
            {/* Sidebar */}
            <div className="w-1/3 bg-slate-900 border-r border-slate-800 flex flex-col">
                <div className="p-4 border-b border-slate-800 font-bold text-xl flex items-center gap-2">
                    <MessageSquare className="text-neon-pink" /> Inbox
                </div>
                <div className="flex-1 overflow-y-auto">
                    {chats.map(chat => (
                        <div
                            key={chat.id}
                            onClick={() => setSelectedChatId(chat.id)}
                            className={`p-4 border-b border-slate-800 cursor-pointer hover:bg-slate-800 transition-colors ${selectedChatId === chat.id ? 'bg-slate-800 border-l-4 border-neon-purple' : ''}`}
                        >
                            <div className="flex justify-between mb-1">
                                <span className="font-bold text-neon-blue">{chat.participantName || 'Visitor'}</span>
                                <span className="text-xs text-slate-500">
                                    {chat.lastMessageTime?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <div className="text-sm text-slate-400 truncate">{chat.lastMessage}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-slate-950">
                {selectedChatId ? (
                    <>
                        <div className="p-4 border-b border-slate-800 bg-slate-900/50">
                            <h3 className="font-bold flex items-center gap-2">
                                <User size={18} />
                                {chats.find(c => c.id === selectedChatId)?.participantName}
                                <span className="text-xs font-normal text-slate-500 ml-2">ID: {selectedChatId}</span>
                            </h3>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[70%] px-4 py-2 rounded-xl text-sm ${msg.sender === 'admin' ? 'bg-neon-purple text-white' : 'bg-slate-800 text-slate-200'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        <form onSubmit={handleSend} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-4">
                            <input
                                autoFocus
                                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 text-white focus:outline-none focus:border-neon-purple"
                                placeholder="Type a reply..."
                                value={reply}
                                onChange={e => setReply(e.target.value)}
                            />
                            <button type="submit" className="bg-neon-pink p-3 rounded-lg text-white hover:bg-pink-600">
                                <Send size={20} />
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-slate-600">
                        Select a conversation to start chatting
                    </div>
                )}
            </div>
        </div>
    );
}
