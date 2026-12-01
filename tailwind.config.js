/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'developer-primary': '#00bfff', // Electric cyan
        'developer-accent': '#0066ff',  // Electric blue
        'editor-primary': '#ff7f50',    // Amber / Coral
        'editor-accent': '#ff1493',     // Magenta
        'dark-bg': '#0a0d14',
        'dark-card': '#111726',
        'editor-bg': '#0d0a0b',
        'editor-card': '#191216',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
