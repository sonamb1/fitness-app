import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        secondary: "#00D4AA",
        warning: "#FFB347",
        danger: "#FF6B6B",
        macro: {
          protein: "#FF6B9D",
          carbs: "#4ECDC4",
          fat: "#FFE66D",
        },
        bg: {
          start: "#0A0A1A",
          mid: "#1A1A2E",
          end: "#16213E",
        },
      },
      borderRadius: {
        glass: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
