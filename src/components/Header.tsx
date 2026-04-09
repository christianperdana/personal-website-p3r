"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const [currentTime, setCurrentTime] = useState("");
    const [date, setDate] = useState("");
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();
    const pathname = usePathname();

    // Parallax effect for header
    const headerBackground = useTransform(
        scrollY,
        [0, 100],
        ["rgba(0, 49, 83, 0)", "rgba(0, 49, 83, 0.95)"]
    );
    const headerBlur = useTransform(scrollY, [0, 100], [0, 12]);
    const headerShadow = useTransform(
        scrollY,
        [0, 100],
        ["0 0 0 rgba(0, 210, 255, 0)", "0 4px 30px rgba(0, 210, 255, 0.15)"]
    );

    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const timeStr = now.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
            });
            const dateStr = now.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
            }).toUpperCase();

            setCurrentTime(timeStr);
            setDate(dateStr);
        };

        updateDateTime();
        const interval = setInterval(updateDateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Navigasi items
    const navItems = [
        { name: "PROFILE", path: "/profile" },
        { name: "PERSONA", path: "/persona" },
        { name: "SOCIAL", path: "/social" },
        { name: "STATS", path: "/stats" },
        { name: "VELVET", path: "/velvet" },
    ];

    return (
        <motion.header
            className="fixed top-0 right-0 left-0 z-40"
            style={{
                backgroundColor: headerBackground,
                backdropFilter: `blur(${headerBlur}px)`,
                boxShadow: headerShadow,
                borderBottom: "1px solid rgba(0, 210, 255, 0.1)",
            }}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="flex items-center justify-between px-8 py-4">
                {/* Left - Navigation Menu */}
                <motion.nav
                    className="flex items-center gap-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {navItems.map((item, index) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link key={item.path} href={item.path}>
                                <motion.div
                                    className={`
                                        relative px-5 py-2.5 text-sm font-semibold tracking-wider
                                        transition-all duration-300 cursor-pointer
                                        ${isActive
                                            ? "text-p3-cyan"
                                            : "text-p3-white/60 hover:text-p3-cyan"
                                        }
                                    `}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    {/* Active Indicator */}
                                    {isActive && (
                                        <motion.div
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-p3-cyan"
                                            layoutId="activeNav"
                                            style={{
                                                boxShadow: "0 0 10px #00D2FF, 0 0 20px #00D2FF",
                                            }}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}

                                    {/* Hover Background */}
                                    <motion.div
                                        className="absolute inset-0 bg-p3-cyan/10 rounded-md -z-10"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileHover={{ opacity: 1, scale: 1 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    />

                                    <span className="relative z-10">{item.name}</span>
                                </motion.div>
                            </Link>
                        );
                    })}
                </motion.nav>

                {/* Right - Status & Actions */}
                <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    {/* Moon Phase / Status Indicator */}
                    <motion.div
                        className="relative w-10 h-10 rounded-full bg-p3-deep-blue/80 backdrop-blur-md border border-p3-cyan/30 flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                        style={{
                            boxShadow: "0 0 20px rgba(0, 210, 255, 0.2)",
                        }}
                    >
                        <motion.div
                            className="w-6 h-6 rounded-full bg-gradient-to-br from-p3-cyan/40 to-transparent"
                            animate={{
                                scale: [1, 1.15, 1],
                                opacity: [0.4, 0.7, 0.4],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />
                        <div className="absolute inset-0 rounded-full border border-p3-cyan/40" />

                        {/* Tooltip */}
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-p3-cyan/60 text-[10px] tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                            MOON PHASE
                        </div>
                    </motion.div>

                    {/* Date & Time Display */}
                    <motion.div
                        className="px-5 py-2 rounded-lg bg-p3-deep-blue/60 backdrop-blur-xl border border-p3-cyan/20"
                        style={{
                            clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)",
                            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 210, 255, 0.1) inset",
                        }}
                        whileHover={{
                            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 210, 255, 0.3) inset",
                            scale: 1.02,
                            backgroundColor: "rgba(0, 49, 83, 0.8)",
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-p3-cyan text-xl font-mono tracking-wider font-semibold">
                                {currentTime}
                            </span>
                            <div className="w-px h-5 bg-p3-cyan/30" />
                            <span className="text-p3-white/70 text-xs tracking-widest">
                                {date}
                            </span>
                        </div>
                    </motion.div>

                    {/* Quick Actions */}
                    <div className="flex items-center gap-1">
                        {[
                            { icon: "🔊", label: "VOLUME" },
                            { icon: "⚙️", label: "SETTINGS" },
                        ].map((action, index) => (
                            <motion.button
                                key={action.label}
                                className="relative w-9 h-9 rounded-lg bg-p3-deep-blue/40 backdrop-blur-md border border-p3-cyan/20 flex items-center justify-center text-p3-white/60 hover:text-p3-cyan transition-colors"
                                whileHover={{
                                    scale: 1.1,
                                    backgroundColor: "rgba(0, 210, 255, 0.15)",
                                    borderColor: "rgba(0, 210, 255, 0.5)",
                                }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + (index * 0.1) }}
                            >
                                <span className="text-lg">{action.icon}</span>

                                {/* Tooltip */}
                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-p3-cyan/60 text-[10px] tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                    {action.label}
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Decorative Line - Persona Style */}
            <motion.div
                className="h-px bg-gradient-to-r from-transparent via-p3-cyan/30 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
            />
        </motion.header>
    );
}