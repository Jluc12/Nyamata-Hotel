/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        cream: { 50: "#fbf8f1", 100: "#f5efe1" },
        teal: { 700: "#0f4a4a", 800: "#0b3838", 900: "#072828" },
        gold: { 400: "#e6c068", 500: "#d4a64a", 600: "#b88a32" },
      },
      boxShadow: {
        gold: "0 20px 40px -20px rgba(212,166,74,0.45)",
        elegant: "0 30px 60px -30px rgba(7,40,40,0.35)",
        soft: "0 8px 24px -12px rgba(7,40,40,0.18)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg,#e6c068 0%,#b88a32 100%)",
        "hero-gradient": "linear-gradient(135deg,#072828 0%,#0f4a4a 60%,#1a6e6e 100%)",
      },
    },
  },
  plugins: [],
};
