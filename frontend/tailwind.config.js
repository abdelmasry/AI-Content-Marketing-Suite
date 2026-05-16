/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lumina: {
          navy: '#101828',
          indigo: '#4F46E5',
          violet: '#7C3AED',
          surface: '#f9f9ff',
          'surface-card': '#ffffff',
          'surface-dim': '#d0daf2',
          'surface-container': '#e8eeff',
          gray: {
            50: '#f9f9ff',
            100: '#e8eeff',
            200: '#c6c6cd',
            400: '#76777d',
            600: '#45474c',
            800: '#111c2d',
            900: '#101828',
          }
        }
      },
      backgroundImage: {
        'ai-gradient': 'linear-gradient(to right, #4F46E5, #7C3AED)',
      },
      boxShadow: {
        'soft': '0 2px 4px rgba(0, 0, 0, 0.04)',
        'glass': '0 10px 15px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
