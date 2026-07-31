/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eaf7f4',
          100: '#cdeee6',
          200: '#9cddcf',
          300: '#63c4b4',
          400: '#36a99a',
          500: '#1e8b7d',
          600: '#166f64',
          700: '#135950',
          800: '#114841',
          900: '#0f3a34',
          950: '#07241f',
        },
        ink: {
          50: '#f2f5f8',
          100: '#e0e7ee',
          200: '#c2d0dd',
          300: '#96adc2',
          400: '#6383a0',
          500: '#456786',
          600: '#34526e',
          700: '#2b4259',
          800: '#1a2f42',
          900: '#10222f',
          950: '#081722',
        },
        gold: {
          50: '#fbf6ec',
          100: '#f5ead3',
          200: '#ecd9ae',
          300: '#e2c486',
          400: '#d8ae60',
          500: '#c9983f',
          600: '#b27f2f',
          700: '#8f6326',
          800: '#744f23',
          900: '#5e4020',
          950: '#372210',
        },
        cream: {
          50: '#fbf9f4',
          100: '#f6f2e9',
          200: '#ede5d3',
          300: '#e0d2b5',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(8, 23, 34, 0.28)',
        card: '0 12px 40px -16px rgba(8, 23, 34, 0.16)',
        glow: '0 0 0 1px rgba(201, 152, 63, 0.2), 0 24px 70px -24px rgba(201, 152, 63, 0.45)',
        gold: '0 18px 50px -18px rgba(178, 127, 47, 0.55)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.4s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [],
}
