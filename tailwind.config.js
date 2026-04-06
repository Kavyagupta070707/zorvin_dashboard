/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#299D91",
        "gray-02": "#878787",
        "gray-01": "#666666",
        "gray-03": "#9F9F9F",
        "gray-04": "#D1D1D1",
        "gray-05": "#E8E8E8",
        "gray-06": "#F3F3F3",
        secondary: "#525256",
        "special-red": "#E73D1C",
        "special-green": "#4DAF6E",
        "special-bg": "#D2D2D2",
        "special-main-bg": "#F4F5F7",
        "default-black": "#191919",
        white: "#FFFFFF",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      fontSize: {
        "22": "22px",
        "24": "24px",
      },
      boxShadow: {
        "01": "0px 20px 25px rgba(76, 103, 100, 0.1)",
      },
    },
  },
  plugins: [],
}
