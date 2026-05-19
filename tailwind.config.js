/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f8fa',
          100: '#e0f1f5',
          200: '#c2e3eb',
          300: '#a3d5e1',
          400: '#7ebdd1',
          500: '#0f6f79',
          600: '#0d5a63',
          700: '#0a454d',
          800: '#073037',
          900: '#051b20',
        },
        secondary: {
          50: '#fdf7f0',
          100: '#fbefe1',
          200: '#f7dfc3',
          300: '#f3cfa5',
          400: '#edbf87',
          500: '#d4a574',
          600: '#c09460',
          700: '#ac834c',
          800: '#987238',
          900: '#846124',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
    },
  },
};
