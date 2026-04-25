import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#f4efe7",
        ink: "#121212",
        sand: "#d9c8b0",
        stone: "#7b7368",
        mist: "#e9e3da"
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"]
      },
      backgroundImage: {
        "soft-grid":
          "linear-gradient(rgba(18,18,18,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(18,18,18,0.04) 1px, transparent 1px)"
      },
      boxShadow: {
        luxe: "0 25px 80px rgba(18, 18, 18, 0.12)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseLine: "pulseLine 2.4s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.35", transform: "scaleX(0.92)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        }
      }
    }
  },
  plugins: []
};

export default config;

