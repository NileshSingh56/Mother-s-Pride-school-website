/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef3ff",
          100: "#dce7ff",
          200: "#b9cfff",
          300: "#94b7ff",
          400: "#5f8dff",
          500: "#2563eb",
          600: "#0047AB",
          700: "#003a8d",
          800: "#0f2f6b",
          900: "#0c224b",
        },
        brand: {
          navy: "#191970",
          charcoal: "#2c2e43",
          cream: "#F8F8F8",
          parchment: "#F5F5DC",
          accent: "#FFC857",
          accentDark: "#f4a259",
        },
      },
      fontFamily: {
        heading: ["Poppins", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 45px rgba(0, 71, 171, 0.12)",
      },
    },
  },
  plugins: [],
};

