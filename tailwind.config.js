/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'dancing': ['Dancing Script', 'cursive'],
        'playfair': ['Playfair Display', 'serif'],
      },
      animation: {
        // Heart floating animations
        'float-up': 'floatUp 20s linear infinite',
        'float-slow': 'floatSlow 25s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        
        // Button animations
        'bounce-slow': 'bounce 3s infinite',
        'fade-in': 'fadeIn 1s ease-out',
        'fade-in-delay': 'fadeIn 1s ease-out 0.5s both',
        'fade-in-delay-2': 'fadeIn 1s ease-out 1s both',
        'fade-in-up': 'fadeInUp 1s ease-out',
        'scale-in': 'scaleIn 0.8s ease-out',
        
        // Sparkle and glow animations
        'spin-slow': 'spin 8s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        
        // Heart animations
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        
        // Confetti animation
        'confetti': 'confettiFall 5s linear forwards',
        
        // Interactive animations
        'shake': 'shake 0.5s ease-in-out',
      },
      keyframes: {
        floatUp: {
          '0%': { 
            transform: 'translateY(0) rotate(0deg)', 
            opacity: 0 
          },
          '10%': { 
            opacity: 1 
          },
          '90%': { 
            opacity: 1 
          },
          '100%': { 
            transform: 'translateY(-100vh) rotate(360deg)', 
            opacity: 0 
          },
        },
        floatSlow: {
          '0%, 100%': { 
            transform: 'translateY(0) rotate(0deg)' 
          },
          '50%': { 
            transform: 'translateY(-20px) rotate(180deg)' 
          },
        },
        float: {
          '0%, 100%': { 
            transform: 'translateY(0)' 
          },
          '50%': { 
            transform: 'translateY(-10px)' 
          },
        },
        fadeIn: {
          '0%': { 
            opacity: 0 
          },
          '100%': { 
            opacity: 1 
          },
        },
        fadeInUp: {
          '0%': { 
            opacity: 0, 
            transform: 'translateY(20px)' 
          },
          '100%': { 
            opacity: 1, 
            transform: 'translateY(0)' 
          },
        },
        scaleIn: {
          '0%': { 
            opacity: 0, 
            transform: 'scale(0.8)' 
          },
          '100%': { 
            opacity: 1, 
            transform: 'scale(1)' 
          },
        },
        glowPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(244, 63, 94, 0.5)' 
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(244, 63, 94, 0.8)' 
          },
        },
        pulseSoft: {
          '0%, 100%': { 
            opacity: 0.5 
          },
          '50%': { 
            opacity: 1 
          },
        },
        heartbeat: {
          '0%, 100%': { 
            transform: 'scale(1)' 
          },
          '50%': { 
            transform: 'scale(1.1)' 
          },
        },
        confettiFall: {
          '0%': { 
            transform: 'translateY(-100px) rotate(0deg)', 
            opacity: 1 
          },
          '100%': { 
            transform: 'translateY(100vh) rotate(720deg)', 
            opacity: 0 
          },
        },
        shake: {
          '0%, 100%': { 
            transform: 'translateX(0)' 
          },
          '10%, 30%, 50%, 70%, 90%': { 
            transform: 'translateX(-5px)' 
          },
          '20%, 40%, 60%, 80%': { 
            transform: 'translateX(5px)' 
          },
        },
        glow: {
          '0%, 100%': { 
            opacity: 0.5 
          },
          '50%': { 
            opacity: 1 
          },
        },
      },
      // Custom colors for Valentine theme
      colors: {
        'valentine': {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        'love': {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
      },
      // Custom box shadows
      boxShadow: {
        'heart': '0 10px 30px rgba(244, 63, 94, 0.3)',
        'love': '0 20px 60px rgba(236, 72, 153, 0.4)',
        'glow': '0 0 30px rgba(244, 63, 94, 0.6)',
      },
      // Background images
      backgroundImage: {
        'heart-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23f472b6\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
        'sparkle': "radial-gradient(circle at center, rgba(255,255,255,0.8) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}