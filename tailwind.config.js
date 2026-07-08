/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05060a",
        accent: {
          DEFAULT: "#7c5cff",
          soft: "#9b83ff",
        },
        teal: "#2ad0ca",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      fontSize: {
        "2xs": "0.65rem",
      },
    },
  },
  plugins: [],
};
