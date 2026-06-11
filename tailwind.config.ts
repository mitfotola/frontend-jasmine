import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#FF6B35',
          secondary: '#4ECDC4',
          accent: '#FFE66D',
          dark: '#2C3E50',
          light: '#FFF8F0',
        },
      },
      boxShadow: {
        soft: '0 20px 50px rgba(44, 62, 80, 0.12)',
      },
      fontFamily: {
        prompt: ['var(--font-prompt)', 'sans-serif'],
        sarabun: ['var(--font-sarabun)', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top left, rgba(255, 230, 109, 0.55), transparent 35%), radial-gradient(circle at top right, rgba(78, 205, 196, 0.28), transparent 30%), linear-gradient(180deg, rgba(255, 248, 240, 0.96), rgba(255, 248, 240, 1))',
      },
    },
  },
  plugins: [],
};

export default config;