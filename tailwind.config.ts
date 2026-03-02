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
        background: "#0A0A0F",
        surface: {
          DEFAULT: "#12121A",
          elevated: "#1A1A25",
          overlay: "#222230",
        },
        gold: {
          DEFAULT: "#C6A55C",
          light: "#D4B96E",
          dark: "#A88A42",
          muted: "rgba(198, 165, 92, 0.15)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A0A0B0",
          tertiary: "#6B6B7B",
        },
      },
      borderRadius: {
        card: "20px",
        button: "16px",
        sheet: "24px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
      boxShadow: {
        gold: "0 0 20px rgba(198, 165, 92, 0.15)",
        "gold-lg": "0 0 40px rgba(198, 165, 92, 0.2)",
        sheet: "0 -4px 30px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-gold": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
