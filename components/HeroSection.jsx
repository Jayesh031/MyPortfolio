// components/HeroSection.jsx
'use client'
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Cpu, Database, Braces, Terminal, Server, Cloud, Lock, LineChart, Palette, BarChart, Monitor } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMounted, setIsMounted] = useState(false);
    const [iconPositions, setIconPositions] = useState([]);
    const [codePositions, setCodePositions] = useState([]);

    const specializations = [
        { text: "Web Development", icon: <Globe className="text-indigo-500" /> },
        { text: "UI/UX Design", icon: <Palette className="text-pink-500" /> },
        { text: "Data Analysis", icon: <BarChart className="text-blue-500" /> },
        { text: "Full Stack Development", icon: <Code className="text-emerald-500" /> },
        { text: "Database Management", icon: <Database className="text-amber-500" /> },
        { text: "Frontend Development", icon: <Monitor className="text-purple-500" /> },
        { text: "Data Visualization", icon: <LineChart className="text-red-500" /> },
        { text: "System Architecture", icon: <Cpu className="text-teal-500" /> },
    ];

    const domains = [
        { icon: <Code />, text: "Software Development" },
        { icon: <Globe />, text: "Web Engineering" },
        { icon: <Cpu />, text: "Computer Architecture" },
        { icon: <Database />, text: "Data Systems" },
        { icon: <Server />, text: "Network Infrastructure" },
    ];

    const techIcons = [
        { icon: <Code size={32} />, color: "from-blue-300/20 to-blue-400/20" },
        { icon: <Braces size={32} />, color: "from-purple-300/20 to-purple-400/20" },
        { icon: <Database size={32} />, color: "from-green-300/20 to-green-400/20" },
        { icon: <Terminal size={32} />, color: "from-slate-300/20 to-slate-400/20" },
        { icon: <Server size={32} />, color: "from-orange-300/20 to-orange-400/20" },
        { icon: <Cloud size={32} />, color: "from-sky-300/20 to-sky-400/20" },
        { icon: <LineChart size={32} />, color: "from-red-300/20 to-red-400/20" },
        { icon: <Lock size={32} />, color: "from-yellow-300/20 to-yellow-400/20" },
    ];

    const codeShapes = [
        "{ }", "[ ]", "( )", "</>", "/**/", "# ", "$ ", "// ", "def()", "=>", "function()", "import", "class", "const", "let", "var"
    ];

    useEffect(() => {
        setIsMounted(true);

        // Calculate positions only on client side
        const calculatePositions = () => {
            const newIconPositions = Array(10).fill().map(() => ({
                size: Math.random() * 80 + 40,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                icon: techIcons[Math.floor(Math.random() * techIcons.length)]
            }));

            const newCodePositions = Array(15).fill().map(() => ({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                text: codeShapes[Math.floor(Math.random() * codeShapes.length)]
            }));

            setIconPositions(newIconPositions);
            setCodePositions(newCodePositions);
        };

        calculatePositions();
        window.addEventListener('resize', calculatePositions);
        return () => window.removeEventListener('resize', calculatePositions);
    }, []);

    useEffect(() => {
        // Auto-scroll through specializations
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % specializations.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-sky-50 to-indigo-50 py-16 lg:py-24 flex items-center justify-center">
                {/* Dynamic background elements */}
                {isMounted && (
                    <div className="absolute inset-0 overflow-hidden">
                        {iconPositions.map((pos, i) => (
                            <motion.div
                                key={`icon-${i}`}
                                className={`absolute rounded-lg bg-gradient-to-br ${pos.icon.color} backdrop-blur-sm p-4 flex items-center justify-center text-indigo-600/40`}
                                style={{ width: pos.size, height: pos.size }}
                                initial={{
                                    x: pos.x,
                                    y: pos.y,
                                    opacity: 0.1 + Math.random() * 0.2,
                                    rotate: Math.random() * 30 - 15
                                }}
                                animate={{
                                    x: [pos.x, pos.x + (Math.random() * 100 - 50)],
                                    y: [pos.y, pos.y + (Math.random() * 100 - 50)],
                                    opacity: [0.1, 0.3, 0.1],
                                    rotate: [Math.random() * 30 - 15, Math.random() * 30 - 15]
                                }}
                                transition={{
                                    duration: 15 + Math.random() * 15,
                                    repeat: Infinity,
                                    repeatType: "reverse"
                                }}
                            >
                                {pos.icon.icon}
                            </motion.div>
                        ))}

                        {codePositions.map((pos, i) => (
                            <motion.div
                                key={`code-${i}`}
                                className="absolute text-lg font-mono text-indigo-600/30"
                                initial={{
                                    x: pos.x,
                                    y: pos.y,
                                    opacity: 0.1 + Math.random() * 0.2,
                                    scale: 0.8 + Math.random() * 0.5
                                }}
                                animate={{
                                    x: [pos.x, pos.x + (Math.random() * 100 - 50)],
                                    y: [pos.y, pos.y + (Math.random() * 100 - 50)],
                                    opacity: [0.1, 0.25, 0.1],
                                }}
                                transition={{
                                    duration: 20 + Math.random() * 20,
                                    repeat: Infinity,
                                    repeatType: "reverse"
                                }}
                            >
                                {pos.text}
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Main content container */}
                <div className="container mx-auto px-6 md:px-8 lg:px-12 relative flex items-center justify-center">
                    <div className="flex flex-col lg:flex-row pt-14 lg:pt-6 items-center justify-center gap-12 lg:gap-16 w-full max-w-7xl">
                        <motion.div
                            className="w-full lg:w-1/2 max-w-xl text-center lg:text-left"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.h1
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-indigo-900 mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <span className="block">Hi, I'm</span>
                                <span className="bg-gradient-to-r from-sky-600 via-purple-600 to-indigo-600 text-transparent bg-clip-text">
                                    Jayesh Ambekar
                                </span>
                            </motion.h1>

                            <motion.div
                                className="
                            flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 text-xl md:text-2xl text-indigo-800 mb-2 lg:justify-start"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                <h2 className="text-xl md:text-2xl font-bold whitespace-nowrap">
                                    I Specialize in
                                </h2>

                                <div className="relative h-16 overflow-hidden w-full md:w-64">
                                    {specializations.map((spec, index) => (
                                        <div
                                            key={index}
                                            className={`absolute flex items-center justify-center md:justify-start gap-3 w-full transition-all duration-500 ease-in-out ${index === currentIndex
                                                ? "top-0 opacity-100 translate-y-0"
                                                : "top-full opacity-0 -translate-y-4"
                                                }`}
                                        >
                                            <div className="p-2 bg-black rounded-lg shadow-inner">
                                                {spec.icon}
                                            </div>
                                            <span className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                                                {spec.text}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.p
                                className="text-indigo-700/80 mb-10 text-lg"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                            >
                                Don’t just code. Create. Lead. Inspire.
                                <br />
                                Success is not about knowing everything, but about being willing to learn anything.
                            </motion.p>

                            <motion.div
                                className="flex gap-5 mb-12 md:mb-0 justify-center lg:justify-start"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.8 }}
                            >
                                <motion.button
                                    className="px-6 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-medium rounded-lg shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-1"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    View My Work
                                </motion.button>
                                <motion.button
                                    className="px-6 py-3 bg-white/80 backdrop-blur-sm border border-sky-400 text-indigo-600 font-medium rounded-lg shadow-lg hover:bg-sky-50 transition-all hover:-translate-y-1"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Contact Me
                                </motion.button>
                            </motion.div>
                        </motion.div>

                        {/* Profile image section with deferred orbiting icons */}
                        {isMounted && (
                            <motion.div
                                className="w-full lg:w-1/2 flex justify-center"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                            >
                                <div className="relative w-80 md:w-96 lg:w-[32rem] h-80 md:h-96 lg:h-[32rem] flex items-center justify-center">
                                    <motion.div
                                        className="absolute z-10 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-4 border-white shadow-xl"
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ duration: 0.8, delay: 0.7 }}
                                    >
                                        <div className="relative w-full h-full">
                                            <Image
                                                src="/main.png"
                                                alt="Your Profile"
                                                layout="fill"
                                                objectFit="cover"
                                                priority
                                            />
                                        </div>
                                    </motion.div>
                                    {/* Orbiting icons */}
                                    {[0, 1, 2, 3, 4].map((i) => {
                                        const angle = (i * (2 * Math.PI / 5));
                                        const radius = window.innerWidth >= 1024 ? 190 : 130; // lg breakpoint (1024px)
                                        const delay = i * 0.2;
                                        const iconX = Math.cos(angle) * radius;
                                        const iconY = Math.sin(angle) * radius;

                                        return (
                                            <motion.div
                                                key={i}
                                                className="absolute w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-sky-500/90 to-indigo-500/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg shadow-purple-300/20 z-20"
                                                initial={{
                                                    x: iconX,
                                                    y: iconY,
                                                    opacity: 0
                                                }}
                                                animate={{
                                                    x: iconX,
                                                    y: iconY,
                                                    opacity: 1,
                                                    rotate: [0, 360]
                                                }}
                                                transition={{
                                                    opacity: { duration: 0.8, delay },
                                                    rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                                                }}
                                            >
                                                {i === 0 && <Code size={28} className="text-white" />}
                                                {i === 1 && <Database size={28} className="text-white" />}
                                                {i === 2 && <Globe size={28} className="text-white" />}
                                                {i === 3 && <Cpu size={28} className="text-white" />}
                                                {i === 4 && <Braces size={28} className="text-white" />}
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}