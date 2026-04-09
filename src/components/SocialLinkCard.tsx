"use client";

import { motion } from "framer-motion";

export default function SocialLinkCard() {
    return (
        <motion.div
            className="glass-p3 rounded-2xl p-8 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
            {/* Header ala Persona Menu */}
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-p3-cyan/20 border border-p3-cyan flex items-center justify-center text-2xl">
                    🔗
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-p3-cyan font-p3-title tracking-wider">
                        SOCIAL LINK
                    </h2>
                    <div className="flex items-center gap-2">
                        <span className="text-p3-white/60 text-sm">ARCANA:</span>
                        <span className="text-p3-white font-semibold">THE AEON</span>
                        <span className="text-p3-cyan/40 text-xs ml-2">RANK 1 ▸</span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-p3-cyan/40 to-transparent mb-6" />

            {/* Nama & Title */}
            <div className="mb-6">
                <h3 className="text-2xl font-bold text-p3-white mb-1">
                    [Nama Kamu]
                </h3>
                <p className="text-p3-cyan/80 text-sm tracking-widest">
                    {">"} SPECIALIZATION: [Skill Kamu]
                </p>
            </div>

            {/* Deskripsi Misterius */}
            <div className="space-y-4 text-p3-white/70 leading-relaxed">
                <p>
                    <span className="text-p3-cyan text-lg">&quot;</span>
                    They say the Velvet Room only appears to those who have forged a contract.
                    Perhaps that is why you are reading this now.
                    <span className="text-p3-cyan text-lg">&quot;</span>
                </p>

                <p>
                    A quiet force operating in the liminal space between creativity and logic.
                    They possess an almost unsettling proficiency in{' '}
                    <span className="text-p3-cyan font-semibold">[Skill Kamu]</span>,
                    wielding it not as a tool, but as an extension of their will.
                    You might find traces of them in clean architecture, elegant UI,
                    or the lingering feeling that someone just optimized your soul.
                </p>

                <p className="text-sm text-p3-white/40 italic pt-4 border-t border-p3-cyan/20">
                    &quot;I am thou, thou art I... Thou hast established a new bond.
                    It shall become the wings of rebellion that breaketh thy chains of captivity.&quot;
                </p>
            </div>

            {/* Stat Bar ala Persona (Opsional) */}
            <div className="mt-8 grid grid-cols-3 gap-4">
                {["LOGIC", "CREATIVITY", "FOCUS"].map((stat, i) => (
                    <div key={stat} className="text-center">
                        <div className="text-p3-cyan/60 text-xs tracking-wider mb-1">{stat}</div>
                        <div className="h-2 bg-p3-deep-blue/50 rounded-full overflow-hidden border border-p3-cyan/30">
                            <motion.div
                                className="h-full bg-gradient-to-r from-p3-cyan to-p3-cyan/60"
                                initial={{ width: 0 }}
                                animate={{ width: `${85 - (i * 10)}%` }}
                                transition={{ delay: 0.5, duration: 1, type: "spring" }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}