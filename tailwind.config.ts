import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: c("base"), ink: c("ink"), muted: c("muted"), line: c("line"), card: c("card"),
        cta: c("cta"), ctafg: c("cta-fg"), detail: c("detail"), link: c("link"), danger: c("danger"),
        gold: "#C9A24B", silver: "#B9BEC7", royal: "#2D4FE0", orange: "#D6441E",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "Haettenschweiler", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: { wider2: "0.2em", wider3: "0.32em" },
      screens: { xs: "420px" },
    },
  },
  plugins: [],
};
export default config;
