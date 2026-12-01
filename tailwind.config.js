/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Public Sans"', 'sans-serif'],
      },
      colors: {
        fyiBlack: 'var(--black)',
        fyiWhite: 'var(--white)',
        fyiRed: 'var(--red)',
        fyiYellow: 'var(--yellow)',
        fyiBlue: 'var(--blue)',
        fyiGreen: 'var(--green)',
      }
    },
  },
  plugins: [],
}

