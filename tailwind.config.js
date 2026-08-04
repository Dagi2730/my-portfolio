/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables manual dark mode toggling via class name
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B2A4A',
          gold: '#C9932B',
          cream: '#FAF8F4',
          muted: '#667089',
          cardLight: '#FFFFFF',
          cardDark: '#111827',
          borderLight: '#E5E7EB',
          borderDark: '#1F2937',
        }
      },
    },
  },
  plugins: [],
}