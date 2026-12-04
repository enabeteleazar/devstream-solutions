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
        // Identité Midnight Tech — tokens nommés par leur rôle pour garder
        // les composants indépendants de la palette.
        midnight: {
          DEFAULT: '#101C2C',
          steel: '#19334A',
          cyan: '#16B8B0',
          mist: '#E7F1F2',
          white: '#FFFFFF',
        },
        paper: '#FFFFFF',
        ink: '#101C2C',
        muted: '#526777',
        line: '#DCE7EA',
        // Alias conservés pour ne pas casser les composants existants.
        plum: { DEFAULT: '#16B8B0', soft: '#E7F1F2' },
      },
      maxWidth: { site: '76rem' },
    },
  },
  plugins: [],
};
