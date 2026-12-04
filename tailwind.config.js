/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        brown: {
          900: 'var(--brown-900)',
          700: 'var(--brown-700)',
          500: 'var(--brown-500)',
          300: 'var(--brown-300)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          ink: 'var(--on-accent)',
          softInk: 'var(--accent)',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        heading: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        xs: ['0.85rem', { lineHeight: '1.45' }],
        base: ['1.0625rem', { lineHeight: '1.65' }],
        lg: ['1.2rem', { lineHeight: '1.5' }],
        '2xl': ['1.7rem', { lineHeight: '1.25' }],
        display: ['clamp(2.8rem, 8vw, 5.2rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
      },
      borderRadius: {
        surface: '16px',
        control: '10px',
      },
    },
  },
  plugins: [],
};
