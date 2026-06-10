/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: '#1a1625',
        secondary: '#2d2645',
        accent: '#e11d48',
        accentHover: '#be123c',
      }
    },
  },
  plugins: [],
};
