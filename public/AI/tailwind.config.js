/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./dist/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        island: ['"Island Moment"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

