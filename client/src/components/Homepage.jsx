import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import {
    Calculator, Brain, PenTool, Globe, Zap, Palette,
    ArrowRight, Star, Trophy, Users, Rocket,
    Scroll, Sparkles, Feather
} from 'lucide-react';

const FloatingBackground = () => {
    // Floating magical symbols
    const elements = [...Array(20)].map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        scale: Math.random() * 0.8 + 0.6,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 5,
        type: ['rune', 'equation', 'scroll', 'quill', 'sparkle'][Math.floor(Math.random() * 5)]
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#090518]">
            {/* 1. Chamber Atmosphere: Deep Purple/Black Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a2e_0%,_#000000_100%)] z-0" />

            {/* 2. Magical Grid Floor/Ceiling Effect - High Vis */}
            <div className="absolute inset-0 opacity-20 z-0"
                style={{
                    backgroundImage: 'radial-gradient(#a600ff 2px, transparent 2px)',
                    backgroundSize: '50px 50px'
                }}
            />

            {/* 3. Floating Items (Gold & Cyan Theme) */}
            {elements.map((el) => (
                <motion.div
                    key={el.id}
                    className="absolute"
                    initial={{ x: `${el.x}vw`, y: `${el.y}vh`, opacity: 0 }}
                    animate={{
                        y: [`${el.y}vh`, `${el.y - 15}vh`, `${el.y}vh`],
                        rotate: [0, 10, -10, 0],
                        opacity: [0.2, 0.6, 0.2]
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        delay: el.delay,
                        ease: "easeInOut"
                    }}
                    style={{
                        scale: el.scale,
                        color: el.type === 'sparkle' ? '#ffd700' : (Math.random() > 0.5 ? '#a600ff' : '#00d4ff')
                    }}
                >
                    {el.type === 'rune' && <div className="text-3xl font-serif">ᚱ</div>} {/* Rune */}
                    {el.type === 'equation' && <div className="text-xl font-mono opacity-80">∫ dx</div>}
                    {el.type === 'scroll' && <Scroll className="w-10 h-10 opacity-70" />}
                    {el.type === 'quill' && <Feather className="w-8 h-8 opacity-70" />}
                    {el.type === 'sparkle' && <Sparkles className="w-6 h-6 animate-pulse" />}
                </motion.div>
            ))}

            {/* 4. Ambient Fog / Mana Pools */}
            <motion.div
                animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-[-20%] left-[-20%] w-[50vw] h-[50vw] bg-purple-900/20 rounded-full blur-[120px]"
            />
            <motion.div
                animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.2, 1] }}
                transition={{ duration: 10, repeat: Infinity, delay: 2 }}
                className="absolute bottom-[-20%] right-[-20%] w-[60vw] h-[60vw] bg-blue-900/20 rounded-full blur-[120px]"
            />
        </div>
    );
};

const EventGalaxyMap = () => {
    const planets = [
        { id: 1, name: "Treasure Planet", event: "MathQuest", color: "#FFD700", size: 80, x: 20, y: 30, icon: Globe },
        { id: 2, name: "Speed Sector", event: "Rapid-Fire", color: "#4DEEEA", size: 60, x: 50, y: 15, icon: Zap },
        { id: 3, name: "Logic Core", event: "BrainWar", color: "#F000FF", size: 90, x: 80, y: 40, icon: Brain },
        { id: 4, name: "Reality Rift", event: "MIRL Challenge", color: "#74EE15", size: 70, x: 30, y: 70, icon: Users },
        { id: 5, name: "Algo Asteroids", event: "AlgoCraft", color: "#FFA500", size: 50, x: 60, y: 80, icon: Calculator },
        { id: 6, name: "Art Nebula", event: "GeoArt", color: "#A600FF", size: 85, x: 85, y: 85, icon: Palette },
    ];

    const [hovered, setHovered] = useState(null);

    return (
        <div className="relative w-full h-[600px] bg-[#050510] rounded-3xl border border-slate-800 overflow-hidden shadow-2xl my-12 group perspective-1000">
            {/* Dynamic Starfield */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse" />

            <div className="absolute top-4 left-6 z-20">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Rocket className="text-neon-blue" /> Event Universe
                </h3>
                <p className="text-xs text-slate-400">Explore the Numerano Galaxy</p>
            </div>

            {/* Connecting Lines (Constellation Effect) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                <motion.path
                    d="M 20% 30% L 50% 15% L 80% 40% L 85% 85% L 60% 80% L 30% 70% Z"
                    fill="none"
                    stroke="#4DEEEA"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                />
            </svg>

            {planets.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute cursor-pointer flex flex-col items-center justify-center z-10"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    whileHover={{ scale: 1.2, zIndex: 50 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    onMouseEnter={() => setHovered(p.id)}
                    onMouseLeave={() => setHovered(null)}
                >
                    {/* Planet Body */}
                    <div
                        className="w-full h-full rounded-full flex items-center justify-center relative shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                        style={{
                            background: `radial-gradient(circle at 30% 30%, ${p.color}, #000)`,
                            boxShadow: `0 0 20px ${p.color}40`
                        }}
                    >
                        <p.icon className="text-white drop-shadow-md w-1/3 h-1/3" />
                        {/* Orbit Ring */}
                        <div className="absolute inset-[-10px] rounded-full border border-white/10 animate-[spin_10s_linear_infinite]"
                            style={{ borderTopColor: p.color }} />
                    </div>

                    {/* Tooltip Label */}
                    <AnimatePresence>
                        {hovered === p.id && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                className="absolute top-full mt-2 bg-black/80 backdrop-blur-md border border-slate-700 px-4 py-2 rounded-xl text-center w-40 pointer-events-none"
                            >
                                <div className="text-neon-blue font-bold text-sm">{p.name}</div>
                                <div className="text-white text-xs font-light">{p.event}</div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}
        </div>
    );
};

const EventCard = ({ title, desc, icon: Icon, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className={`bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-${color} hover:bg-slate-800/80 transition-all group`}
    >
        <div className={`w-12 h-12 rounded-lg bg-${color}/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
            <Icon className={`text-${color} w-6 h-6`} />
        </div>
        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-2">{title}</h3>
        <p className="text-slate-400 text-sm">{desc}</p>
    </motion.div>
);

const SpiritAnimalGame = () => {
    const [status, setStatus] = useState('idle'); // idle, spinning, revealed
    const [animal, setAnimal] = useState(null);

    const animals = [
        { name: "The Calculating Phoenix 🔥", desc: "Rises from wrong answers stronger. Loves probability flames." },
        { name: "The Geometric Unicorn 🦄", desc: "Lives in a world of triangles and perfect 60° angles." },
        { name: "The Derivative Dragon 🐉", desc: "Breathes fire whenever slopes increase too fast." },
        { name: "The Algebra Wizard 🧙‍♂️", desc: "Can make X disappear with a single wave of the wand." },
        { name: "The Analytical Eagle 🦅", desc: "Sees patterns from miles away—especially sequences." },
        { name: "The Slow-But-Correct Tortoise 🐢", desc: "Takes time… but never makes a calculation mistake." },
        { name: "The Lightning Integrator ⚡", desc: "Solves complex integrals instantly in its head." },
        { name: "The Sneaky Statistician Fox 🦊", desc: "Never gives a straight answer—only probabilities." },
        { name: "The Panda of Polynomials 🐼", desc: "Cute, fluffy, but extremely dangerous with the quadratic formula." },
        { name: "The Wolf of Logic 🐺", desc: "Understands truth tables better than human emotions." },
        { name: "The Octopus of Optimization 🐙", desc: "Solves 8 problems at once and still asks for more." },
        { name: "The Matrix Serpent 🐉", desc: "Lives in a world of transformations, det(A) decides its mood." },
        { name: "The Frost Penguin of Geometry 🐧", desc: "Slides only on perfect straight lines." },
        { name: "The Probability Tiger 🐯", desc: "Attacks unpredictably… with 70% accuracy." },
        { name: "The Golden Lion of Fibonacci 🦁", desc: "Roars in the sequence: 1, 1, 2, 3, 5, 8…" },
        { name: "The Bayesian Bear 🐻", desc: "Updates beliefs after every snack." },
        { name: "The Hyperbola Rabbit 🐰", desc: "Runs fast but never crosses its boundaries." },
        { name: "The Froggy of Fractals 🐸", desc: "Jumps infinitely but gets smaller each time." },
        { name: "The Parrot of Pythagoras 🦜", desc: "Only speaks in right angles." },
        { name: "The Chaos Butterfly 🦋", desc: "Flaps once → causes complex equations in DSCE." },
        { name: "The Linear Mustang 🐴", desc: "Moves only in straight lines, hates curves." },
        { name: "The Discrete Unicorn 🦄", desc: "Appears only in countable infinite sets. (Rare!)" }
    ];

    const spin = () => {
        setStatus('spinning');
        let interval;
        let counter = 0;

        // Fast cycle effect
        interval = setInterval(() => {
            setAnimal(animals[Math.floor(Math.random() * animals.length)]);
            counter++;
            if (counter > 20) { // Stop after ~2 seconds
                clearInterval(interval);
                const finalAnimal = animals[Math.floor(Math.random() * animals.length)];
                setAnimal(finalAnimal);
                setStatus('revealed');
            }
        }, 100);
    };

    return (
        <div className="bg-slate-900/80 border border-neon-pink/30 rounded-2xl p-8 text-center max-w-md mx-auto backdrop-blur-md relative overflow-hidden shadow-[0_0_50px_rgba(255,0,153,0.2)]">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-purple via-neon-pink to-neon-yellow" />

            <h4 className="text-2xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-orange-400">
                Math Spirit Animal 🔮
            </h4>

            <div className="min-h-[160px] flex flex-col items-center justify-center mb-6">
                <AnimatePresence mode="wait">
                    {status === 'idle' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-slate-400 italic"
                        >
                            Which mathematical creature guards your soul?
                        </motion.div>
                    )}

                    {status === 'spinning' && (
                        <motion.div
                            key="spinning"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1.1, opacity: 1 }}
                            exit={{ scale: 1.5, opacity: 0 }}
                            className="text-3xl font-bold text-neon-blue blur-[1px]"
                        >
                            {animal?.name}
                        </motion.div>
                    )}

                    {status === 'revealed' && (
                        <motion.div
                            key="revealed"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="relative z-10"
                        >
                            <div className="text-4xl mb-3">{animal.name.split(' ').pop()}</div> {/* Emoji */}
                            <h3 className="text-xl font-bold text-white mb-2">{animal.name}</h3>
                            <p className="text-sm text-neon-yellow font-medium bg-black/40 p-2 rounded-lg">
                                {animal.desc}
                            </p>
                            {/* Confetti Particles (Mock visual) */}
                            <div className="absolute -inset-10 pointer-events-none">
                                {[...Array(6)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 1, y: 0 }}
                                        animate={{ opacity: 0, y: -50, x: (i - 3) * 20 }}
                                        transition={{ duration: 1 }}
                                        className="absolute top-1/2 left-1/2 w-2 h-2 bg-neon-pink rounded-full"
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={spin}
                disabled={status === 'spinning'}
                className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all ${status === 'spinning'
                    ? 'bg-slate-700 cursor-not-allowed'
                    : 'bg-gradient-to-r from-neon-purple to-neon-pink shadow-[0_0_20px_rgba(240,0,255,0.4)]'
                    }`}
            >
                {status === 'idle' ? '✨ Summon Spirit ✨' : status === 'spinning' ? 'Summoning...' : '🔄 Re-Roll Fate'}
            </motion.button>
        </div>
    );
};

// ... (MiniGame removed from here)

export default function Homepage({ onRegister }) {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    return (
        <div className="w-full min-h-screen relative overflow-hidden" ref={targetRef}>
            {/* Magical Atmosphere */}
            <FloatingBackground />

            {/* Hero Section */}
            <section className="min-h-screen flex flex-col items-center justify-center relative p-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center"
                >
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="w-24 h-24 mx-auto mb-6 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-xl rotate-45 blur-sm opacity-80"
                    />
                    <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple mb-4">
                        NUMERANO
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-8 font-light tracking-wide">
                        The Mathematics Club of DSCE
                    </p>
                    <p className="text-slate-400 max-w-md mx-auto mb-10">
                        Logic. Strategy. Art. Fun. <br />
                        Welcome to a world where math is the ultimate adventure.
                    </p>

                    <motion.button
                        onClick={onRegister}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 mx-auto hover:bg-neon-blue hover:text-white transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    >
                        START JOURNEY <ArrowRight className="w-5 h-5" />
                    </motion.button>
                </motion.div>
            </section>

            {/* About Numerano */}
            <section className="py-24 px-6 md:px-20 bg-black/30 backdrop-blur-sm border-t border-slate-800">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6 text-neon-blue">About Numerano</h2>
                        <p className="text-slate-300 leading-relaxed mb-6">
                            Numerano is the official Mathematics Club of <span className="text-white font-bold">Dayananda Sagar College of Engineering</span>.
                            We are a community that believes mathematics is not just a subject — it’s creativity, logic, strategy, and art.
                        </p>
                        <p className="text-slate-300 leading-relaxed">
                            Whether you love numbers, logic puzzles, or simply enjoy brainstorming with friends,
                            Numerano welcomes you to a place where great minds collide.
                        </p>
                    </div>
                    <div className="relative">
                        <SpiritAnimalGame />
                    </div>
                </div>
            </section>

            {/* PhestoMatrix Section */}
            <section className="py-24 px-6 md:px-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/5 to-transparent pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-orange-400">
                        PhestoMatrix
                    </h2>
                    <p className="text-xl text-slate-300">
                        Numerano’s Flagship Annual Festival
                    </p>
                    <p className="mt-6 text-slate-400 leading-relaxed max-w-2xl mx-auto">
                        A celebration of mathematics blended with creativity, technology, teamwork, and fun.
                        It brings together students from all departments to compete, collaborate, and experience the fascinating world of math.
                    </p>

                    {/* Universe Map Visualization */}
                    <div className="mt-12 px-4">
                        <EventGalaxyMap />
                    </div>
                </div>

                {/* Events Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    <EventCard
                        title="MathQuest Treasure Hunt"
                        desc="Solve riddles and follow clues hidden across campus."
                        icon={Globe}
                        color="neon-blue"
                        delay={0.1}
                    />
                    <EventCard
                        title="Rapid-Fire Showdown"
                        desc="Lightning quiz testing pattern recognition and mental math."
                        icon={Zap}
                        color="neon-yellow"
                        delay={0.2}
                    />
                    <EventCard
                        title="BrainWar Logic Arena"
                        desc="Mind-bending logical mysteries and paradox battles."
                        icon={Brain}
                        color="neon-pink"
                        delay={0.3}
                    />
                    <EventCard
                        title="MIRL Challenge"
                        desc="Apply math to real-world problems in creative ways."
                        icon={Users}
                        color="green-400"
                        delay={0.4}
                    />
                    <EventCard
                        title="AlgoCraft"
                        desc="Design smart strategies using logic and flow (No Code)."
                        icon={Calculator}
                        color="orange-400"
                        delay={0.5}
                    />
                    <EventCard
                        title="GeoArt Symmetry"
                        desc="Create stunning geometric artworks using patterns."
                        icon={Palette}
                        color="purple-400"
                        delay={0.6}
                    />
                </div>
            </section>

            {/* Why Join */}
            <section className="py-24 px-6 bg-slate-900/50">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-12 text-white">Why Join Numerano?</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { text: "Improve Logical Thinking", icon: Brain },
                            { text: "Innovative Competitions", icon: Trophy },
                            { text: "Showcase Creativity", icon: Star },
                            { text: "Meet Like-minded Students", icon: Users },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-6 bg-black/40 rounded-xl border border-slate-800 flex flex-col items-center"
                            >
                                <item.icon className="w-8 h-8 text-neon-blue mb-4" />
                                <h4 className="font-bold text-slate-200">{item.text}</h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/20 to-transparent pointer-events-none" />
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="relative z-10"
                >
                    <h2 className="text-4xl md:text-6xl font-black mb-8 text-white">
                        READY TO ENTER THE ARENA?
                    </h2>
                    <motion.button
                        onClick={onRegister}
                        whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(77,238,234,0.6)" }}
                        whileTap={{ scale: 0.9 }}
                        className="px-12 py-6 bg-gradient-to-r from-neon-blue to-neon-purple text-white text-xl font-bold rounded-full flex items-center gap-3 mx-auto shadow-2xl"
                    >
                        <Rocket className="w-6 h-6 animate-bounce" />
                        REGISTER FOR EVENT
                    </motion.button>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-900">
                <p>&copy; {new Date().getFullYear()} Numerano - DSCE Math Club. All Calculations Reserved.</p>
            </footer>
        </div>
    );
}
