/**** Tailwind Config ****/
module.exports = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        electric: '#00f6ff',
        neonPurple: '#9d4edd',
        baseBlack: '#0a0a0a',
        baseWhite: '#ffffff',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 10px rgba(0,246,255,0.6), 0 0 20px rgba(157,78,221,0.4)'
      },
      backgroundImage: {
        'grid': "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '24px 24px'
      }
    },
  },
  plugins: [],
}