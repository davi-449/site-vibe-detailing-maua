/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffcf2',
          100: '#fff8e1',
          200: '#ffecb3',
          300: '#ffe082',
          400: '#ffd54f',
          500: '#D4AF37', // Classic Gold
          600: '#c5a02d',
          700: '#a68522',
          800: '#876b17',
          900: '#6d560f',
        },
        luxury: {
          black: '#0a0a0a',
          dark: '#1a1a1a',
          gold: '#D4AF37',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(to right, #B8860B, #FFD700, #B8860B)',
      }
    },
  },
  plugins: [],
}
