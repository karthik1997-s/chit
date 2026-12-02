/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        ink: '#111111',
        dark: '#111111',
        gold: '#C8A25E',
        accent: '#9A6F2B',
        soft: '#F1ECE4',
        paper: '#FBFAF8',
        sale: '#D2452B',
        brand: '#F2551D',
        'brand-soft': '#FFF1EA',
      },
    },
  },
  plugins: [],
};
