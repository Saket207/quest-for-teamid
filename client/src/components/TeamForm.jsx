import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function TeamForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        teamName: '',
        members: 2,
        leaderEmail: '',
        phoneNumber: '',
        memberNames: ['', ''],
        selectedEvent: 'MathQuest Treasure Hunt' // Default
    });

    const events = [
        "MathQuest Treasure Hunt",
        "Numerano Rapid-Fire Showdown",
        "BrainWar Logic Arena",
        "MIRL: Math-In-Real-Life Challenge",
        "AlgoCraft Strategy Builder",
        "GeoArt Symmetry Contest"
    ];

    // Update memberNames array when size changes
    useEffect(() => {
        setFormData(prev => {
            const currentSize = prev.memberNames.length;
            const newSize = prev.members;
            if (currentSize === newSize) return prev;

            const newNames = [...prev.memberNames];
            if (newSize > currentSize) {
                // Add empty slots
                for (let i = 0; i < newSize - currentSize; i++) newNames.push('');
            } else {
                // Trim
                newNames.length = newSize;
            }
            return { ...prev, memberNames: newNames };
        });
    }, [formData.members]);

    const handleMemberNameChange = (index, value) => {
        const newNames = [...formData.memberNames];
        newNames[index] = value;
        setFormData({ ...formData, memberNames: newNames });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full max-w-lg bg-dark-card/80 p-8 rounded-2xl border border-neon-purple shadow-[0_0_30px_rgba(240,0,255,0.15)] relative overflow-hidden my-4"
        >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue via-neon-pink to-neon-yellow" />

            <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-orange-400">
                Team Registration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-neon-blue text-sm font-bold mb-2">Team Name</label>
                    <input
                        required
                        type="text"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
                        placeholder="e.g. The Quantum Quokkas"
                        value={formData.teamName}
                        onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-neon-blue text-sm font-bold mb-2">Squad Size</label>
                        <input
                            required
                            type="number"
                            min="1"
                            max="4"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
                            value={formData.members}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val > 0 && val <= 4) setFormData({ ...formData, members: val });
                            }}
                        />
                        <p className="text-pink-500 text-xs mt-1 font-bold">Max 4 Members</p>
                    </div>

                    <div>
                        <label className="block text-neon-blue text-sm font-bold mb-2">Phone Number</label>
                        <input
                            required
                            type="tel"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
                            placeholder="+1 234..."
                            value={formData.phoneNumber}
                            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        />
                    </div>
                </div>

                {/* Dynamic Member Names */}
                <div className="space-y-3">
                    <label className="block text-neon-blue text-sm font-bold">Member Names</label>
                    {formData.memberNames.map((name, index) => (
                        <motion.input
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            required
                            type="text"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
                            placeholder={`Member ${index + 1} Name`}
                            value={name}
                            onChange={(e) => handleMemberNameChange(index, e.target.value)}
                        />
                    ))}
                </div>

                <div>
                    <label className="block text-neon-blue text-sm font-bold mb-2">Select Event</label>
                    <select
                        required
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
                        value={formData.selectedEvent}
                        onChange={(e) => setFormData({ ...formData, selectedEvent: e.target.value })}
                    >
                        {events.map(event => (
                            <option key={event} value={event}>{event}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-neon-blue text-sm font-bold mb-2">Leader Email</label>
                    <input
                        required
                        type="email"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all"
                        placeholder="leader@example.com"
                        value={formData.leaderEmail}
                        onChange={(e) => setFormData({ ...formData, leaderEmail: e.target.value })}
                    />
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-bold text-white shadow-lg text-lg"
                >
                    Lock It In 🔒
                </motion.button>
            </form>
        </motion.div>
    );
}
