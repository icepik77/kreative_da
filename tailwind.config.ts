/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",   // если используешь App Router
    "./pages/**/*.{js,ts,jsx,tsx}", // если Pages Router
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"], // если подключен Inter
        bebas: ["Bebas Neue", "sans-serif"], // если локально подключен Bebas Neue
        mono: ["Geist Mono", "monospace"],
      },
    },
  },
  plugins: [],
};