/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        neon: {
          navy: "#06091A",
          surface: "#0D1229",
          purple: "#161036",
          blue: "#3B82F6",
          violet: "#8B5CF6",
          cyan: "#06B6D4",
          emerald: "#10B981",
        },
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "neon-blue": "0 0 24px rgba(59, 130, 246, 0.25)",
        "neon-violet": "0 0 24px rgba(139, 92, 246, 0.28)",
      },
    },
  },
  plugins: [],
};
