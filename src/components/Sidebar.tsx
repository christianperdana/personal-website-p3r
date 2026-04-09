"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuItem {
    name: string;
    path: string;
    icon: string;
}

const menuItems: MenuItem[] = [
    { name: "PROFILE", path: "/", icon: "📋" },
    { name: "PERSONA", path: "/persona", icon: "🎭" },
    { name: "SOCIAL LINK", path: "/social", icon: "🔗" },
    { name: "STATS", path: "/stats", icon: "📊" },
    { name: "VELVET ROOM", path: "/velvet", icon: "🚪" },
];

interface SidebarProps {
    onToggle?: (isOpen: boolean) => void;
}

export default function Sidebar({ onToggle }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (onToggle) {
            onToggle(isOpen);
        }
    }, [isOpen, onToggle]);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    // ✅ ANIMASI STAGGER UNTUK CONTAINER MENU
    const containerVariants: Variants = {
        hidden: {
            opacity: 0,
        },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08, // Delay antar item
                delayChildren: 0.2, // Delay sebelum animasi pertama
                when: "beforeChildren",
                staggerDirection: 1, // Dari atas ke bawah
            },
        },
        exit: {
            opacity: 0,
            transition: {
                staggerChildren: 0.04,
                staggerDirection: -1, // Dari bawah ke atas saat exit
                when: "afterChildren",
            },
        },
    };

    // ✅ ANIMASI SNAPPY UNTUK SETIAP ITEM MENU
    const itemVariants: Variants = {
        hidden: {
            opacity: 0,
            x: -40, // Mulai dari kiri
            skewX: "-10deg", // Efek miring Persona
            filter: "blur(2px)",
        },
        visible: {
            opacity: 1,
            x: 0,
            skewX: "0deg",
            filter: "blur(0px)",
            transition: {
                type: "spring",
                stiffness: 400, // Snappy!
                damping: 25,
                mass: 0.8,
            },
        },
        exit: {
            opacity: 0,
            x: 40, // Keluar ke kanan
            skewX: "10deg",
            filter: "blur(2px)",
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30,
            },
        },
    };

    // ✅ ANIMASI HOVER SNAPPY
    const hoverVariants: Variants = {
        rest: {
            scale: 1,
            x: 0,
            backgroundColor: "rgba(0, 210, 255, 0)",
        },
        hover: {
            scale: 1.02,
            x: 8,
            backgroundColor: "rgba(0, 210, 255, 0.15)",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 15,
            },
        },
        tap: {
            scale: 0.98,
            backgroundColor: "rgba(0, 210, 255, 0.25)",
            transition: {
                type: "spring",
                stiffness: 600,
                damping: 10,
            },
        },
    };

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                className="fixed top-6 left-6 z-[60] w-10 h-10 rounded-lg bg-p3-cyan/20 backdrop-blur-xl border border-p3-cyan/30 flex items-center justify-center cursor-pointer"
                onClick={toggleSidebar}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 210, 255, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                animate={{
                    left: isOpen ? "300px" : "20px",
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                }}
                style={{
                    boxShadow: "0 0 20px rgba(0, 210, 255, 0.3)",
                }}
            >
                <motion.span
                    className="text-p3-cyan text-xl"
                    animate={{ rotate: isOpen ? 0 : 180 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    {isOpen ? "◀" : "▶"}
                </motion.span>
            </motion.button>

            {/* Sidebar Container */}
            <motion.div
                className="fixed left-0 top-0 h-screen z-50"
                initial={false}
                animate={{
                    x: isOpen ? 0 : -320,
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    mass: 1,
                }}
            >
                <div
                    className="relative h-full w-80"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Background Trapesium */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background: "linear-gradient(135deg, rgba(0, 49, 83, 0.95) 0%, rgba(0, 36, 61, 0.9) 50%, rgba(0, 49, 83, 0.95) 100%)",
                            backdropFilter: "blur(20px)",
                            clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
                            boxShadow: "8px 0 32px rgba(0, 210, 255, 0.15)",
                        }}
                    />

                    {/* Border Glow */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
                            borderRight: "2px solid rgba(0, 210, 255, 0.3)",
                            boxShadow: "inset -2px 0 20px rgba(0, 210, 255, 0.1)",
                        }}
                    />

                    {/* Pattern Background */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-p3-cyan to-transparent" />
                        <div className="absolute bottom-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-p3-cyan to-transparent" />
                    </div>

                    {/* Logo Area */}
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                className="relative pt-12 px-8 mb-16"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 25,
                                    delay: 0.1,
                                }}
                            >
                                <h1 className="text-4xl font-bold tracking-wider">
                                    <span className="text-p3-cyan animate-pulse">P</span>
                                    <span className="text-p3-white/90">ERSONA</span>
                                </h1>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="h-0.5 w-8 bg-p3-cyan/50" />
                                    <span className="text-p3-cyan/70 text-sm tracking-widest">3 RELOAD</span>
                                    <div className="h-0.5 w-8 bg-p3-cyan/50" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* ✅ NAVIGATION MENU DENGAN ANIMASI STAGGER */}
                    <motion.nav
                        className="relative px-6 space-y-2"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        {menuItems.map((item, index) => {
                            const isActive = pathname === item.path;

                            return (
                                <motion.div
                                    key={item.path}
                                    variants={itemVariants}
                                    whileHover="hover"
                                    whileTap="tap"
                                >
                                    <Link href={item.path}>
                                        <motion.div
                                            variants={hoverVariants}
                                            className={`
                        relative group cursor-pointer py-4 px-6 rounded-r-lg
                        transition-all duration-300 overflow-hidden
                        ${isActive ? "border-l-2 border-p3-cyan" : ""}
                      `}
                                        >
                                            {/* Active Indicator */}
                                            <AnimatePresence>
                                                {isActive && (
                                                    <motion.div
                                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-p3-cyan"
                                                        initial={{ scaleY: 0 }}
                                                        animate={{ scaleY: 1 }}
                                                        exit={{ scaleY: 0 }}
                                                        transition={{
                                                            type: "spring",
                                                            stiffness: 300,
                                                            damping: 20,
                                                        }}
                                                        style={{
                                                            boxShadow: "0 0 20px #00D2FF, 0 0 40px #00D2FF",
                                                        }}
                                                    />
                                                )}
                                            </AnimatePresence>

                                            {/* Menu Content */}
                                            <div className="flex items-center gap-4 relative z-10">
                                                {/* Icon dengan animasi hover */}
                                                <motion.span
                                                    className="text-2xl filter drop-shadow-glow"
                                                    whileHover={{
                                                        rotate: [0, -5, 3, 0],
                                                        transition: {
                                                            type: "tween",
                                                            duration: 0.4,
                                                            ease: "easeInOut",
                                                        },
                                                    }}
                                                >
                                                    {item.icon}
                                                </motion.span>

                                                <AnimatePresence>
                                                    {isOpen && (
                                                        <motion.div
                                                            className="flex-1"
                                                            initial={{ opacity: 0, width: 0 }}
                                                            animate={{ opacity: 1, width: "auto" }}
                                                            exit={{ opacity: 0, width: 0 }}
                                                            transition={{ duration: 0.2 }}
                                                        >
                                                            <motion.span
                                                                className={`
                                  text-lg font-semibold tracking-wider block
                                  ${isActive ? "text-p3-cyan" : "text-p3-white/80"}
                                  group-hover:text-p3-cyan transition-colors duration-300
                                `}
                                                                animate={isActive ? {
                                                                    textShadow: [
                                                                        "0 0 10px #00D2FF",
                                                                        "0 0 20px #00D2FF",
                                                                        "0 0 10px #00D2FF",
                                                                    ]
                                                                } : {}}
                                                                transition={{ duration: 2, repeat: Infinity }}
                                                            >
                                                                {item.name}
                                                            </motion.span>

                                                            <span className="text-xs text-p3-cyan/40 tracking-widest">
                                                                {isActive ? "◆ SELECTED ◆" : "◇"}
                                                            </span>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>

                                                {/* Arrow Indicator */}
                                                {isOpen && (
                                                    <motion.span
                                                        className="text-p3-cyan/50 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        animate={isActive ? { x: [0, 5, 0] } : {}}
                                                        transition={{ duration: 1.5, repeat: Infinity }}
                                                    >
                                                        ▶
                                                    </motion.span>
                                                )}
                                            </div>

                                            {/* Hover Glow Effect */}
                                            <motion.div
                                                className="absolute inset-0 bg-gradient-to-r from-p3-cyan/0 via-p3-cyan/5 to-p3-cyan/0"
                                                initial={{ x: "-100%" }}
                                                whileHover={{
                                                    x: "100%",
                                                    transition: {
                                                        type: "tween",
                                                        duration: 0.6,
                                                        ease: "easeOut",
                                                    }
                                                }}
                                            />
                                        </motion.div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </motion.nav>

                    {/* Bottom Decorative */}
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                className="absolute bottom-8 left-8 right-8"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <div className="flex items-center justify-center gap-3">
                                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-p3-cyan/30" />
                                    <span className="text-p3-cyan/40 text-xs tracking-widest">VELVET ROOM</span>
                                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-p3-cyan/30" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </>
    );
}