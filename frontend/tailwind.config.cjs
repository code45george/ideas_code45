/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2fbff',
          100: '#dff5ff',
          200: '#b8ebff',
          300: '#7ddcff',
          400: '#32c6ff',
          500: '#05a9ff',
          600: '#0079c7',
          700: '#005e99',
          800: '#044e7a',
          900: '#063f62'
        },
        background: 'var(--background)',
        foreground: 'var(--foreground)'
      }
    }
  },
  plugins: [],
};
