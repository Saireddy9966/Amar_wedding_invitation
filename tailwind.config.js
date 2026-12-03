/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#650D20',
          deep: '#400914',
          light: '#82172F',
          dark: '#2B050D',
        },
        emerald: {
          trad: '#164B35',
          dark: '#0E3324',
        },
        gold: {
          DEFAULT: '#C6A15B',
          bright: '#E5C67E',
          pale: '#F3E3B8',
          deep: '#9A7836',
        },
        ivory: {
          DEFAULT: '#FFF9EF',
          cream: '#F5EBDD',
          warm: '#EFE0C9',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        telugu: ['"Noto Serif Telugu"', 'serif'],
        sans: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 8px 32px rgba(198, 161, 91, 0.25)',
        'gold-lg': '0 14px 45px rgba(198, 161, 91, 0.35)',
        royal: '0 20px 60px rgba(43, 5, 13, 0.45)',
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(160deg, #400914 0%, #650D20 50%, #400914 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FFF9EF 0%, #F5EBDD 100%)',
        'gold-shimmer': 'linear-gradient(110deg, #9A7836 0%, #E5C67E 35%, #FFF2CC 50%, #C6A15B 70%, #9A7836 100%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -8px, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.75', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
