module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: "#FF9AA2", // pink-300
          50: "#FEF2F2", // rose-50
          100: "#FDE8E8", // rose-100
          200: "#FBD5D5", // rose-200
          300: "#FF9AA2", // pink-300
          400: "#FF7A85", // pink-400
          500: "#FF5A68", // pink-500
          600: "#E53E3E", // red-500
          700: "#C53030", // red-600
          800: "#9B2C2C", // red-700
          900: "#742A2A", // red-800
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#FFB7B2", // orange-200
          50: "#FFFAF0", // orange-50
          100: "#FEEBC8", // orange-100
          200: "#FFB7B2", // orange-200
          300: "#FBD38D", // orange-300
          400: "#F6AD55", // orange-400
          500: "#ED8936", // orange-500
          600: "#DD6B20", // orange-600
          700: "#C05621", // orange-700
          800: "#9C4221", // orange-800
          900: "#7B341E", // orange-900
        },
        // Accent Colors
        accent: {
          DEFAULT: "#FFDAC1", // yellow-200
          50: "#FFFFF0", // yellow-50
          100: "#FEFCBF", // yellow-100
          200: "#FFDAC1", // yellow-200
          300: "#FAF089", // yellow-300
          400: "#F6E05E", // yellow-400
          500: "#ECC94B", // yellow-500
          600: "#D69E2E", // yellow-600
          700: "#B7791F", // yellow-700
          800: "#975A16", // yellow-800
          900: "#744210", // yellow-900
        },
        // Background Colors
        background: "#FFFEF7", // warm-50
        surface: "#F8F6F0", // stone-100
        // Text Colors
        text: {
          primary: "#2D3748", // gray-700
          secondary: "#718096", // gray-500
          muted: "#A0AEC0", // gray-400
        },
        // Status Colors
        success: {
          DEFAULT: "#68D391", // green-400
          50: "#F0FFF4", // green-50
          100: "#C6F6D5", // green-100
          200: "#9AE6B4", // green-200
          300: "#68D391", // green-300
          400: "#48BB78", // green-400
          500: "#38A169", // green-500
          600: "#2F855A", // green-600
          700: "#276749", // green-700
          800: "#22543D", // green-800
          900: "#1C4532", // green-900
        },
        warning: {
          DEFAULT: "#F6AD55", // orange-400
          50: "#FFFAF0", // orange-50
          100: "#FEEBC8", // orange-100
          200: "#FBD38D", // orange-200
          300: "#F6AD55", // orange-300
          400: "#ED8936", // orange-400
          500: "#DD6B20", // orange-500
          600: "#C05621", // orange-600
          700: "#9C4221", // orange-700
          800: "#7B341E", // orange-800
          900: "#652B19", // orange-900
        },
        error: {
          DEFAULT: "#FC8181", // red-400
          50: "#FEF2F2", // red-50
          100: "#FED7D7", // red-100
          200: "#FEB2B2", // red-200
          300: "#FC8181", // red-300
          400: "#F56565", // red-400
          500: "#E53E3E", // red-500
          600: "#C53030", // red-600
          700: "#9B2C2C", // red-700
          800: "#822727", // red-800
          900: "#63171B", // red-900
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        handwritten: ['Caveat', 'cursive'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'deep': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'organic': '0 6px 25px rgba(0, 0, 0, 0.1)',
        'primary': '0 4px 20px rgba(255, 154, 162, 0.3)',
        'success': '0 4px 20px rgba(104, 211, 145, 0.3)',
      },
      animation: {
        'bounce-gentle': 'bounce 2s infinite',
        'pulse-soft': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'spring': 'spring 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        spring: {
          '0%': { transform: 'scale(0.8)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      transitionTimingFunction: {
        'organic': 'ease-out',
        'spring': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      transitionDuration: {
        'organic': '300ms',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}