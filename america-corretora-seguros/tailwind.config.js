/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B2740', // Azul Marinho
        cta: '#FF8C00',     // Laranja Vibrante
        graysoft: '#F5F7FA'
      },
      borderRadius: {
        'lg-2': '12px'
      }
    },
  },
  plugins: [],
}
