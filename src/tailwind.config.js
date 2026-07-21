/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'count-up': 'countUp 0.8s ease-out forwards',
        'gradient': 'gradient-shift 3s ease infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'particle-float': 'particle-float 5s ease-in-out infinite',
        'wave': 'wave 20s ease-in-out infinite',
        'shine': 'shine 25s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          'from': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        slideInLeft: {
          'from': {
            opacity: '0',
            transform: 'translateX(-30px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        slideInRight: {
          'from': {
            opacity: '0',
            transform: 'translateX(30px)'
          },
          'to': {
            opacity: '1',
            transform: 'translateX(0)'
          }
        },
        countUp: {
          'from': {
            opacity: '0',
            transform: 'scale(0.5)'
          },
          'to': {
            opacity: '1',
            transform: 'scale(1)'
          }
        },
        'gradient-shift': {
          '0%, 100%': {
            'background-position': '0% 50%'
          },
          '50%': {
            'background-position': '100% 50%'
          }
        },
        'pulse-glow': {
          '0%, 100%': {
            'box-shadow': '0 0 5px rgba(139, 92, 246, 0.3)'
          },
          '50%': {
            'box-shadow': '0 0 20px rgba(139, 92, 246, 0.6), 0 0 30px rgba(139, 92, 246, 0.4)'
          }
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0px) rotate(0deg)'
          },
          '33%': {
            transform: 'translateY(-20px) rotate(2deg)'
          },
          '66%': {
            transform: 'translateY(-10px) rotate(-1deg)'
          }
        },
        'particle-float': {
          '0%, 100%': {
            transform: 'translateY(0px) translateX(0px)'
          },
          '25%': {
            transform: 'translateY(-10px) translateX(5px)'
          },
          '50%': {
            transform: 'translateY(-5px) translateX(-5px)'
          },
          '75%': {
            transform: 'translateY(-15px) translateX(3px)'
          }
        },
        wave: {
          '0%, 100%': {
            transform: 'translateX(0%) rotate(0deg)'
          },
          '50%': {
            transform: 'translateX(50%) rotate(180deg)'
          }
        },
        shine: {
          '0%, 100%': {
            transform: 'translateX(-100%)'
          },
          '50%': {
            transform: 'translateX(100%)'
          }
        }
      }
    },
  },
  plugins: [],
}