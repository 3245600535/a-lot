/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f8f5ef',
        mist: '#e7edf2',
        fogBlue: '#8ea5bb',
        wood: '#b8926f',
        textDeep: '#27313d'
      },
      boxShadow: {
        soft: '0 10px 40px rgba(39, 49, 61, 0.08)'
      }
    }
  },
  plugins: []
};
