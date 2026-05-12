/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'echo-black': '#0a0a0b',
        'echo-dark': '#141415',
        'echo-fog': '#2a2a2d',
        'echo-mist': '#8a8a8d',
        'echo-cream': '#f5f5f0',
        'echo-glass': 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        'display': ['Cormorant Garamond', 'serif'],
        'body': ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'float': 'float 10s ease-in-out infinite',
        'pulse-slow': 'pulse 8s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
