"use client";

import { motion } from "framer-motion";

export default function StatsPage() {
    const socialStats = [
        { name: "Courage", value: 78, description: "Taking on challenging projects" },
        { name: "Charm", value: 65, description: "Communication and presentation" },
        { name: "Academics", value: 85, description: "Continuous learning" },
    ];

    const skills = [
        { name: "Frontend Development", level: 85, category: "Technical" },
        { name: "Backend Development", level: 70, category: "Technical" },
        { name: "UI/UX Design", level: 75, category: "Creative" },
        { name: "Problem Solving", level: 88, category: "Soft Skill" },
        { name: "Project Management", level: 65, category: "Professional" },
        { name: "Communication", level: 72, category: "Soft Skill" },
    ];

    const achievements = [
        { name: "First Project Shipped", date: "2023", icon: "🚀" },
        { name: "Open Source Contributor", date: "2024", icon: "⭐" },
        { name: "Team Lead", date: "2024", icon: "👑" },
        { name: "Conference Speaker", date: "2025", icon: "🎤" },
    ];

    return (
        <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl font-bold text-p3-cyan mb-8 font-p3-title">CHARACTER STATS</h1>

            {/* Social Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {socialStats.map((stat, index) => (
                    <motion.div
                        key={stat.name}
                        className="glass-p3 rounded-xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <h3 className="text-xl font-bold text-p3-white mb-4">{stat.name}</h3>
                        <div className="text-4xl font-bold text-p3-cyan mb-2">{stat.value}</div>
                        <div className="h-2 bg-p3-deep-blue/50 rounded-full overflow-hidden mb-3">
                            <motion.div
                                className="h-full bg-gradient-to-r from-p3-cyan to-blue-400"
                                initial={{ width: 0 }}
                                animate={{ width: `${stat.value}%` }}
                                transition={{ delay: 0.3, duration: 1 }}
                            />
                        </div>
                        <p className="text-p3-white/50 text-sm">{stat.description}</p>
                    </motion.div>
                ))}
            </div>

            {/* Skills Grid */}
            <motion.div
                className="glass-p3 rounded-2xl p-8 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <h2 className="text-2xl font-bold text-p3-cyan mb-6">SKILL SET</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + (index * 0.05) }}
                        >
                            <div className="flex justify-between mb-1">
                                <span className="text-p3-white/80">{skill.name}</span>
                                <span className="text-p3-cyan text-sm">{skill.level}</span>
                            </div>
                            <div className="h-2 bg-p3-deep-blue/50 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-p3-cyan"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${skill.level}%` }}
                                    transition={{ delay: 0.6 + (index * 0.05), duration: 0.8 }}
                                />
                            </div>
                            <span className="text-p3-white/40 text-xs">{skill.category}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
                className="glass-p3 rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <h2 className="text-2xl font-bold text-p3-cyan mb-6">ACHIEVEMENTS</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={achievement.name}
                            className="text-center p-4 rounded-lg bg-p3-cyan/5 border border-p3-cyan/20"
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 210, 255, 0.1)" }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + (index * 0.1) }}
                        >
                            <div className="text-3xl mb-2">{achievement.icon}</div>
                            <div className="text-p3-white text-sm font-semibold">{achievement.name}</div>
                            <div className="text-p3-cyan/60 text-xs">{achievement.date}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}