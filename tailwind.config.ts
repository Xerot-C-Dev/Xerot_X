import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#080A0C",
          secondary: "#101418",
          card: "#14191C",
          elevated: "#181F24",
        },
        border: {
          DEFAULT: "#242B2E",
          subtle: "#1c2225",
          highlight: "#2e373b",
        },
        accent: {
          primary: "#B7FF3C", // Neon lime green
          secondary: "#35D49A", // Emerald / Mint
          danger: "#FF5F65",
          warning: "#F7D038",
        },
        text: {
          main: "#F4F7F4",
          muted: "#929B9E",
          faint: "#5A6468",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        heading: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      boxShadow: {
        "glow-lime": "0 0 28px -6px rgba(183, 255, 60, 0.28)",
        "glow-emerald": "0 0 28px -6px rgba(53, 212, 154, 0.28)",
        "glow-subtle": "0 0 16px 0 rgba(183, 255, 60, 0.08)",
        "panel": "0 20px 50px -12px rgba(0, 0, 0, 0.75)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "terminal-cursor": "blink 1s step-end infinite",
        "fade-in": "fadeIn 0.22s ease-out forwards",
        "slide-down": "slideDown 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-up": "slideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "packet-flow": "packetFlow 2.4s linear infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        packetFlow: {
          "0%": { strokeDashoffset: "24" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
