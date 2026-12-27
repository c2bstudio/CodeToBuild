/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        linen: {
          DEFAULT: '#EDDACC',
          light: '#F5ECE3',
          dark: '#DEC5B3',
        },
        obsidian: {
          DEFAULT: '#0B0B0B',
          light: '#141414',
          subtle: '#181818',
        },
        charcoal: {
          DEFAULT: '#1F1F1F',
          light: '#282828',
          border: '#2E2E2E',
        },
        coral: {
          DEFAULT: '#D93800', // WCAG AA 4.62:1 contrast with pure white text
          hover: '#C43200',
          muted: '#B02D00',
          light: '#FA4501',
          glow: 'rgba(217, 56, 0, 0.35)',
        },
        silver: {
          DEFAULT: '#E5E7EB',
          muted: '#9CA3AF',
          dark: '#6B7280',
          bright: '#F3F4F6',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        display: ['Geist', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'coral-glow': '0 0 25px -5px rgba(255, 107, 53, 0.4)',
        'coral-glow-lg': '0 0 40px -10px rgba(255, 107, 53, 0.6)',
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at top, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}

