/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        slu: {
          green: '#4a7c59',
          dark: '#2d4a35',
          light: '#e8f0eb',
          accent: '#8ab89a',
        },
      },
      fontFamily: {
        sans: ['Georgia', 'serif'],
        body: ['Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
}
