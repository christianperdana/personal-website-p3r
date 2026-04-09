"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function PersonaPage() {
    const [selectedPersona, setSelectedPersona] = useState(0);

    const personas = [
        {
            name: "PIXELWEAVER",
            arcana: "The Magician",
            level: 42,
            description: "A persona born from the fusion of creativity and logic. It weaves reality through code and design.",
            skills: ["Agidyne", "Marakukaja", "Dekunda", "Code Break"],
            stats: { st: 35, ma: 48, en: 30, ag: 42, lu: 38 },
            resist: "Fire",
            weak: "Ice",
        },
        {
            name: "CHRONOSCRIPT",
            arcana: "The Hermit",
            level: 38,
            description: "A solitary entity that exists outside normal timeflow. Master of asynchronous operations.",
            skills: ["Bufudyne", "Masukunda", "Tetrakarn", "Time Dilation"],
            stats: { st: 28, ma: 45, en: 35, ag: 50, lu: 32 },
            resist: "Ice",
            weak: "Electric",
        },
        {
            name: "SYNTAX DRAGOON",
            arcana: "The Chariot",
            level: 45,
            description: "An aggressive persona that charges through obstacles with precise, powerful strikes.",
            skills: ["Ziodyne", "Matarukaja", "Power Charge", "God's Hand"],
            stats: { st: 52, ma: 30, en: 42, ag: 38, lu: 35 },
            resist: "Electric",
            weak: "Wind",
        },
    ];

    return (
        <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl font-bold text-p3-cyan mb-8 font-p3-title">PERSONA COMPENDIUM</h1>

            {/* Persona Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {personas.map((persona, index) => (
                    <motion.div
                        key={persona.name}
                        className={`glass-p3 rounded-xl p-6 cursor-pointer transition-all ${selectedPersona === index ? "border-2 border-p3-cyan shadow-glow" : ""
                            }`}
                        onClick={() => setSelectedPersona(index)}
                        whileHover={{ scale: 1.02 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="text-4xl mb-3">🎭</div>
                        <h3 className="text-xl font-bold text-p3-white mb-1">{persona.name}</h3>
                        <p className="text-p3-cyan/70 text-sm">{persona.arcana}</p>
                        <p className="text-p3-white/50 text-xs mt-2">LV. {persona.level}</p>
                    </motion.div>
                ))}
            </div>

            {/* Selected Persona Details */}
            <motion.div
                key={selectedPersona}
                className="glass-p3 rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                <div className="flex items-start gap-6 mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-p3-cyan/30 to-p3-deep-blue border-2 border-p3-cyan flex items-center justify-center text-5xl">
                        🎭
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-p3-cyan mb-2">{personas[selectedPersona].name}</h2>
                        <p className="text-p3-white/60 mb-2">{personas[selectedPersona].arcana} • LV. {personas[selectedPersona].level}</p>
                        <p className="text-p3-white/70 italic">&ldquo;{personas[selectedPersona].description}&rdquo;</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                    {Object.entries(personas[selectedPersona].stats).map(([stat, value]) => (
                        <div key={stat}>
                            <div className="text-p3-white/50 text-xs mb-1">{stat.toUpperCase()}</div>
                            <div className="text-2xl font-bold text-p3-white">{value}</div>
                            <div className="h-1.5 bg-p3-deep-blue/50 rounded-full mt-1 overflow-hidden">
                                <motion.div
                                    className="h-full bg-p3-cyan"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(value / 60) * 100}%` }}
                                    transition={{ delay: 0.3 }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-lg font-semibold text-p3-cyan mb-3">SKILLS</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {personas[selectedPersona].skills.map((skill, i) => (
                                <motion.div
                                    key={skill}
                                    className="bg-p3-cyan/10 border border-p3-cyan/30 rounded px-3 py-2 text-p3-white/80 text-sm"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-p3-cyan mb-3">AFFINITIES</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-p3-white/60">Resists:</span>
                                <span className="text-green-400">{personas[selectedPersona].resist}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-p3-white/60">Weak to:</span>
                                <span className="text-red-400">{personas[selectedPersona].weak}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}