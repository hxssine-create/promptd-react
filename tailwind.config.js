/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0a", ink: "#101013", fg: "#f4f2ee",
        muted: "#8c8c95", faint: "#5a5a62",
        violet: "#8B5CF6", violetd: "#6B2FA0", violetdd: "#4C1D95",
        neon: "#22D3EE",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        brand: ['"Baloo 2"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
