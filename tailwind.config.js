/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Fredoka"', '"Plus Jakarta Sans"', 'sans-serif'],
        fancy: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        black: '#0A0A0C',
        inbbl: {
          purple: '#7850EC',
          light: '#EDE9FE',
          ink: '#26252E',
          cyan: '#06B6D4',
          emerald: '#10B981',
        }
      }
    },
  },
  plugins: [],
}

