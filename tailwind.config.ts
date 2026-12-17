import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#163C36',
        'on-primary': '#FFFFFF',
        'primary-hover': '#1E4F47',
        'primary-deep': '#0F2925',
        secondary: '#2A7B76',
        'on-secondary': '#FFFFFF',
        accent: '#F2B63D',
        'accent-hover': '#E0A42B',
        'on-accent': '#0F2925',
        surface: '#F7F9F8',
        'surface-card': '#FFFFFF',
        'surface-tint': '#EBF1EE',
        'on-surface': '#102622',
        'on-surface-muted': '#415954',
        'on-hero-muted': '#DCE9E4',
        border: '#C9D8D3',
        'border-dark': '#2A5850',
        error: '#B42318',
        'on-error': '#FFFFFF',
        'error-surface': '#FEF3F2',
        'on-error-surface': '#912018',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '10px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      boxShadow: {
        menu: '0 16px 40px rgba(15, 41, 37, 0.14)',
        finder: '0 20px 44px rgba(10, 29, 26, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
