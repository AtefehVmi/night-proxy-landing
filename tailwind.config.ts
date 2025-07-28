import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0052F2",
        bodyGray: "#8A8D97",
        headerBorder: "#FFFFFF0D",
        heroText: "#FFFFFFA6",
        background1: "#11162B",
        background2: "#090F24",
        backgroundMain: "#040A20",
        textGray: "#FFFFFFC7",
        background500: "#161B30",
        background400: "#1D2236",
        backgroundGrey: "#D9D9D9",
        borderColor3: "#FFFFFF08",
        borderColor10: "#FFFFFF1A",
        background200: "#404556",
        accentMain: "#F90044",
        textHero: "#FFFFFF7A",
        gray_300: "#D4E3E9",
        gray_600: "#72899D",
      },
      backgroundImage: {
        "diamond-gradient": "linear-gradient(to right, #FFFFFF, #FFFFFF00)",
        "radial-gradient":
          "radial-gradient(50% 50% at 50% 50%, rgba(9, 15, 36, 0) 0%, #090F24 100%)",
        "second-radial-gradient":
          "radial-gradient( rgba(0, 82, 242, 0.15) 0%, rgba(0, 0, 0, 0), rgba(45, 46, 50, 0) 100%)",
        "linear-gradient":
          "linear-gradient(0deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.03)),linear-gradient(-236.21deg, #0052F2 3.88%, rgba(255, 255, 255, 0) 34.67%, rgba(255, 255, 255, 0) 34.67%)",
        "blog-gradient":
          "linear-gradient(0deg, rgba(4, 10, 32, 0.95) 41.45%, rgba(4, 10, 32, 0) 96.68%)",
        "custom-radial": `radial-gradient(
          35.86% 47.32% at 63.97% 52.15%,
          rgba(0, 82, 242, 0.27) 40.93%,
          rgba(0, 0, 0, 0) 100%,
          rgba(45, 46, 50, 0) 100%
        )`,
      },
      boxShadow: {
        "range-thumb": "0px 4px 16px 0px #10182824",
        "shadow-glow": "0px 0px 5px #FFFFFF, 0px 0px 25px #FFFFFF7A",
        cart: "0px 12px 64px 0px #010204",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
      backdropBlur: {
        "32": "32px",
      },
      screens: {
        "2xl": "1920px",
        "3xl": "2560px",
      },
      margin: { 30: "30px" },
      fontSize: {
        32: ["32px", { lineHeight: "64px" }],
        13: ["13px", { lineHeight: "26px" }],
        40: ["40px", { lineHeight: "80px" }],
      },
      keyframes: {
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
      },
      animation: {
        "spin-reverse": "spin-reverse 10s linear infinite",
      },
    },
  },

  plugins: [],
} satisfies Config;
