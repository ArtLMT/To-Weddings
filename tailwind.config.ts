import type { Config } from "tailwindcss";
import { colors, fonts } from "./src/lib/theme";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors,
      fontFamily: {
        serif: [fonts.serif, "serif"],
        sans: [fonts.sans, "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
