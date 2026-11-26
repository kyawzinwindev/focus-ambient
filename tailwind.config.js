/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0A0A0B',
        surface: '#141416',
        'surface-elevated': '#1D1D21',
        border: '#2A2A30',
        primary: '#F5F5F7',
        secondary: '#A1A1AA',
        muted: '#6B6B73',
        accent: '#7C9CFF',
        locked: '#FBBF24',
      },
    },
  },
  plugins: [],
};
