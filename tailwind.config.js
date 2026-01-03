/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'deep-slate': '#0f172a',
        'hotel-gold': '#d4af37',
        'hotel-navy': '#1e293b',
        'housing-green': '#10b981',
        'housing-sage': '#6ee7b7',
        'property-blue': '#3b82f6',
        'property-silver': '#cbd5e1',
        // New "Cooler" Neon/Glass Theme Colors
        'neon-cyan': '#06b6d4',      // Cyan-500 equivalent
        'neon-violet': '#8b5cf6',    // Violet-500
        'neon-fuchsia': '#d946ef',   // Fuchsia-500
        'night-black': '#020617',    // Slate-950 base
        'glass-border': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 10px rgba(139, 92, 246, 0.5)' },
          'to': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.8), 0 0 10px rgba(6, 182, 212, 0.5)' }
        }
      },
    },
  },
  plugins: [],
}
