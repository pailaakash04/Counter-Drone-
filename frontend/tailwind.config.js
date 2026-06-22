module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'military-black': '#0a0e27',
        'military-navy': '#1a1f3a',
        'radar-green': '#00ff41',
        'neon-cyan': '#00ffff',
        'warning-red': '#ff1744',
        'success-green': '#4caf50',
      },
      backgroundImage: {
        'radar-grid': 'radial-gradient(circle, transparent 20%, rgba(0, 255, 65, 0.1) 100%)',
      },
      animation: {
        'radar-sweep': 'radarSweep 4s linear infinite',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-line': 'scanLine 8s linear infinite',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 20px rgba(0, 255, 255, 0.8)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}
