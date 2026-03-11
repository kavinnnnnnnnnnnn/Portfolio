/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B0F1A",
        secondary: "#6C63FF",
        accent: "#00F5FF",
      },
      fontFamily: {
        heading: ["Orbitron", "Poppins", "sans-serif"],
        body: ["Inter", "Roboto", "sans-serif"],
      },
      boxShadow: {
        'glow-purple': '0 0 15px rgba(108, 99, 255, 0.5)',
        'glow-cyan': '0 0 15px rgba(0, 245, 255, 0.5)',
      }
    },
  },
  plugins: [],
}
