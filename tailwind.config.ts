import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05060d",
        panel: "#0b0d1a",
        electric: "#1e90ff",
        cyan: { glow: "#22d3ee" },
        violet: { glow: "#8b5cf6" },
      },
      fontFamily: {
        display: ["Orbitron", "Eurostile", "Bahnschrift", "Segoe UI", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "Segoe UI", "Tahoma", "sans-serif"],
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        gradient: { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
        pulseGlow: { "0%,100%": { opacity: "0.5" }, "50%": { opacity: "1" } },
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        gradient: "gradient 8s ease infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        scan: "scan 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
