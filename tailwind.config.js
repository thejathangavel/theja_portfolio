/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E293B', // Slate 800
        secondary: '#475569', // Slate 600
        accent: '#3B82F6', // Blue 500
        background: '#FAFAFA', // Off-white
        'soft-lavender': '#F3E8FF',
        'pastel-blue': '#DBEAFE',
        'soft-grey': '#F1F5F9',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
