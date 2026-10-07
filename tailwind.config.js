/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        vault: {
          50: '#f0f5ff',
          100: '#e0eaff',
          200: '#c7d8f5',
          300: '#9fbce8',
          400: '#6b98d4',
          500: '#4878bc',
          600: '#345ea0',
          700: '#1e40af',
          800: '#1a3590',
          900: '#152a70',
        },
        finlit: {
          50: '#f0fdf9',
          100: '#d9fbed',
          200: '#b3f3db',
          300: '#75e8c0',
          400: '#38d4a3',
          500: '#16a884',
          600: '#0d8568',
          700: '#0c6b55',
          800: '#0c5445',
          900: '#0a4538',
        },
      },
    },
  },
  plugins: [],
};
