/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: 'rgb(var(--brand-50, 255 241 242) / <alpha-value>)',
          500: 'rgb(var(--brand-500, 244 63 94) / <alpha-value>)',
          600: 'rgb(var(--brand-600, 225 29 72) / <alpha-value>)',
          700: 'rgb(var(--brand-700, 190 18 60) / <alpha-value>)',
        },
        darkBg: {
          default: '#0f172a', // Slate 900
          card: '#1e293b',    // Slate 800
          border: '#334155',  // Slate 700
        },
        lightBg: {
          default: '#f8fafc', // Slate 50
          card: '#ffffff',
          border: '#e2e8f0',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 8px 30px rgba(0, 0, 0, 0.04)',
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      }
    },
  },
  plugins: [],
}
