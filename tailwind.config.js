/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Single dark palette shared by every section so backgrounds flow
        // without visible seams. ink-950 is the base page colour.
        ink: {
          950: '#080d1a',
          900: '#0d1526',
          800: '#111c33',
        },
      },
    },
  },
  plugins: [],
}
