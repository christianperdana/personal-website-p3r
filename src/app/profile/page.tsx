"use client";

import { motion } from "framer-motion";

export default function ProfilePage() {
    return (
        <motion.div
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Character Status Header */}
            <motion.div
                className="glass-p3 rounded-2xl p-8 mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
            >
                <div className="flex items-start gap-8">
                    {/* Avatar Placeholder */}
                    <motion.div
                        className="w-32 h-32 rounded-full bg-gradient-to-br from-p3-cyan/30 to-p3-deep-blue border-2 border-p3-cyan flex items-center justify-center text-5xl"
                        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0, 210, 255, 0.4)" }}
                    >
                        👤
                    </motion.div>

                    <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                            <h1 className="text-4xl font-bold text-p3-white">[Nama Kamu]</h1>
                            <span className="px-3 py-1 bg-p3-cyan/20 border border-p3-cyan/50 rounded-full text-p3-cyan text-xs">
                                LV. 42
                            </span>
                        </div>
                        <p className="text-p3-cyan/80 text-lg mb-4">&quot;[Skill Kamu] Specialist&quot;</p>

                        {/* HP/SP Bars */}
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-xs text-p3-white/60 mb-1">
                                    <span>HP</span>
                                    <span>420 / 420</span>
                                </div>
                                <div className="h-3 bg-p3-deep-blue/50 rounded-full overflow-hidden border border-green-500/30">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-green-500 to-green-400"
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{ delay: 0.3, duration: 0.8 }}
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs text-p3-white/60 mb-1">
                                    <span>SP</span>
                                    <span>280 / 350</span>
                                </div>
                                <div className="h-3 bg-p3-deep-blue/50 rounded-full overflow-hidden border border-p3-cyan/30">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-p3-cyan to-blue-400"
                                        initial={{ width: 0 }}
                                        animate={{ width: "80%" }}
                                        transition={{ delay: 0.4, duration: 0.8 }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Character Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <motion.div
                    className="glass-p3 rounded-xl p-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-xl font-bold text-p3-cyan mb-4 flex items-center gap-2">
                        <span>📋</span> STATUS
                    </h2>
                    <div className="space-y-3">
                        {[
                            { label: "Class", value: "Creator / Developer" },
                            { label: "Arcana", value: "The Aeon" },
                            { label: "Origin", value: "Indonesia" },
                            { label: "Affinity", value: "Neutral Good" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                className="flex justify-between py-2 border-b border-p3-cyan/20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 + (i * 0.1) }}
                            >
                                <span className="text-p3-white/60">{item.label}</span>
                                <span className="text-p3-white font-semibold">{item.value}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Equipment */}
                <motion.div
                    className="glass-p3 rounded-xl p-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-xl font-bold text-p3-cyan mb-4 flex items-center gap-2">
                        <span>⚔️</span> EQUIPMENT
                    </h2>
                    <div className="space-y-3">
                        {[
                            { label: "Weapon", value: "Mechanical Keyboard (Cherry MX)" },
                            { label: "Armor", value: "Coffee-Fueled Focus" },
                            { label: "Accessory", value: "Noise-Canceling Headphones" },
                            { label: "Skill Card", value: "Deep Work Lv. 5" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                className="flex justify-between py-2 border-b border-p3-cyan/20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 + (i * 0.1) }}
                            >
                                <span className="text-p3-white/60">{item.label}</span>
                                <span className="text-p3-white font-semibold">{item.value}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Biography */}
            <motion.div
                className="glass-p3 rounded-xl p-6 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <h2 className="text-xl font-bold text-p3-cyan mb-4 flex items-center gap-2">
                    <span>📖</span> BIOGRAPHY
                </h2>
                <p className="text-p3-white/70 leading-relaxed">
                    A quiet observer navigating the digital realm. [Nama Kamu] discovered their
                    talent for <span className="text-p3-cyan">[Skill Kamu]</span> during the
                    late hours when the world slept and the screen became a portal to infinite
                    possibilities. They believe that every pixel, every line of code, is a small
                    act of creation—a rebellion against the mundane.
                </p>
                <p className="text-p3-white/70 leading-relaxed mt-4">
                    When not immersed in development, you might find them exploring new
                    technologies, gaming, or contemplating the nature of consciousness
                    in an increasingly digital world.
                </p>
            </motion.div>
        </motion.div>
    );
}