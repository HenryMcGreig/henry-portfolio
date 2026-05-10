import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'carbon':     '#090909',
        'carbon-50':  '#111111',
        'carbon-100': '#1A1A1A',
        'carbon-200': '#242424',
        'carbon-300': '#2E2E2E',
        'carbon-400': '#404040',
        'warm-white': '#F5F0EB',
        'warm-gray':  '#A89F96',
        'ember':      '#CC5500',
        'ember-light':'#E06020',
        'ember-dark': '#9E4200',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body:    ['var(--font-body)',    'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0,0)'   },
          '10%':      { transform: 'translate(-2%,-3%)' },
          '20%':      { transform: 'translate(1%,2%)'  },
          '30%':      { transform: 'translate(3%,-1%)' },
          '40%':      { transform: 'translate(-1%,3%)' },
          '50%':      { transform: 'translate(-3%,1%)' },
          '60%':      { transform: 'translate(2%,-2%)' },
          '70%':      { transform: 'translate(-2%,2%)' },
          '80%':      { transform: 'translate(1%,-3%)' },
          '90%':      { transform: 'translate(3%,1%)'  },
        },
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
        grain:  'grain 0.5s steps(1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
