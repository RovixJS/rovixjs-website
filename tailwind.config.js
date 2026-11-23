/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["selector", '[class~="dark"]'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#D95D39',
          dark: '#B84625',
          light: '#FDF1ED',
          charcoal: '#181A1F',
          slate: '#262A33',
          sand: '#F8F6F2',
          gold: '#C59B6D',
          muted: '#646A73',
        },
        dark: {
          background: '#181A1F',
          backgroundSecondary: '#1E2128',
          surface: '#262A33',
          surfaceElevated: '#30343E',
          foreground: '#F5F2ED',
          foregroundSecondary: '#A6A8B0',
          muted: '#777D88',
          border: '#3B3F49',
          primary: '#D95D39',
          primaryHover: '#E47755',
          primarySoft: '#3A2724',
          gold: '#C59B6D',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(24, 26, 31, 0.08)',
        card: '0 20px 50px -15px rgba(24, 26, 31, 0.12)',
        glow: '0 12px 30px -6px rgba(217, 93, 57, 0.35)',
      },
    },
  },
  plugins: [],
};
