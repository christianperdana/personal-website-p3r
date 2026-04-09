"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="antialiased">
        <div className="min-h-screen bg-p3-deep-blue">
          {/* Sidebar */}
          <Sidebar onToggle={setSidebarOpen} />

          {/* Main Content Area */}
          <motion.div
            className="min-h-screen flex flex-col"
            animate={{
              marginLeft: sidebarOpen ? "320px" : "80px",
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
          >
            {/* Header - Fixed di dalam content area */}
            <Header />

            {/* Main Content - Dengan padding yang tepat */}
            <main className="flex-1 relative z-10 pt-20 px-8 pb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {children}
              </motion.div>
            </main>
          </motion.div>
        </div>
      </body>
    </html>
  );
}