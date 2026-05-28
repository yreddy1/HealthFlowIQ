/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0a1628',
          800: '#0f2040',
          700: '#162a52',
          600: '#1e3a6e',
          500: '#264d91',
        },
        teal: {
          400: '#00d4f5',
          500: '#00b4d8',
          600: '#0096b7',
        },
        slate: {
          850: '#1a2332',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #0a1628 0%, #162a52 100%)',
        'gradient-card': 'linear-gradient(145deg, #0f2040 0%, #162a52 100%)',
      },
    },
  },
  plugins: [],
};
