/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ps: {
          bg:     '#080808',
          card:   '#111111',
          card2:  '#161616',
          border: '#1f1f1f',
          border2:'#2a2a2a',
          amber:  '#f59e0b',
          'amber-light': '#fbbf24',
          'amber-dark':  '#d97706',
          muted:  '#6b7280',
          dim:    '#374151',
          red:    '#ef4444',
          green:  '#22c55e',
          text:   '#f5f5f5',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'ping-slow': 'ping 2s cubic-bezier(0,0,0.2,1) infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

