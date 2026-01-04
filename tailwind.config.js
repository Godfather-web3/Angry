/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        glitch: "glitch 1s infinite",
        shake: "shake 0.4s ease-in-out",
        pulseRed: "pulseRed 2s infinite",
      },
      keyframes: {
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-3px)" },
          "75%": { transform: "translateX(3px)" },
        },
        pulseRed: {
          "0%, 100%": {
            boxShadow: "0 0 0px rgba(239,68,68,0.4)",
          },
          "50%": {
            boxShadow: "0 0 20px rgba(239,68,68,0.6)",
          },
        },
      },
    },
  },
  plugins: [],
};