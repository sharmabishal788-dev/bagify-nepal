/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF7",
        ink: "#0B0B0C",
        charcoal: "#1A1A1A",
        gold: {
          DEFAULT: "#C9A227",
          light: "#E8C766",
          dark: "#9C7D1C",
        },
        stone: "#6B6B68",
        hairline: "#E4E2DC",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      letterSpacing: {
        wideish: "0.14em",
        widest2: "0.28em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,11,12,0.04), 0 12px 32px -12px rgba(11,11,12,0.12)",
        cardHover: "0 1px 2px rgba(11,11,12,0.06), 0 24px 48px -16px rgba(11,11,12,0.22)",
        gold: "0 8px 24px -8px rgba(201,162,39,0.45)",
      },
      keyframes: {
        arch: {
          "0%": { strokeDashoffset: "220" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        arch: "arch 1.4s ease-out forwards",
      },
    },
  },
  plugins: [],
};
