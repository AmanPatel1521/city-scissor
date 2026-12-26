/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          sanctuary: '#0f3a34',
          deep: '#0b2924',
          glow: '#1e6b5e',
        },
        gold: {
          primary: '#D4AF37',
          light: '#F4E295',
          dark: '#9A7B20',
        },
        rose: {
          signet: '#C95B6B',
          gold: '#D9929D',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'Georgia', 'serif'],
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
