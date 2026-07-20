import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0b0d',
          soft: '#12141a',
          muted: '#1a1d26',
        },
        mist: {
          DEFAULT: '#e8eaef',
          dim: '#9aa3b5',
          faint: '#5c6578',
        },
        steel: {
          DEFAULT: '#7eb0d4',
          soft: '#a8c9e0',
          deep: '#4a7fa3',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
} satisfies Config
