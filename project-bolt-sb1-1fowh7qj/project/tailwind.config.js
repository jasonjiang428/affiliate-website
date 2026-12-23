/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf7f2',
          100: '#faece1',
          200: '#f3d5bf',
          300: '#e9b78f',
          400: '#dd9160',
          500: '#d07340',
          600: '#bf5a2e',
          700: '#9f4526',
          800: '#803a24',
          900: '#683221',
          950: '#37160e',
        },
        cream: '#faf8f4',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
