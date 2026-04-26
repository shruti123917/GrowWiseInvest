/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        panel: '#1E293B',
        panelSoft: '#243247',
        positive: '#22C55E',
        negative: '#EF4444',
        warning: '#F59E0B',
        accent: '#38BDF8',
        muted: '#94A3B8',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(15, 23, 42, 0.45)',
        soft: '0 10px 30px rgba(15, 23, 42, 0.28)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.12) 1px, transparent 0)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
