/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Jost', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        pearl: '#F7F1E7',      // warm cream / ivory walls & marble floor
        mint: '#EFE6D8',       // warm sand / alternate light band
        sage: '#DFD3C3',       // warm taupe panels & seating
        ink: '#1F242B',        // deep charcoal text
        steel: '#232B35',      // dark slate display niches (main brand colour)
        steelDeep: '#181E26',  // deeper dark slate (hover / overlays)
        champagne: '#D8B88A',  // warm gold / brass trim
        brass: '#B8864B',      // bronze-gold accent
        blush: '#EADFD0',      // soft warm cream-taupe
        rose: '#C6A47E',       // warm rose-bronze
        velvet: '#5C1D24',
        night: '#0B0907',      // near-black for the cinematic home page
        olive: '#2A281F',      // dark olive info cards
      },
    },
  },
  plugins: [],
};
