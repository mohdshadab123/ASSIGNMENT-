/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fff5f3',
          100: '#ffe8e3',
          200: '#ffd0c7',
          300: '#ffb0a0',
          400: '#ff8f7a',
          500: '#ff7761',
          600: '#ff5a45',
          700: '#f04030',
          800: '#d62f22',
          900: '#b82a1f',
        },
      },
    },
  },
  plugins: [],
};
