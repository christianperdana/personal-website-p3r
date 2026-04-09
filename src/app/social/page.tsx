"use client";

import { motion } from "framer-motion";

export default function SocialPage() {
    const socialLinks = [
        {
            name: "THE DEVELOPER",
            arcana: "The Aeon",
            rank: 8,
            description: "A bond forged through shared passion for creation and innovation.",
            status: "Active",
            quote: "Every line of code is a step toward understanding.",
        },
        {
            name: "THE MENTOR",
            arcana: "The Hierophant",
            rank: 6,
            description: "One who guides without demanding, teaches without lecturing.",
            status: "Active",
            quote: "The best way to learn is to build.",
        },
        {
            name: "THE COLLABORATOR",
            arcana: "The Star",
            rank: 5,
            description: "A kindred spirit in the vast digital landscape.",
            status: "Developing",
            quote: "Together, we create something greater.",
        },
    ];

    return (
        <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl font-bold text-p3-cyan mb-8 font-p3-title">SOCIAL LINKS</h1>

            {/* Main Social Link Card - About Me */}
            <motion.div
                className="glass-p3 rounded-2xl p-8 mb-8 border-2 border-p3-cyan/30"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
            >
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-p3-cyan/20 border-2 border-p3-cyan flex items-center justify-center text-3xl">
                        🔗
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-p3-cyan">THE CREATOR</h2>
                        <p className="text-p3-white/60">Arcana: The Aeon • Rank MAX</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <p className="text-p3-white/80 text-lg leading-relaxed">
                        <span className="text-p3-cyan text-xl">&ldquo;</span>
                        I am thou, thou art I... From the sea of thy soul, I come.
                        I am [Nama Kamu], the one who shapes reality through <span className="text-p3-cyan">[Skill Kamu]</span>.
                        <span className="text-p3-cyan text-xl">&rdquo;</span>
                    </p>

                    <p className="text-p3-white/70 leading-relaxed">
                        In the liminal space between dream and waking, between logic and creativity,
                        you&apos;ll find me weaving patterns in the digital void. What started as curiosity
                        became purpose; what was once code became art.
                    </p>

                    <p className="text-p3-white/70 leading-relaxed">
                        This Social Link represents the bond we share—a connection that transcends
                        the screen. Every project, every collaboration, every shared moment of
                        discovery strengthens this bond.
                    </p>

                    <div className="pt-4 border-t border-p3-cyan/20">
                        <p className="text-p3-cyan/80 text-sm italic">
                            &ldquo;Thy heart has grown stronger through this bond. The power of The Aeon
                            shall guide thy path forward.&rdquo;
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Other Social Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {socialLinks.map((link, index) => (
                    <motion.div
                        key={link.name}
                        className="glass-p3 rounded-xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + (index * 0.1) }}
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(0, 210, 255, 0.05)" }}
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <span className="text-2xl">🔷</span>
                            <div>
                                <h3 className="text-lg font-bold text-p3-white">{link.name}</h3>
                                <p className="text-p3-cyan/60 text-xs">{link.arcana}</p>
                            </div>
                        </div>

                        <div className="mb-3">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-p3-white/50">RANK</span>
                                <span className="text-p3-cyan">{link.rank} / 10</span>
                            </div>
                            <div className="h-1.5 bg-p3-deep-blue/50 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-p3-cyan"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${link.rank * 10}%` }}
                                    transition={{ delay: 0.5 + (index * 0.1) }}
                                />
                            </div>
                        </div>

                        <p className="text-p3-white/60 text-sm mb-2">{link.description}</p>
                        <p className="text-p3-cyan/50 text-xs italic">&ldquo;{link.quote}&rdquo;</p>

                        <div className="mt-3 pt-3 border-t border-p3-cyan/20">
                            <span className={`text-xs px-2 py-1 rounded ${link.status === "Active"
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                                }`}>
                                {link.status === "Active" ? "◆ READY" : "◇ DEVELOPING"}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Contact / Connect Section */}
            <motion.div
                className="glass-p3 rounded-xl p-6 mt-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                <p className="text-p3-white/70 mb-4">
                    &ldquo;Would you like to deepen this Social Link?&rdquo;
                </p>
                <div className="flex items-center justify-center gap-4">
                    {["GitHub", "LinkedIn", "Twitter", "Email"].map((platform, i) => (
                        <motion.button
                            key={platform}
                            className="px-6 py-2 bg-p3-cyan/10 border border-p3-cyan/30 rounded-lg text-p3-cyan text-sm hover:bg-p3-cyan/20 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 + (i * 0.1) }}
                        >
                            {platform}
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}