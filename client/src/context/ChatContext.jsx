import { createContext, useContext, useEffect, useState } from 'react';
import { db, auth } from '../firebaseConfig';
import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
    doc,
    setDoc,
    getDoc
} from 'firebase/firestore';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';

const ChatContext = createContext();

export function useChat() {
    return useContext(ChatContext);
}

export function ChatProvider({ children }) {
    const [user, setUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sessionId, setSessionId] = useState(localStorage.getItem('chatSessionId'));
    const [isOpen, setIsOpen] = useState(false);

    // Initialize Auth and Session
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);

                // Always ensure sessionId matches current auth user to prevent permission issues
                const currentUid = currentUser.uid;
                if (sessionId !== currentUid) {
                    setSessionId(currentUid);
                    localStorage.setItem('chatSessionId', currentUid);
                }

                // Ensure chat document exists in Firestore
                const chatRef = doc(db, 'chats', currentUid);
                const chatSnap = await getDoc(chatRef);

                if (!chatSnap.exists()) {
                    await setDoc(chatRef, {
                        createdAt: serverTimestamp(),
                        lastMessage: 'Welcome to Numerano Support!',
                        lastMessageTime: serverTimestamp(),
                        unreadCount: 0,
                        participantName: 'Visitor ' + currentUid.slice(0, 4)
                    });

                    // Add initial welcome message
                    await addDoc(collection(db, 'chats', currentUid, 'messages'), {
                        text: "Hi there! 👋 How can we help you today?",
                        sender: 'admin',
                        timestamp: serverTimestamp()
                    });
                }
            } else {
                // Auto login anonymously
                try {
                    await signInAnonymously(auth);
                } catch (error) {
                    console.error("Auth error:", error);
                    if (error.code === 'auth/admin-restricted-operation') {
                        alert("⚠️ CRITICAL: Anonymous Authentication is disabled in Firebase Console.\n\nPlease go to Firebase Console > Authentication > Sign-in method and enable 'Anonymous'.");
                    }
                }
            }
            setLoading(false);
        });

        return unsubscribe;
    }, [sessionId]);

    // Listen for messages
    useEffect(() => {
        if (!sessionId) return;

        const q = query(
            collection(db, 'chats', sessionId, 'messages'),
            orderBy('timestamp', 'asc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setMessages(msgs);
        });

        return unsubscribe;
    }, [sessionId]);

    const sendMessage = async (text) => {
        if (!text.trim() || !sessionId) return;

        try {
            await addDoc(collection(db, 'chats', sessionId, 'messages'), {
                text,
                sender: 'user',
                timestamp: serverTimestamp()
            });

            // Update chat summary
            await setDoc(doc(db, 'chats', sessionId), {
                lastMessage: text,
                lastMessageTime: serverTimestamp(),
                unreadCount: 1 // Increment logic would be better server-side, but this is simple start
            }, { merge: true });

        } catch (error) {
            console.error("Error sending message:", error);
            alert("Message failed to send: " + error.code + " - " + error.message);
        }
    };

    const toggleChat = () => setIsOpen(!isOpen);

    const value = {
        user,
        messages,
        loading,
        sendMessage,
        isOpen,
        toggleChat
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
}
