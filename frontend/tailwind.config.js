/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: '#10a37f',
        'accent-hover': '#0d8f6f',
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#e4e4e7',
            a: { color: '#10a37f' },
            code: { color: '#f4f4f5', backgroundColor: '#27272a', borderRadius: '4px', padding: '2px 4px' },
            'pre code': { backgroundColor: 'transparent', padding: 0 },
          },
        },
      },
    },
  },
  plugins: [],
}
