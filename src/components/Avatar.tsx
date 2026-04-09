"use client";

import { motion } from "framer-motion";

interface AvatarProps {
    name?: string;
    size?: "sm" | "md" | "lg" | "xl";
    withGlow?: boolean;
    className?: string;
}

export default function Avatar({
    name = "User",
    size = "lg",
    withGlow = true,
    className = ""
}: AvatarProps) {
    const sizes = {
        sm: "w-12 h-12 text-lg",
        md: "w-16 h-16 text-xl",
        lg: "w-24 h-24 text-3xl",
        xl: "w-32 h-32 text-4xl",
    };

    // Ambil inisial dari nama
    const initials = name
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    return (
        <motion.div
            className={`
        ${sizes[size]} 
        rounded-full 
        bg-gradient-to-br from-p3-cyan/30 via-p3-cyan/20 to-p3-deep-blue
        border-2 border-p3-cyan
        flex items-center justify-center
        font-bold text-p3-cyan
        relative overflow-hidden
        ${className}
      `}
            whileHover={{ scale: 1.05 }}
            style={withGlow ? {
                boxShadow: "0 0 30px rgba(0, 210, 255, 0.3)",
            } : {}}
        >
            {/* Animated gradient overlay */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-p3-cyan/20 to-transparent"
                animate={{
                    x: ["-100%", "100%"],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Glow ring */}
            {withGlow && (
                <motion.div
                    className="absolute inset-0 rounded-full border border-p3-cyan/50"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}
                />
            )}

            <span className="relative z-10">{initials}</span>
        </motion.div>
    );
}