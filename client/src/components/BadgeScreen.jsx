import { motion } from 'framer-motion';

export default function BadgeScreen({ teamData }) {
    const { teamName, teamId, crest } = teamData || {
        teamName: "Unknown Squad",
        teamId: "ERR-404",
        crest: { icon: "❓", color: "#888" }
    };

    return (
        <div className="flex flex-col items-center w-full max-w-md">
            <motion.div
                initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="relative bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border-4 border-double border-neon-yellow shadow-[0_0_50px_rgba(255,231,0,0.3)] w-full text-center"
            >
                <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 bg-neon-yellow text-black font-bold px-4 py-1 rounded-full text-sm">
                    OFFICIAL GUILD MEMBER
                </div>

                <div
                    className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center text-6xl shadow-inner border-2 border-white/10"
                    style={{ backgroundColor: crest.color || '#333' }}
                >
                    {crest.icon || '🛡️'}
                </div>

                <h1 className="text-3xl font-bold text-white mb-2">{teamName}</h1>
                <div className="text-neon-blue font-mono text-xl mb-4 tracking-widest">{teamId}</div>

                <p className="text-slate-400 text-sm italic border-t border-slate-800 pt-4 mt-2">
                    "Team registered! The universe claps slowly."
                </p>
            </motion.div>

            <div className="flex gap-4 mt-8">
                <button className="px-6 py-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition" onClick={() => alert("Image saved (pretend)!")}>
                    Download PNG ⬇️
                </button>
                <button className="px-6 py-2 bg-neon-pink text-white rounded-lg font-bold hover:bg-pink-600 transition" onClick={() => alert("Shared to the void!")}>
                    Share 🚀
                </button>
            </div>
        </div>
    );
}
