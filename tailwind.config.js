/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { display: ["Inter", "ui-sans-serif", "system-ui"] },
      boxShadow: {
        glow: "0 0 20px rgba(99,102,241,0.5)",
      },
      backgroundImage: {
        'mesh': "radial-gradient( circle at 10% 20%, rgba(99,102,241,0.15) 0%, transparent 20%), radial-gradient( circle at 90% 30%, rgba(236,72,153,0.12) 0%, transparent 25%), radial-gradient( circle at 50% 80%, rgba(245,158,11,0.18) 0%, transparent 25%)"
      }
    },
  },
  plugins: [],
}
