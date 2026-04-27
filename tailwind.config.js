/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cyber: { 900: "#0a0e1a", 800: "#0f1629", 700: "#1a2340" },
        neon: { green: "#00ff88", red: "#ff3366", blue: "#00d4ff" },
      },
      fontFamily: { mono: ["'JetBrains Mono'", "monospace"] },
    },
  },
  plugins: [],
};
