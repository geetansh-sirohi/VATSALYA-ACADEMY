/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   '#0038FF',
        secondary: '#CCFF00',
        tertiary:  '#001A99',
        base:      '#F4F6FF',
        card:      '#FFFFFF',
        elevated:  '#EEF1FC',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body:    ['Hanken Grotesk', 'sans-serif'],
      },
      boxShadow: {
        glow:       '0 0 24px rgba(0,56,255,0.25)',
        'glow-lime':'0 0 20px rgba(204,255,0,0.2)',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
