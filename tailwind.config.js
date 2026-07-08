/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0b",
        surface: "#141416",
        accent: {
          DEFAULT: "#f2f1ee",
          soft: "#c9c6be",
        },
        teal: "#b7b4ab",
      },
      borderRadius: {
        "4xl": "1.75rem",
      },
      fontSize: {
        "2xs": "0.65rem",
      },
      maxWidth: {
        content: "72rem",
      },
      letterSpacing: {
        widest2: "0.22em",
      },
    },
  },
  plugins: [],
};
