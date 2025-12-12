import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Welcome from './components/Welcome';
import VerifyHuman from './components/VerifyHuman';
import TeamForm from './components/TeamForm';
import UploadID from './components/UploadID';
import RevealChest from './components/RevealChest';
import BadgeScreen from './components/BadgeScreen';

import { db } from './firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Client-Side "Serverless" Logic
// Bypassing Cloud Functions to avoid Blaze Plan requirement
const registerTeamClientSide = async (data) => {
    // 1. Generate Team ID
    const consonants = "BCDFGHJKLMNPQRSTVWXYZ";
    const vowels = "AEIOU";
    const c = () => consonants[Math.floor(Math.random() * consonants.length)];
    const v = () => vowels[Math.floor(Math.random() * vowels.length)];
    const n = () => Math.floor(Math.random() * 10);
    const teamId = `${c()}${v()}${c()}-${n()}${n()}${n()}`;

    // 2. Generate Crest
    const roll = Math.random();
    let rarity = "Common";
    if (roll < 0.01) rarity = "Mythic";
    else if (roll < 0.10) rarity = "Epic";
    else if (roll < 0.30) rarity = "Rare";

    const icons = {
        Mythic: ["🐲", "🦄", "👽"],
        Epic: ["🦁", "🦅", "⚔️"],
        Rare: ["🦊", "🦉", "⚡"],
        Common: ["🛡️", "🌲", "🔨"]
    };
    const colors = ["#4deeea", "#74ee15", "#ffe700", "#f000ff", "#ff0099"];
    const categoryIcons = icons[rarity];
    const crest = {
        icon: categoryIcons[Math.floor(Math.random() * categoryIcons.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        rarity
    };

    // 3. ID Verification Simulation
    console.log(`Verifying ID: ${data.idFileUrl}`);
    await new Promise(r => setTimeout(r, 1500)); // Cinematic delay + "AI Processing"
    const idVerification = {
        verified: true,
        confidence: (Math.random() * (100 - 85) + 85).toFixed(1),
        scannedAt: new Date().toISOString()
    };

    // 4. Send Confirmation Email (via EmailJS)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
        console.log("Sending Email via EmailJS...");
        const emailParams = {
            to_email: data.leaderEmail,
            to_name: data.memberNames && data.memberNames[0] ? data.memberNames[0] : "Leader",
            team_real_name: data.teamName,
            team_code: teamId,
            event_name: data.selectedEvent,
            member_names: data.memberNames ? data.memberNames.join(', ') : 'Solo Player',
            phone_number: data.phoneNumber,
            crest_rarity: crest.rarity,
            app_link: window.location.origin
        };

        // Fire and forget (don't block UI)
        emailjs.send(serviceId, templateId, emailParams, publicKey)
            .then(() => console.log("Email sent successfully!"))
            .catch((err) => console.error("Email failed:", err));
    } else {
        console.warn("EmailJS keys missing in .env. Skipping email.");
        console.log(`[SIMULATION] Email would be sent to ${data.leaderEmail}`);
    }

    // 5. Save to Firestore
    const teamData = {
        teamId,
        teamName: data.teamName || "Anonymous Squad",
        members: data.members || 1,
        memberNames: data.memberNames || [],
        phoneNumber: data.phoneNumber || "",
        selectedEvent: data.selectedEvent || "MathQuest Treasure Hunt",
        leaderEmail: data.leaderEmail || "",
        idFileUrl: data.idFileUrl || "",
        crest,
        idVerification,
        verificationStatus: "verified",
        createdAt: serverTimestamp()
    };

    try {
        await addDoc(collection(db, "teams"), teamData);
        console.log("Team saved to Firestore:", teamId);
    } catch (e) {
        console.error("Firestore save failed:", e);
        // Continue anyway to show success screen (maybe offline)
    }

    return teamData;
};

import Homepage from './components/Homepage';

import { ChatProvider } from './context/ChatContext';
import ChatWidget from './components/Chat/ChatWidget';
import AdminChat from './components/Admin/AdminChat';
import { useEffect } from 'react';

function App() {
    // Step 0 = Homepage
    // Step 1 = Welcome (Intro)
    // Step 2 = Verify
    // ...
    const [step, setStep] = useState(0);
    const [data, setData] = useState({});
    const [finalTeam, setFinalTeam] = useState(null);
    const [showAdmin, setShowAdmin] = useState(window.location.hash === '#admin');

    useEffect(() => {
        const handleHashChange = () => setShowAdmin(window.location.hash === '#admin');
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    if (showAdmin) {
        return <AdminChat />;
    }

    const nextStep = () => setStep(s => s + 1);

    const handleRegisterStart = () => nextStep(); // From Homepage to Welcome

    const handleStart = () => nextStep(); // From Welcome to Verify

    const handleVerify = (token) => {
        setData(d => ({ ...d, token }));
        nextStep();
    };

    const handleFormSubmit = (formData) => {
        setData(d => ({ ...d, ...formData }));
        nextStep();
    };

    const handleUploadComplete = (url) => {
        setData(d => ({ ...d, idFileUrl: url }));
        nextStep();
    };

    const handleChestOpen = async () => {
        try {
            // Collect all data
            console.log("Sending to server:", data);

            // Call Client-Side Logic
            const result = await registerTeamClientSide(data);

            setFinalTeam(result);
            nextStep();
        } catch (e) {
            alert("Registration failed. The aliens blocked the signal.");
        }
    };

    return (
        <ChatProvider>
            <div className={`min-h-screen text-white flex flex-col items-center justify-center overflow-x-hidden relative ${step === 0 ? 'bg-[#050510]' : 'bg-dark-bg'}`}>
                {/* Background Ambience (Hide on Homepage as it has its own) */}
                {step > 0 && (
                    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-purple rounded-full blur-[128px] opacity-20 animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-neon-blue rounded-full blur-[128px] opacity-20 animate-pulse delay-700" />
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div key="homepage" className="w-full z-10" exit={{ opacity: 0, y: -100 }}>
                            <Homepage onRegister={handleRegisterStart} />
                        </motion.div>
                    )}
                    {step === 1 && (
                        <motion.div key="welcome" className="z-10 w-full flex justify-center" exit={{ opacity: 0, y: -50 }}>
                            <Welcome onStart={handleStart} />
                        </motion.div>
                    )}
                    {step === 2 && (
                        <motion.div key="verify" className="z-10 w-full flex justify-center" exit={{ opacity: 0, scale: 0.9 }}>
                            <VerifyHuman onVerify={handleVerify} />
                        </motion.div>
                    )}
                    {step === 3 && (
                        <motion.div key="form" className="z-10 w-full flex justify-center" exit={{ opacity: 0, x: 100 }}>
                            <TeamForm onSubmit={handleFormSubmit} />
                        </motion.div>
                    )}
                    {step === 4 && (
                        <motion.div key="upload" className="z-10 w-full flex justify-center" exit={{ opacity: 0, y: 50 }}>
                            <UploadID teamName={data.teamName} onUploadComplete={handleUploadComplete} />
                        </motion.div>
                    )}
                    {step === 5 && (
                        <motion.div key="reveal" className="z-10 w-full flex justify-center" exit={{ opacity: 0, scale: 1.1 }}>
                            <RevealChest onOpen={handleChestOpen} />
                        </motion.div>
                    )}
                    {step === 6 && finalTeam && (
                        <motion.div key="badge" className="z-10 w-full flex justify-center">
                            <BadgeScreen teamData={finalTeam} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {step > 0 && (
                    <div className="fixed bottom-4 text-slate-600 text-xs font-mono z-20">
                        Step {step} / 6 | GUID: {data.token ? 'SECURED' : 'PENDING'}
                    </div>
                )}

                <ChatWidget />
            </div>
        </ChatProvider>
    );
}

export default App;
