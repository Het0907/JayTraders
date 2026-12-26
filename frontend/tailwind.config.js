/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Archivo', 'Segoe UI', 'Arial', 'sans-serif'],
        heading: ['Archivo', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      // Jay Traders brand colours. Use these names instead of hex codes.
      colors: {
        crimson: { DEFAULT: '#C40C2B', dark: '#9E0A23' }, // logo red: buttons, links
        maroon: { DEFAULT: '#560A18', deep: '#430712' },  // brochure maroon: page headers
        graphite: '#22282C',                              // text, footer
        steel: '#56616A',                                 // secondary text
        mill: '#D3D9DC',                                  // borders
        fog: '#F0F2F3',                                   // quiet backgrounds
      },
    },
  },
  plugins: [],
};
