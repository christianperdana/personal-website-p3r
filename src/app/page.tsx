"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <motion.div
      className="max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <motion.div
        className="glass-p3 rounded-2xl p-12 mb-8 text-center relative overflow-hidden"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
      >
        {/* Background decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-p3-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-p3-cyan/5 rounded-full blur-3xl" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-4 font-p3-title">
            <span className="text-p3-cyan">VELVET</span>
            <span className="text-p3-white"> ROOM</span>
          </h1>
        </motion.div>

        <motion.p
          className="text-p3-white/60 text-lg mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          &ldquo;Welcome to a realm between dream and reality, mind and matter.&rdquo;
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link href="/profile">
            <motion.button
              className="px-8 py-3 bg-p3-cyan/20 border border-p3-cyan rounded-lg text-p3-cyan font-semibold tracking-wider"
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(0, 210, 255, 0.3)",
                boxShadow: "0 0 30px rgba(0, 210, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              BEGIN JOURNEY ▶
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "CURRENT ARCANA", value: "THE AEON", icon: "🎭" },
          { title: "SOCIAL LINKS", value: "5 / 22", icon: "🔗" },
          { title: "PERSONAS", value: "3 AWAKENED", icon: "✨" },
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            className="glass-p3 rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * (index + 1), type: "spring", stiffness: 300 }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(0, 210, 255, 0.05)" }}
          >
            <div className="text-3xl mb-3">{stat.icon}</div>
            <div className="text-p3-white/50 text-sm tracking-wider mb-1">{stat.title}</div>
            <div className="text-2xl font-bold text-p3-cyan font-p3-title">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity - Persona Style Log */}
      <motion.div
        className="glass-p3 rounded-xl p-6 mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h3 className="text-p3-cyan text-lg font-semibold tracking-wider mb-4 flex items-center gap-2">
          <span>📋</span> RECENT ACTIVITY LOG
        </h3>
        <div className="space-y-2 font-mono text-sm">
          {[
            "> System initialized: Velvet Room v1.0",
            "> Social Link established: The Developer",
            "> Persona acquired: Pixelweaver",
            "> Quest accepted: Build something meaningful",
          ].map((log, i) => (
            <motion.div
              key={i}
              className="text-p3-white/60"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + (i * 0.1) }}
            >
              {log}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}