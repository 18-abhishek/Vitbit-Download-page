/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#F0F7FC',
          100: '#E1EFF8',
          200: '#C7E2F2',
          300: '#9ECFE8',
          400: '#5BAED7',
          500: '#268DC3',
          600: '#0F4C81',
          700: '#0B3B64',
          800: '#082D4D',
          900: '#051E34',
        },
        accent: {
          pink: '#F43F5E',
          green: '#10B981',
          amber: '#F59E0B',
          cyan: '#0EA5E9',
          blue: '#2563EB',
        }
      },
      boxShadow: {
        'card': '0 12px 36px -6px rgba(15, 76, 129, 0.08), 0 4px 12px -2px rgba(15, 76, 129, 0.04)',
        'card-hover': '0 24px 48px -10px rgba(15, 76, 129, 0.16)',
        'pill': '0 4px 18px 0 rgba(15, 76, 129, 0.28)',
        'phone-glow': '0 25px 60px -15px rgba(15, 76, 129, 0.35)',
      }
    },
  },
  plugins: [],
}
