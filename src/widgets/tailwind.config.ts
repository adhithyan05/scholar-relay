import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0b',
        surface: '#121214',
        'surface-hover': '#1a1a1e',
        border: '#ffffff1a',
        accent: '#f43f5e', // Rose
        'accent-hover': '#e11d48',
        muted: '#a1a1aa',
        text: '#f4f4f5',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at top right, rgba(244, 63, 94, 0.15) 0%, transparent 60%)',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
};

export default config;
