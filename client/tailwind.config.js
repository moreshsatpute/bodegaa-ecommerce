/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#1a7a2e", light: "#22a83d", dark: "#145c22" },
        accent: "#f97316",
      },
      fontFamily: { sans: ["Poppins", "sans-serif"] },
    },
  },
  plugins: [],
};
