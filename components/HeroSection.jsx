// components/HeroSection.jsx
'use client'
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Cpu, Database, Braces, Terminal, Server, Cloud, Lock, LineChart, Palette, BarChart, Monitor, GitBranch, Settings, Shield, Zap, Coffee, FileText, WifiIcon, Layers, Github, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMounted, setIsMounted] = useState(false);
    const [iconPositions, setIconPositions] = useState([]);
    const [codePositions, setCodePositions] = useState([]);

    const specializations = [
        { text: "MERN Stack Development", icon: <Globe className="text-indigo-500" /> },
        { text: "UI/UX Design", icon: <Palette className="text-pink-500" /> },
        { text: "Data Analysis", icon: <BarChart className="text-blue-500" /> },
        { text: "C++, Python, Java", icon: <Code className="text-emerald-500" /> },
        { text: "Database Management", icon: <Database className="text-amber-500" /> },
        { text: "Data Visualization", icon: <LineChart className="text-red-500" /> },
        { text: "Machine Learning", icon: <Cpu className="text-teal-500" /> },
    ];

    const domains = [
        { icon: <Code />, text: "Software Development" },
        { icon: <Globe />, text: "Web Engineering" },
        { icon: <Cpu />, text: "Computer Architecture" },
        { icon: <Database />, text: "Data Systems" },
        { icon: <Server />, text: "Network Infrastructure" },
    ];

    // Enhanced tech icon set with more options
    const techIcons = [
        { icon: <Code size={32} />, color: "from-blue-300/20 to-blue-400/20" },
        { icon: <Braces size={32} />, color: "from-purple-300/20 to-purple-400/20" },
        { icon: <Database size={32} />, color: "from-green-300/20 to-green-400/20" },
        { icon: <Terminal size={32} />, color: "from-slate-300/20 to-slate-400/20" },
        { icon: <Server size={32} />, color: "from-orange-300/20 to-orange-400/20" },
        { icon: <Cloud size={32} />, color: "from-sky-300/20 to-sky-400/20" },
        { icon: <LineChart size={32} />, color: "from-red-300/20 to-red-400/20" },
        { icon: <Lock size={32} />, color: "from-yellow-300/20 to-yellow-400/20" },
        { icon: <GitBranch size={32} />, color: "from-emerald-300/20 to-emerald-400/20" },
        { icon: <Settings size={32} />, color: "from-gray-300/20 to-gray-400/20" },
        { icon: <Shield size={32} />, color: "from-indigo-300/20 to-indigo-400/20" },
        { icon: <Zap size={32} />, color: "from-amber-300/20 to-amber-400/20" },
        { icon: <Coffee size={32} />, color: "from-brown-300/20 to-brown-400/20" },
        { icon: <Github size={32} />, color: "from-slate-300/20 to-slate-400/20" },
        { icon: <WifiIcon size={32} />, color: "from-cyan-300/20 to-cyan-400/20" },
        { icon: <Layers size={32} />, color: "from-pink-300/20 to-pink-400/20" },
    ];

    // Enhanced code terms with more programming concepts
    const codeShapes = [
        "{ }", "[ ]", "( )", "</>", "/**/", "# ", "$ ", "// ", "def()", "=>", "function()", "import", "class", "const", "let", "var",
        "async", "await", "try {...}", "if()", "for()", "while()", ".then()", "useState", "useEffect", "API", "REST", "JSON", "export",
        "props", "callback", "npm", "yarn", "git", "docker", "jsx", "tsx", "css", "html", "&&", "||", "===", "!==", "+="
    ];

    useEffect(() => {
        setIsMounted(true);

        // Calculate positions only on client side
        const calculatePositions = () => {
            // Create a grid to ensure better distribution
            const gridCellWidth = window.innerWidth / 6;
            const gridCellHeight = window.innerHeight / 6;

            const grid = Array(6).fill().map(() => Array(6).fill(false));
            const newIconPositions = [];
            const newCodePositions = [];

            // Create a function to get a random position within a grid cell
            const getRandomPosInCell = (row, col) => {
                const baseX = col * gridCellWidth;
                const baseY = row * gridCellHeight;
                return {
                    x: baseX + Math.random() * (gridCellWidth * 0.8),
                    y: baseY + Math.random() * (gridCellHeight * 0.8)
                };
            };

            // Distribute icons (one per grid cell, maximum of 16)
            let iconCount = 0;
            for (let i = 0; i < 6 && iconCount < 16; i++) {
                for (let j = 0; j < 6 && iconCount < 16; j++) {
                    // Skip some cells randomly to avoid perfect grid layout
                    if (Math.random() > 0.7) continue;

                    const pos = getRandomPosInCell(i, j);
                    newIconPositions.push({
                        size: Math.random() * 70 + 50,
                        x: pos.x,
                        y: pos.y,
                        icon: techIcons[Math.floor(Math.random() * techIcons.length)]
                    });
                    grid[i][j] = true;
                    iconCount++;
                }
            }

            // Distribute code terms (in remaining cells, maximum of 20)
            let codeCount = 0;
            for (let i = 0; i < 6 && codeCount < 20; i++) {
                for (let j = 0; j < 6 && codeCount < 20; j++) {
                    // Skip cells that already have icons
                    if (grid[i][j]) continue;
                    // Skip some cells randomly
                    if (Math.random() > 0.8) continue;

                    const pos = getRandomPosInCell(i, j);
                    newCodePositions.push({
                        x: pos.x,
                        y: pos.y,
                        text: codeShapes[Math.floor(Math.random() * codeShapes.length)]
                    });
                    codeCount++;
                }
            }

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

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    };

    return (
        <>
            <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-sky-50 to-indigo-50 py-16 lg:py-24 flex items-center justify-center">
                {/* Dynamic background elements */}
                {isMounted && (
                    <div className="absolute inset-0 overflow-hidden">
                        {iconPositions.map((pos, i) => (
                            <motion.div
                                key={`icon-${i}`}
                                className={`absolute rounded-lg bg-gradient-to-br ${pos.icon.color} backdrop-blur-sm p-4 flex items-center justify-center text-indigo-600/70`}
                                style={{ width: pos.size, height: pos.size }}
                                initial={{
                                    x: pos.x,
                                    y: pos.y,
                                    opacity: 0.2 + Math.random() * 0.2,
                                    rotate: Math.random() * 30 - 15
                                }}
                                animate={{
                                    x: [pos.x, pos.x + (Math.random() * 100 - 50)],
                                    y: [pos.y, pos.y + (Math.random() * 100 - 50)],
                                    opacity: [0.2, 0.4, 0.2],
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
                                className="absolute text-lg font-mono text-indigo-600/50"
                                initial={{
                                    x: pos.x,
                                    y: pos.y,
                                    opacity: 0.3 + Math.random() * 0.2,
                                    scale: 0.8 + Math.random() * 0.5
                                }}
                                animate={{
                                    x: [pos.x, pos.x + (Math.random() * 100 - 50)],
                                    y: [pos.y, pos.y + (Math.random() * 100 - 50)],
                                    opacity: [0.3, 0.45, 0.3],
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
                            className="w-full lg:w-1/2 max-w-xl text-center lg:text-left p-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.h1
                                className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-violet-500 to-purple-500 text-transparent bg-clip-text mb-6"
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
                                            className={`absolute flex items-center justify-center md:justify-center gap-3 w-full transition-all duration-500 ease-in-out ${index === currentIndex
                                                ? "top-0 opacity-100 translate-y-0"
                                                : "top-full opacity-0 -translate-y-4"
                                                }`}
                                        >
                                            <div className="p-2 bg-black rounded-lg shadow-inner">
                                                {spec.icon}
                                            </div>
                                            <span className="text-xl p-2 font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                                                {spec.text}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.p
                                className="text-fuchsia-600 mb-10 text-xl"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                            >
                                {/* Don't just code. Create. Lead. Inspire.
                                <br /> */}
                                Success is not about knowing everything, but about being willing to learn anything.
                            </motion.p>

                            <motion.div
                                className="flex gap-5 mb-12 md:mb-0 justify-center lg:justify-start"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.8 }}
                            >
                                <motion.button
                                    onClick={() => scrollToSection('projects')}
                                    className="px-6 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-medium rounded-lg shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-1"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    View My Work
                                </motion.button>
                                <motion.button
                                    onClick={() => scrollToSection('contact')}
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
                                        className="absolute z-10 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-4 border-violet-500 shadow-xl"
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