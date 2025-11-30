/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        border: 'hsl(217, 19%, 25%)',
        text: 'hsl(210, 20%, 98%)',
        'text-muted': 'hsl(215, 14%, 70%)',
        primary: 'hsl(262, 83%, 58%)',
        accent: 'hsl(24, 95%, 53%)',
        success: 'hsl(142, 70%, 45%)',
        error: 'hsl(0, 70%, 50%)',
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      boxShadow: {
        xs: '0 1px 2px hsla(0, 0%, 0%, 0.05)',
        sm: '0 2px 4px hsla(0, 0%, 0%, 0.1)',
        md: '0 4px 12px hsla(0, 0%, 0%, 0.15)',
        lg: '0 8px 24px hsla(262, 83%, 58%, 0.12)',
        xl: '0 16px 32px hsla(262, 83%, 58%, 0.2)',
      },
    },
  },
  plugins: [],
}