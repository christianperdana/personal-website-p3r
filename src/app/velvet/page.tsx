"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function VelvetPage() {
    const [formData, setFormData] = useState({
        name: "",
        message: "",
        arcana: "The Fool",
    });

    const arcanaList = [
        "The Fool", "The Magician", "The Priestess", "The Empress", "The Emperor",
        "The Hierophant", "The Lovers", "The Chariot", "Justice", "The Hermit",
        "Fortune", "Strength", "The Hanged Man", "Death", "Temperance",
        "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World", "The Aeon"
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Your message has been received by the Velvet Room attendant.");
    };

    return (
        <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl font-bold text-p3-cyan mb-8 font-p3-title">THE VELVET ROOM</h1>

            {/* Welcome Message */}
            <motion.div
                className="glass-p3 rounded-2xl p-8 mb-8 text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
            >
                <div className="text-6xl mb-4">🚪✨</div>
                <p className="text-p3-white/80 text-lg leading-relaxed mb-4">
                    &ldquo;Welcome to the Velvet Room. This place exists between dream and reality, mind and matter.
                    It is a room that only those who are bound by a &apos;contract&apos; may enter.&rdquo;
                </p>
                <p className="text-p3-cyan/70 text-sm italic">
                    — Igor, Master of the Velvet Room
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Form */}
                <motion.div
                    className="glass-p3 rounded-2xl p-8"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-2xl font-bold text-p3-cyan mb-6 flex items-center gap-2">
                        <span>📜</span> FORGE A CONTRACT
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-p3-white/70 text-sm mb-2">Your Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 bg-p3-deep-blue/50 border border-p3-cyan/30 rounded-lg text-p3-white focus:outline-none focus:border-p3-cyan focus:shadow-glow transition-all"
                                placeholder="Enter your name..."
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-p3-white/70 text-sm mb-2">Your Arcana</label>
                            <select
                                value={formData.arcana}
                                onChange={(e) => setFormData({ ...formData, arcana: e.target.value })}
                                className="w-full px-4 py-3 bg-p3-deep-blue/50 border border-p3-cyan/30 rounded-lg text-p3-white focus:outline-none focus:border-p3-cyan"
                            >
                                {arcanaList.map((arcana) => (
                                    <option key={arcana} value={arcana}>{arcana}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-p3-white/70 text-sm mb-2">Your Message</label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-4 py-3 bg-p3-deep-blue/50 border border-p3-cyan/30 rounded-lg text-p3-white focus:outline-none focus:border-p3-cyan min-h-[120px] resize-none"
                                placeholder="What brings you to the Velvet Room?"
                                required
                            />
                        </div>

                        <motion.button
                            type="submit"
                            className="w-full py-3 bg-p3-cyan/20 border border-p3-cyan rounded-lg text-p3-cyan font-semibold tracking-wider hover:bg-p3-cyan/30 transition-colors"
                            whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0, 210, 255, 0.3)" }}
                            whileTap={{ scale: 0.98 }}
                        >
                            SIGN THE CONTRACT ▶
                        </motion.button>
                    </form>
                </motion.div>

                {/* Info & Links */}
                <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {/* Contact Info */}
                    <div className="glass-p3 rounded-2xl p-8">
                        <h2 className="text-xl font-bold text-p3-cyan mb-4 flex items-center gap-2">
                            <span>📡</span> CONTACT FREQUENCY
                        </h2>
                        <div className="space-y-3">
                            {[
                                { label: "Email", value: "[emailkamu]@domain.com", icon: "📧" },
                                { label: "GitHub", value: "github.com/[username]", icon: "💻" },
                                { label: "LinkedIn", value: "linkedin.com/in/[username]", icon: "🔗" },
                                { label: "Location", value: "[Kota], Indonesia", icon: "📍" },
                            ].map((contact, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-center gap-3 py-2 border-b border-p3-cyan/20 last:border-0"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                >
                                    <span className="text-xl">{contact.icon}</span>
                                    <div className="flex-1">
                                        <div className="text-p3-white/50 text-xs">{contact.label}</div>
                                        <div className="text-p3-white/80 text-sm">{contact.value}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Available Services */}
                    <div className="glass-p3 rounded-2xl p-8">
                        <h2 className="text-xl font-bold text-p3-cyan mb-4 flex items-center gap-2">
                            <span>⚡</span> VELVET ROOM SERVICES
                        </h2>
                        <div className="space-y-3">
                            {[
                                { name: "Persona Fusion", desc: "Collaborate on projects", status: "AVAILABLE" },
                                { name: "Compendium", desc: "Browse my portfolio", status: "AVAILABLE" },
                                { name: "Challenge Battle", desc: "Freelance opportunities", status: "OPEN" },
                            ].map((service, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-center justify-between py-2"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + (i * 0.1) }}
                                >
                                    <div>
                                        <div className="text-p3-white">{service.name}</div>
                                        <div className="text-p3-white/40 text-xs">{service.desc}</div>
                                    </div>
                                    <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded">
                                        {service.status}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Footer Quote */}
            <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <p className="text-p3-white/40 text-sm italic">
                    &ldquo;The moment man devoured the fruit of knowledge, he sealed his fate...
                    Entrusting his future to the cards, man clings to a dim hope.&rdquo;
                </p>
            </motion.div>
        </motion.div>
    );
}