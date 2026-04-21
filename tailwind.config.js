/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B5E20',
          dark: '#0D3610',
          light: '#2E7D32',
        },
        accent: {
          DEFAULT: '#FF9800',
          dark: '#E65100',
          light: '#FFB74D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif', 'system-ui'],
        display: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
