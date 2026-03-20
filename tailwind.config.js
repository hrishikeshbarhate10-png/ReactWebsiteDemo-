/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: 'var(--color-black)',
          gray: 'var(--color-gray)',
          accent: 'var(--color-accent)',
          light: 'var(--color-light)',
        }
      },
      fontFamily: {
        sans: ['"Bio Sans"', 'Outfit', 'Inter', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
