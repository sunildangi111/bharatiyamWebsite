module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slideInFromLeft: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInFromRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.4)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        slideInFromLeft: 'slideInFromLeft 1s ease-out',
        slideInFromRight: 'slideInFromRight 1s ease-out',
        scaleUp: 'scaleUp 1s ease-out',
      },
      fontFamily: {
        'jersey-25': ['"Jersey 25"', 'sans-serif'],
        'inter': ["inter", 'sans-serif'],
      },
    },
  },
  plugins: [],
}