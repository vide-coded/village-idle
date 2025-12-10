/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Quicksand', 'sans-serif'],
      },
      colors: {
        // Custom palette can be added here later
      }
    },
  },
  plugins: [],
}
