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
      },
      backgroundImage: {
        "diamond-gradient": "linear-gradient(to right, #FFFFFF, #FFFFFF00)",
        "radial-gradient":
          "radial-gradient(50% 50% at 50% 50%, rgba(9, 15, 36, 0) 0%, #090F24 100%)",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
    },
  },

  plugins: [],
} satisfies Config;
