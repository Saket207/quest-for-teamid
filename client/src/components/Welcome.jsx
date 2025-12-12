import { motion } from 'framer-motion';

export default function Welcome({ onStart }) {
    return (
        <div className="flex flex-col items-center justify-center p-8 text-center space-y-8 max-w-md w-full">
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="text-8xl"
            >
                🐞
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl font-bold font-gaming text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink drop-shadow-[0_0_10px_rgba(77,238,234,0.5)]"
            >
                Enter the Guild Hall
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-slate-300 text-lg"
            >
                "Bobby the Bug welcomes you. Please don't step on him."
            </motion.p>

            <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(240,0,255,0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                className="px-8 py-4 bg-gradient-to-r from-neon-pink to-purple-600 rounded-xl font-bold text-xl shadow-lg border border-white/20"
            >
                Start Journey
            </motion.button>
        </div>
    );
}
