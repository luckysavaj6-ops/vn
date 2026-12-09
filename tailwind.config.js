/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          electric: '#0F85D9',
          sky: '#74BFF4',
          midnight: '#080D18',
          navy: '#121E32',
          white: '#F8FAFC',
          grey: '#A7B2C2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(15, 133, 217, 0.28)',
        'glow-md': '0 0 36px rgba(15, 133, 217, 0.42)',
        'glow-lg': '0 0 60px rgba(116, 191, 244, 0.3)',
      },
      backgroundImage: {
        'blue-radial':
          'radial-gradient(circle at 50% 50%, rgba(15, 133, 217, 0.18), rgba(8, 13, 24, 0) 70%)',
        'glass-gradient':
          'linear-gradient(135deg, rgba(18, 30, 50, 0.72) 0%, rgba(8, 13, 24, 0.82) 100%)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
