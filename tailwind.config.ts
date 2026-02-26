import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Ruby's Gift Design System
        espresso: {
          DEFAULT: '#2C2420',
          light: '#3D3229',
        },
        amber: {
          DEFAULT: '#C4956A',
          light: '#D4A574',
        },
        burnished: '#8B6F4E',
        cream: {
          DEFAULT: '#FAF6F1',
          dark: '#F0EAE0',
        },
        linen: '#F5F0E8',
        copper: '#D4A574',
        'rose-dust': '#C9A99A',
        sage: '#9BA88C',
        'slate-warm': '#7A7068',
        white: '#FFFDF9',
        black: '#1A1512',
        // Semantic colors
        primary: '#2C2420',
        secondary: '#C4956A',
        accent: '#8B6F4E',
        background: '#FAF6F1',
        'background-alt': '#F5F0E8',
        foreground: '#3D3229',
        muted: '#A89B8E',
        border: 'rgba(139, 111, 78, 0.15)',
        'border-strong': 'rgba(139, 111, 78, 0.3)',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-jost)', 'Helvetica Neue', 'sans-serif'],
        accent: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      fontSize: {
        // Fluid typography
        'xs': ['clamp(0.7rem, 0.65rem + 0.25vw, 0.8rem)', { lineHeight: '1.6' }],
        'sm': ['clamp(0.8rem, 0.75rem + 0.25vw, 0.9rem)', { lineHeight: '1.6' }],
        'base': ['clamp(0.9rem, 0.85rem + 0.25vw, 1rem)', { lineHeight: '1.6' }],
        'md': ['clamp(1rem, 0.9rem + 0.5vw, 1.15rem)', { lineHeight: '1.6' }],
        'lg': ['clamp(1.15rem, 1rem + 0.75vw, 1.4rem)', { lineHeight: '1.6' }],
        'xl': ['clamp(1.4rem, 1.1rem + 1.5vw, 2rem)', { lineHeight: '1.25' }],
        '2xl': ['clamp(1.8rem, 1.3rem + 2.5vw, 2.8rem)', { lineHeight: '1.25' }],
        '3xl': ['clamp(2.2rem, 1.5rem + 3.5vw, 3.8rem)', { lineHeight: '1.1' }],
        '4xl': ['clamp(2.8rem, 1.8rem + 5vw, 5.2rem)', { lineHeight: '1.1' }],
        'hero': ['clamp(3.2rem, 2rem + 6vw, 7rem)', { lineHeight: '1.1' }],
      },
      letterSpacing: {
        tight: '-0.02em',
        normal: '0',
        wide: '0.08em',
        wider: '0.15em',
        widest: '0.25em',
      },
      spacing: {
        'section': 'clamp(4rem, 3rem + 5vw, 8rem)',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        lg: '8px',
        xl: '16px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(44, 36, 32, 0.06)',
        DEFAULT: '0 4px 12px rgba(44, 36, 32, 0.08)',
        lg: '0 8px 30px rgba(44, 36, 32, 0.1)',
        xl: '0 16px 50px rgba(44, 36, 32, 0.12)',
        warm: '0 8px 30px rgba(196, 149, 106, 0.15)',
      },
      transitionTimingFunction: {
        'out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        fast: '200ms',
        normal: '400ms',
        slow: '600ms',
        slower: '900ms',
      },
      maxWidth: {
        container: '1280px',
        narrow: '900px',
        wide: '1440px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s var(--ease-out) forwards',
        'fade-in': 'fadeIn 0.4s var(--ease-out) forwards',
        'slide-in-left': 'slideInLeft 0.6s var(--ease-out) forwards',
        'gentle-pulse': 'gentlePulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        gentlePulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config