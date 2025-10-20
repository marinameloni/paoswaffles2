/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'rainbow': ['FC Rainbow', 'sans-serif'],
        'kawaii': ['Kawaii Mona', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

