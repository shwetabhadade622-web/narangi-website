/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EC',
        'cream-dark': '#FBEED4',
        orange: {
          DEFAULT: '#F28C1B',
          deep: '#D9700A',
          pale: '#FCE6C8',
        },
        forest: {
          DEFAULT: '#1F4D3A',
          dark: '#14352A',
          mid: '#2C6B52',
          pale: '#E3EEE7',
        },
        chili: '#B54227',
        ink: '#1E2A24',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(20, 53, 42, 0.18)',
        lift: '0 20px 44px -16px rgba(20, 53, 42, 0.3)',
      },
      borderRadius: {
        card: '24px',
      },
    },
  },
  plugins: [],
}
