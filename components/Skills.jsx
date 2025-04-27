'use client'
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Code2,
    Database,
    Globe,
    BrainCircuit,
    BarChart3,
    Server,
    Monitor,
    Layout,
    Palette,
    FileCode,
    Bot,
    ChevronRight,
    Sparkles,
    Menu,
    X
} from 'lucide-react';

export default function SkillsPage() {
    const [activeTab, setActiveTab] = useState('all');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Skills data organized by category
    const skills = {
        languages: [
            { name: "C", icon: <Code2 size={18} />, level: 85, color: "bg-blue-500" },
            { name: "C++", icon: <Code2 size={18} />, level: 82, color: "bg-blue-600" },
            { name: "Java", icon: <FileCode size={18} />, level: 88, color: "bg-purple-600" },
            { name: "Python", icon: <FileCode size={18} />, level: 92, color: "bg-violet-500" },
            { name: "SQL / PL-SQL", icon: <Database size={18} />, level: 90, color: "bg-indigo-500" },
        ],
        databases: [
            { name: "DBMS/RDBMS", icon: <Database size={18} />, level: 83, color: "bg-violet-500" },
            { name: "Oracle", icon: <Server size={18} />, level: 85, color: "bg-blue-400" },
            { name: "MySQL", icon: <Server size={18} />, level: 87, color: "bg-purple-400" },
            { name: "MongoDB", icon: <Database size={18} />, level: 80, color: "bg-violet-400" },
        ],
        frontend: [
            { name: "HTML", icon: <Layout size={18} />, level: 95, color: "bg-blue-500" },
            { name: "CSS", icon: <Palette size={18} />, level: 90, color: "bg-indigo-400" },            
            { name: "React.js", icon: <Globe size={18} />, level: 88, color: "bg-blue-600" },
            { name: "Next.js", icon: <Globe size={18} />, level: 85, color: "bg-purple-600" },
            { name: "Tailwind CSS", icon: <Palette size={18} />, level: 93, color: "bg-indigo-500" },
        ],
        backend: [
            { name: "JavaScript", icon: <FileCode size={18} />, level: 92, color: "bg-violet-500" },
            { name: "Node.js", icon: <Server size={18} />, level: 87, color: "bg-blue-500" },
            { name: "Express.js", icon: <Server size={18} />, level: 85, color: "bg-purple-500" },
        ],
        data: [
            { name: "Data Science", icon: <BarChart3 size={18} />, level: 84, color: "bg-blue-500" },
            { name: "Power BI", icon: <BarChart3 size={18} />, level: 86, color: "bg-indigo-500" },
            { name: "Machine Learning", icon: <BrainCircuit size={18} />, level: 80, color: "bg-purple-600" },
            { name: "AI Tools", icon: <Bot size={18} />, level: 88, color: "bg-violet-500" },
        ]
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 300, damping: 24 }
        }
    };

    // Mobile menu animation variants
    const mobileMenuVariants = {
        closed: {
            opacity: 0,
            y: -20,
            transition: {
                staggerChildren: 0.05,
                staggerDirection: -1
            }
        },
        open: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.07,
                delayChildren: 0.1
            }
        }
    };

    const mobileItemVariants = {
        closed: { opacity: 0, y: -10 },
        open: { opacity: 1, y: 0 }
    };

    // Filter skills based on active tab
    const getFilteredSkills = () => {
        if (activeTab === 'all') {
            return [
                ...skills.languages,
                ...skills.databases,
                ...skills.frontend,
                ...skills.backend,
                ...skills.data
            ];
        }
        return skills[activeTab] || [];
    };

    const tabs = [
        { id: 'all', label: 'All Skills', icon: <Sparkles size={16} /> },
        { id: 'languages', label: 'Languages', icon: <Code2 size={16} /> },
        { id: 'databases', label: 'Databases', icon: <Database size={16} /> },
        { id: 'frontend', label: 'Frontend', icon: <Monitor size={16} /> },
        { id: 'backend', label: 'Backend', icon: <Server size={16} /> },
        { id: 'data', label: 'Data & AI', icon: <BrainCircuit size={16} /> }
    ];

    // Function to handle tab selection on both mobile and desktop
    const handleTabSelect = (tabId) => {
        setActiveTab(tabId);
        setMobileMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-sky-50 to-indigo-50 p-4 md:p-8 lg:p-12">
            <div className="max-w-6xl mx-auto">
                {/* Header Section - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-8 md:mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 relative inline-block">
                        <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-4 p-2">
                            Technical Skills
                        </span>
                        <motion.div
                            className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-violet-500 to-purple-400"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        />
                    </h1>
                    <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto mt-4 sm:mt-6 px-4">
                        A comprehensive showcase of my technical expertise across various domains
                        of software development and data analytics.
                    </p>
                </motion.div>

                {/* Mobile Navigation */}
                <div className="md:hidden mb-6">
                    <div className="flex justify-between items-center bg-white/40 backdrop-blur-sm rounded-xl border border-white/30 shadow-md p-3">
                        <div className="flex items-center space-x-2 px-2">
                            {tabs.find(tab => tab.id === activeTab)?.icon}
                            <span className="font-medium text-gray-800">
                                {tabs.find(tab => tab.id === activeTab)?.label}
                            </span>
                        </div>
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg bg-white/70 text-gray-700 hover:bg-white/90 transition-colors"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {mobileMenuOpen && (
                        <motion.div
                            initial="closed"
                            animate="open"
                            exit="closed"
                            variants={mobileMenuVariants}
                            className="mt-2 bg-white/60 backdrop-blur-md rounded-xl border border-white/30 shadow-lg overflow-hidden"
                        >
                            {tabs.map(tab => (
                                <motion.button
                                    key={tab.id}
                                    variants={mobileItemVariants}
                                    onClick={() => handleTabSelect(tab.id)}
                                    className={`flex items-center space-x-3 w-full p-4 text-left text-sm font-medium border-b border-white/50 last:border-0 ${activeTab === tab.id
                                            ? "bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-purple-500/10 text-purple-700"
                                            : "text-gray-700 hover:bg-white/70"
                                        }`}
                                >
                                    <span className={`p-1.5 rounded-md ${activeTab === tab.id ? "bg-violet-100" : "bg-white/70"}`}>
                                        {tab.icon}
                                    </span>
                                    <span>{tab.label}</span>
                                    {activeTab === tab.id && (
                                        <motion.div
                                            className="ml-auto"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                        >
                                            <ChevronRight size={16} />
                                        </motion.div>
                                    )}
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Desktop Tabs Navigation */}
                <motion.div
                    className="hidden md:flex justify-center mb-8 lg:mb-12 overflow-x-auto pb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    <div className="flex flex-wrap justify-center space-x-1 p-1 bg-white/40 backdrop-blur-sm rounded-full border border-white/30 shadow-md">
                        {tabs.map(tab => (
                            <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === tab.id
                                        ? "bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 text-white shadow-md"
                                        : "text-gray-700 hover:bg-white/70"
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Skills Grid - Responsive */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6"
                >
                    {getFilteredSkills().map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.02,
                                boxShadow: "0px 10px 20px rgba(124, 58, 237, 0.15)"
                            }}
                            className="bg-white/30 backdrop-blur-sm rounded-xl sm:rounded-2xl border shadow-xl border-white/40 overflow-hidden p-4 sm:p-5 lg:p-6 group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="p-1.5 sm:p-2 rounded-lg bg-white/70 shadow-sm mr-2 sm:mr-3">
                                        {skill.icon}
                                    </div>
                                    <h3 className="font-semibold text-sm sm:text-base lg:text-lg text-gray-800">{skill.name}</h3>
                                </div>
                                {/* <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.3 + index * 0.05 }}
                                    className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-violet-400 text-white shadow-md"
                                >
                                    <ChevronRight size={14} />
                                </motion.div> */}
                            </div>

                            <div className="relative pt-1">
                                <div className="flex mb-2 items-center justify-between">
                                    <div>
                                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-purple-600 bg-purple-100">
                                            Proficiency
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xs font-semibold inline-block text-purple-600">
                                            {skill.level}%
                                        </span>
                                    </div>
                                </div>
                                <div className="overflow-hidden h-1.5 sm:h-2 mb-3 sm:mb-4 text-xs flex rounded-full bg-gray-200">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skill.level}%` }}
                                        transition={{ delay: 0.5 + index * 0.05, duration: 1, ease: "easeOut" }}
                                        className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${skill.color}`}
                                    />
                                </div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-violet-500/20 to-purple-500/20 opacity-0 transition-opacity rounded-xl sm:rounded-2xl"
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Skills Summary - Responsive */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.7 }}
                    className="mt-8 sm:mt-12 lg:mt-16 bg-white/40 backdrop-blur-sm rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 border border-white/50 shadow-lg"
                >
                    <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-800 flex items-center">
                        <Sparkles size={20} className="text-violet-500 mr-2" />
                        Expertise Highlights
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                        <motion.div
                            className="p-3 sm:p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.0 }}
                        >
                            <h3 className="font-medium text-purple-700 mb-1 sm:mb-2 flex items-center">
                                <Code2 size={16} className="mr-2" />
                                Programming
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                                Strong foundation in multiple programming paradigms with extensive experience in developing robust applications.
                            </p>
                        </motion.div>

                        <motion.div
                            className="p-3 sm:p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.1 }}
                        >
                            <h3 className="font-medium text-blue-600 mb-1 sm:mb-2 flex items-center">
                                <Globe size={16} className="mr-2" />
                                Web Development
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                                Full-stack expertise with modern JavaScript frameworks creating responsive, interactive web applications.
                            </p>
                        </motion.div>

                        <motion.div
                            className="p-3 sm:p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                        >
                            <h3 className="font-medium text-violet-600 mb-1 sm:mb-2 flex items-center">
                                <BrainCircuit size={16} className="mr-2" />
                                Data & AI
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                                Leveraging data science and machine learning to derive insights and build intelligent systems.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>        
            </div>
        </div>
    );
}