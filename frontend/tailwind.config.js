/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#af101a',
          red: '#D32F2F',
          container: '#d32f2f',
        },
        secondary: {
          DEFAULT: '#4e6073',
          slate: '#2C3E50',
          black: '#1A1A1A',
        },
        accent: {
          teal: '#00BCD4',
          gold: '#FFB81C',
        },
        surface: {
          DEFAULT: '#fff8f7',
          variant: '#f9dcd9',
        },
        neutral: {
          gray: '#4A4A4A',
          light: '#F8F8F8',
        }
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
      },
      spacing: {
        'container-max': '1280px',
        'gutter': '24px',
        'section-padding': '80px',
      }
    },
  },
  plugins: [],
}
