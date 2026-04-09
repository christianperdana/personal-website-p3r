import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet warna baru P3R: Deep Blue, Cyan, White
        "p3-deep-blue": "#003153",
        "p3-cyan": "#00D2FF",
        "p3-white": "#FFFFFF",
        // Tambahan untuk variasi
        "p3-dark-bg": "#00243D", // Lebih gelap dari deep blue untuk background
        "p3-cyan-dim": "rgba(0, 210, 255, 0.7)",
      },
      fontFamily: {
        // Menggunakan Inter sebagai alternatif Aktiv Grotesk [citation:1]
        "p3-body": ["var(--font-inter)", "sans-serif"],
        "p3-title": ["var(--font-orbitron)", "sans-serif"],
      },
      // **Efek Teks Miring / Skew ala Menu P3R**
      // Di game, teks menu sering terdistorsi atau miring secara dinamis
      transform: {
        "menu-skew": "skewX(-12deg)",
      },
      animation: {
        "glow": "glow 2s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        // Animasi untuk efek teks miring/distorsi
        "text-skew": "textSkew 4s ease-in-out infinite",
      },
      keyframes: {
        glow: {
          "0%": { textShadow: "0 0 10px #00D2FF, 0 0 20px #00D2FF" },
          "100%": { textShadow: "0 0 20px #00D2FF, 0 0 40px #FFFFFF" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        // Keyframe untuk efek distorsi teks
        textSkew: {
          "0%, 100%": { transform: "skewX(0deg)" },
          "50%": { transform: "skewX(-2deg)" }, // Efek miring ringan
        },
      },
      // Utilitas kustom untuk efek miring
      skew: {
        'menu': '-12deg',
        'menu-reverse': '12deg',
      }
    },
  },
  plugins: [],
};

export default config;