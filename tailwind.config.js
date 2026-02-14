/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lumina-bg': '#f8f9fa', // Light background
        'lumina-primary': '#4a5568', // Dark grey/slate for text
        'lumina-accent': '#aaddaa', // Soft green for pill buttons (example)
      },
      borderRadius: {
        'organic': '30% 70% 70% 30% / 30% 30% 70% 70%',
      }
    },
  },
  plugins: [],
}
