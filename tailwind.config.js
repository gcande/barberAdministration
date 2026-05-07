/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // High-Contrast Monochrome + Accent (aplicada globalmente)
        background: "#0B0B0B", // negro profundo
        surface: "#0F0F10", // carbón suave
        primary: "#FFFFFF", // blanco — para contrastes y elementos destacados
        secondary: "#6B6B6B", // gris medio
        cta: "#FFD166", // acento mostaza
        text: "#FFFFFF", // texto principal en blanco
        muted: "#BFBFBF", // grises claros
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 6px 18px rgba(45,52,54,0.08)',
        'soft-md': '0 10px 30px rgba(45,52,54,0.10)',
      },
      transitionDuration: {
        DEFAULT: '200ms',
        fast: '150ms',
        slow: '300ms',
      },
    },
  },
  plugins: [],
};
