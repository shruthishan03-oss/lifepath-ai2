export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#4F46E5',
          secondary: '#7C3AED',
          accent: '#06B6D4',
        },
      },
      boxShadow: {
        glow: '0 30px 90px rgba(79, 70, 229, 0.18)',
        soft: '0 18px 55px rgba(15, 23, 42, 0.14)',
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at 14% 8%, rgba(99, 102, 241, 0.22) 0%, transparent 30%), radial-gradient(circle at 84% 16%, rgba(56, 189, 248, 0.16) 0%, transparent 29%), radial-gradient(circle at 53% 100%, rgba(124, 58, 237, 0.16) 0%, transparent 28%)',
      },
    },
  },
  plugins: [],
};
