import { motion } from 'framer-motion';
import { useState } from 'react';

export default function RevealChest({ onOpen }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = async () => {
        if (isOpen) return;
        setIsOpen(true);
        // Trigger parent logic, which handles API call
        onOpen();
    };

    // Simple SVG Chest
    const chestVariants = {
        closed: { scale: 1, rotate: 0 },
        hover: { scale: 1.05, rotate: [0, -2, 2, -2, 0], transition: { duration: 0.5 } },
        open: { scale: 1.2, transition: { duration: 0.5 } }
    };

    const lidVariants = {
        closed: { rotateX: 0, originY: 1 },
        open: { rotateX: -120, transition: { duration: 0.8, type: "spring" } }
    };

    const glowVariants = {
        initial: { opacity: 0, scale: 0.5 },
        open: { opacity: 1, scale: 2, rotate: 180, transition: { duration: 1, repeat: Infinity, repeatType: "mirror" } }
    };

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h2 className="text-3xl font-bold mb-12 text-neon-pink">Tap to Unseal</h2>

            <div className="relative cursor-pointer" onClick={handleClick} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
                {/* Glow effect behind */}
                <motion.div
                    variants={glowVariants}
                    initial="initial"
                    animate={isOpen ? "open" : "initial"}
                    className="absolute inset-0 bg-neon-yellow blur-3xl rounded-full opacity-0"
                />

                <motion.svg
                    width="200"
                    height="200"
                    viewBox="0 0 100 100"
                    variants={chestVariants}
                    animate={isOpen ? "open" : (isHovered ? "hover" : "closed")}
                    className="relative z-10"
                >
                    {/* Chest Base */}
                    <path d="M10 40 L90 40 L85 90 L15 90 Z" fill="#4B0082" stroke="#4deeea" strokeWidth="2" />
                    {/* Keyhole */}
                    <circle cx="50" cy="65" r="5" fill="#ffe700" />

                    {/* Chest Lid (Animated) */}
                    <motion.g variants={lidVariants} initial="closed" animate={isOpen ? "open" : "closed"}>
                        <path d="M10 40 C 10 20, 90 20, 90 40 Z" fill="#6A0DAD" stroke="#4deeea" strokeWidth="2" />
                        <rect x="45" y="35" width="10" height="10" fill="#ffe700" />
                    </motion.g>
                </motion.svg>

                {/* Confetti (Fake CSS particles could be added here, simplified for now) */}
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: 0, y: -100 }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 text-4xl"
                    >
                        ✨✨✨
                    </motion.div>
                )}
            </div>

            <p className="mt-8 text-slate-400 animate-pulse">
                {isOpen ? "Unlocking the mysteries of the universe..." : "Mystery Chest contains 1 Rare Team ID and 0 cookies."}
            </p>
        </div>
    );
}
