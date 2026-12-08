/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#FAF7F2',
          200: '#F4EFE7',
          300: '#EBE3D7',
        },
        plum: {
          400: '#8A5A7C',
          500: '#6E3F63',
          600: '#572E4E',
          700: '#43223C',
          800: '#331830',
          900: '#241022',
        },
        rose: {
          100: '#F7E8EA',
          200: '#F0D4D9',
          300: '#E4B7C0',
          400: '#D495A3',
          500: '#C2788A',
          600: '#A85C71',
        },
        lavender: {
          100: '#EDEAF6',
          200: '#DCD6EF',
          300: '#C5BBE3',
          400: '#A99AD1',
        },
        champagne: {
          200: '#F3E8D3',
          300: '#E9D5B2',
          400: '#DCBE86',
          500: '#C9A25C',
        },
        success: '#4E7A5A',
        warning: '#B98A3A',
        error: '#B0504F',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Outfit"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'mask-up': {
          '0%': { transform: 'translateY(110%)' },
          '100%': { transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'scroll-hint': {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '80%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'mask-up': 'mask-up 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        float: 'float 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 26s linear infinite',
        'scroll-hint': 'scroll-hint 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
