/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canopy: {
          DEFAULT: '#132A22',
          light: '#1E3D31',
          dark: '#0B1B16',
        },
        moss: {
          DEFAULT: '#4A7C59',
          light: '#6FA37E',
          dark: '#345B41',
        },
        copper: {
          DEFAULT: '#B9713D',
          light: '#D89A65',
          dark: '#8E5527',
        },
        paper: '#F1EEE3',
        ink: '#141613',
        rust: '#B54A3F',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        trace: "linear-gradient(90deg, transparent 0%, transparent 48%, currentColor 48%, currentColor 52%, transparent 52%, transparent 100%)",
      },
    },
  },
    corePlugins: {
    preflight: false,
  },
  plugins: [],
  plugins: [],
};