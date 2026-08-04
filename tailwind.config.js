/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B132B', // Deep navy background
          800: '#1C2541', // Card background
        },
        gold: {
          400: '#E0A96D', // Accent gold
          500: '#C58940',
        }
      },
    },
  },
  plugins: [],
}