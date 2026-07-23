import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Bold black/white landing-page palette — namespaced separately from
        // the surface/primary tokens the shop & admin UI already use.
        ink: '#000000',
        'ink-soft': '#0a0a0a',
        paper: '#f5f4f0',
        muted: '#8f8f8a',
        hairline: 'rgba(245,244,240,0.14)',
        surface: '#141410',
        'surface-dim': '#0e0e0b',
        'surface-low': '#1c1c18',
        'surface-container': '#20201c',
        'surface-high': '#2a2a26',
        'surface-highest': '#353531',
        'on-surface': '#e5e2dc',
        'on-surface-variant': '#c1c8c2',
        outline: '#8b928c',
        'outline-variant': '#424843',
        primary: '#abcfb8',
        'on-primary': '#163627',
        'primary-container': '#1a3a2a',
        cream: '#f9f6f1',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        accent: ['var(--font-accent)'],
        mono: ['var(--font-mono)'],
        // Landing page only
        'home-display': ['var(--font-home-display)'],
        'home-accent': ['var(--font-home-accent)'],
        'home-body': ['var(--font-home-body)'],
      },
      borderRadius: {
        pill: '9999px',
      },
      keyframes: {
        luxFade: {
          '0%': { opacity: '0', transform: 'translateY(14px)', filter: 'blur(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        prog: {
          '0%': { width: '0%', opacity: '0.5' },
          '50%': { width: '70%', opacity: '1' },
          '100%': { width: '100%', opacity: '0.5' },
        },
        amb: {
          '0%,100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.06)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        marqd: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        revUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        chairRise: {
          '0%': { opacity: '0', transform: 'translateX(-50%) translateY(180px) scale(0.9)' },
          '60%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateX(-50%) translateY(0) scale(1)' },
        },
        cardUp: {
          '0%': { opacity: '0', transform: 'translateY(70px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowIn: {
          '0%': { opacity: '0', transform: 'translate(-50%,-50%) scale(0.55)' },
          '100%': { opacity: '1', transform: 'translate(-50%,-50%) scale(1)' },
        },
        shadowIn: {
          '0%': { opacity: '0', transform: 'translateX(-50%) scaleX(0.3)' },
          '100%': { opacity: '0.85', transform: 'translateX(-50%) scaleX(1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'lux-fade': 'luxFade 1.6s cubic-bezier(.22,1,.36,1) both',
        prog: 'prog 2.3s cubic-bezier(.65,0,.35,1) infinite',
        amb: 'amb 8s ease-in-out infinite',
        floaty: 'floaty 4s ease-in-out infinite',
        marqd: 'marqd 28s linear infinite',
        'rev-up': 'revUp 0.9s cubic-bezier(.22,1,.36,1) both',
        'chair-rise': 'chairRise 1.6s cubic-bezier(.16,1,.3,1) 0.2s both',
        'card-up': 'cardUp 1.1s cubic-bezier(.16,1,.3,1) both',
        'glow-in': 'glowIn 1.8s ease both',
        'shadow-in': 'shadowIn 1.6s ease 0.2s both',
        'fade-up': 'fadeUp 0.9s both',
      },
    },
  },
  plugins: [],
};

export default config;
