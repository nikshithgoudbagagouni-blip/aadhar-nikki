import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cyber-blue': '#0066CC',
        'cyber-dark': '#0A0E27',
        'cyber-light': '#F5F7FF',
        'security-green': '#00D084',
        'alert-red': '#FF3B30',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'data-flow': 'dataFlow 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        dataFlow: {
          '0%, 100%': { opacity: '0.5', transform: 'translateY(0px)' },
          '50%': { opacity: '1', transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 102, 204, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 102, 204, 0.8)' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
export default config
