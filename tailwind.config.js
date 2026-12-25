/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          bg: '#160b1b',
          plum: '#24132a',
          'plum-deep': '#1c0e22',
          'plum-light': '#311a3a',
          gold: '#d8b66e',
          'gold-light': '#f1d99b',
          'gold-dark': '#a6823c',
          cream: '#f8eddb',
          lavender: '#c4b2c4',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'royal-glow': '0 0 32px rgba(216, 182, 110, 0.22)',
        'royal-card': '0 20px 50px rgba(7, 2, 10, 0.65)',
        'gold-inner': 'inset 0 0 24px rgba(216, 182, 110, 0.12)',
      },
      keyframes: {
        floatParticle: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)', opacity: '0.25' },
          '50%': { transform: 'translateY(-18px) translateX(8px)', opacity: '0.85' },
        },
        goldPulse: {
          '0%, 100%': { textShadow: '0 0 18px rgba(216, 182, 110, 0.35), 0 2px 10px rgba(0,0,0,0.6)' },
          '50%': { textShadow: '0 0 34px rgba(241, 217, 155, 0.65), 0 2px 14px rgba(0,0,0,0.8)' },
        },
        shimmerSweep: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinReverseSlow: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        sealGlow: {
          '0%, 100%': { boxShadow: '0 10px 30px rgba(0,0,0,0.65), 0 0 22px rgba(216,182,110,0.4)' },
          '50%': { boxShadow: '0 10px 35px rgba(0,0,0,0.75), 0 0 42px rgba(241,217,155,0.85)' },
        },
      },
      animation: {
        'float-particle': 'floatParticle 6s ease-in-out infinite',
        'gold-pulse': 'goldPulse 4s ease-in-out infinite',
        'shimmer-sweep': 'shimmerSweep 6s linear infinite',
        'fade-in-up': 'fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'spin-slow': 'spinSlow 56s linear infinite',
        'spin-reverse-slow': 'spinReverseSlow 74s linear infinite',
        'seal-glow': 'sealGlow 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
