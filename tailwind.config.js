/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: {
          50: '#f8f7ff',
          100: '#f0edff',
          200: '#e4deff',
          300: '#d0c2ff',
          400: '#b598ff',
          500: '#9d6bff',
          600: '#8b42ff',
          700: '#7c2dff',
          800: '#6918e6',
          900: '#5215b8',
          950: '#2d0a5c',
        },
        dark: {
          50: '#f8f8f8',
          100: '#f0f0f0',
          200: '#e4e4e4',
          300: '#d1d1d1',
          400: '#b4b4b4',
          500: '#9a9a9a',
          600: '#818181',
          700: '#6a6a6a',
          800: '#5a5a5a',
          900: '#1a1a1a',
          950: '#0a0a0a',
        }
      }
    },
  },
  plugins: [],
}