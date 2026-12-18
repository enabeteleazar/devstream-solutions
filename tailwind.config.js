/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'Times New Roman', 'serif'],
      },
      colors: {
        midnight: {
          DEFAULT: 'var(--site-footer-bg)',
          steel: 'var(--site-accent-strong)',
          cyan: 'var(--site-accent)',
          mist: 'var(--site-footer-muted)',
          white: 'var(--site-footer-text)',
        },
        paper: 'var(--site-bg)',
        ink: 'var(--site-text)',
        muted: 'var(--site-muted)',
        line: 'var(--site-line)',
        // Aliases historiques conservés pour les composants existants.
        plum: { DEFAULT: 'var(--site-accent-strong)', soft: 'var(--site-accent-soft)' },
      },
      maxWidth: { site: '76rem' },
    },
  },
  plugins: [],
};
