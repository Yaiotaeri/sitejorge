/** @type {import('tailwindcss').Config} */
export default {
  content: [
     "./src/**/*.{html,js,ts,jsx,tsx}", 
    "./*.html",
  ],
  theme: {
    extend: {
      fontFamily: {
      title: ['Playfair Display', 'serif'],
      body: ['Inter', 'sans-serif'],
    }
    },
  },
  plugins: [],
}

