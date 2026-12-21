/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce6f2',
          200: '#bccfe6',
          300: '#8fadd3',
          400: '#5d85bd',
          500: '#3d68a5',
          600: '#2d5189',
          700: '#26406e',
          800: '#1f3458',
          900: '#16263f',
          950: '#0d182b',
        },
        sky2: {
          50: '#eff8ff',
          100: '#dbeefe',
          200: '#bfe2fe',
          300: '#93d0fd',
          400: '#60b6fa',
          500: '#3b99f6',
          600: '#2580eb',
          700: '#1d69d8',
          800: '#1e57af',
          900: '#1e4a8a',
        },
        plum: {
          50: '#f7f3fe',
          100: '#efe8fd',
          200: '#e0d4fb',
          300: '#c9b6f7',
          400: '#ac90f0',
          500: '#9268e8',
          600: '#7f4bdb',
          700: '#6d3ac0',
          800: '#5b329e',
          900: '#4c2f80',
          950: '#2f1b52',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(13, 24, 43, 0.06), 0 4px 16px rgba(13, 24, 43, 0.08)',
        lift: '0 2px 4px rgba(13, 24, 43, 0.08), 0 12px 32px rgba(13, 24, 43, 0.12)',
      },
    },
  },
  plugins: [],
};
