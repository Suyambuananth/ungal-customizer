/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pistachio: {
          DEFAULT: '#BDDA9F',
          50: '#EDF6E3',
          100: '#E2F0D4',
          200: '#D6E9C2',
          300: '#CBE3B2',
          400: '#BDDA9F',
          500: '#AECFA0',
          600: '#9FC17D',
          700: '#8AB063',
          800: '#72964D',
        },
        ink: {
          DEFAULT: '#141414',
          soft: '#222222',
          muted: '#333333',
        },
        raspberry: {
          DEFAULT: '#E9145E',
          light: '#F24B85',
          dark: '#C40E4D',
        },
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        sora: ['"Sora"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
      boxShadow: {
        ink: '6px 6px 0px #141414',
        'ink-sm': '3px 3px 0px #141414',
        'ink-lg': '10px 10px 0px #141414',
        raspberry: '6px 6px 0px #E9145E',
        'soft-card': '0 20px 50px -15px rgba(20, 20, 20, 0.14)',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
