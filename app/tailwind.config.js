/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#1a1a1a",
          bg2: "#2a2a2a",
          accent: "#d4af37",
          text2: "#b0b0b0",
          border: "#3a3a3a",
        },
      },
      boxShadow: {
        glow: "0 15px 40px rgba(212, 175, 55, 0.3)",
      },
    },
  },
  plugins: [],
};

