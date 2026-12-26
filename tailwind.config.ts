import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.25rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1320px',
      },
    },
    extend: {
      colors: {
        background: '#080812',
        secondary: {
          DEFAULT: '#101020',
          foreground: '#FFFFFF',
        },
        surface: {
          DEFAULT: '#101020',
          elevated: '#16162B',
          glass: 'rgba(16, 16, 32, 0.72)',
        },
        primary: {
          DEFAULT: '#7546FF',
          foreground: '#FFFFFF',
          glow: 'rgba(117, 70, 255, 0.45)',
        },
        accent: {
          DEFAULT: '#FF4FA3',
          foreground: '#FFFFFF',
          glow: 'rgba(255, 79, 163, 0.4)',
        },
        muted: {
          DEFAULT: '#18182E',
          foreground: '#A5A3B5',
        },
        border: 'rgba(255, 255, 255, 0.09)',
        input: 'rgba(255, 255, 255, 0.12)',
        ring: '#7546FF',
        foreground: '#FFFFFF',
      },
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'festic-gradient': 'linear-gradient(135deg, #7546FF 0%, #FF4FA3 100%)',
        'festic-radial':
          'radial-gradient(circle at 50% 0%, rgba(117, 70, 255, 0.28), transparent 65%)',
        'card-shine':
          'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)',
      },
      boxShadow: {
        'neon-purple': '0 0 36px -6px rgba(117, 70, 255, 0.55)',
        'neon-pink': '0 0 36px -6px rgba(255, 79, 163, 0.5)',
        'glass-card': '0 20px 50px -15px rgba(0, 0, 0, 0.7)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float-orb': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '33%': { transform: 'translate3d(32px, -24px, 0) scale(1.08)' },
          '66%': { transform: 'translate3d(-24px, 18px, 0) scale(0.95)' },
        },
        'float-orb-reverse': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '33%': { transform: 'translate3d(-28px, 22px, 0) scale(0.94)' },
          '66%': { transform: 'translate3d(26px, -18px, 0) scale(1.06)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'float-orb': 'float-orb 18s ease-in-out infinite',
        'float-orb-reverse': 'float-orb-reverse 22s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
      },
    },
  },
  plugins: [animate],
}

export default config
