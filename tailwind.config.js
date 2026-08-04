/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF8F4', // Main background color from your design
          100: '#F0ECE1', // Card background
        },
        navy: {
          900: '#1B2A4A', // Deep navy text/elements from your design
          800: '#2A3F6D',
        },
        gold: {
          500: '#C9932B', // Accent gold from your design
          650: '#B07E20',
        }
      },
    },
  },
  plugins: [],
}