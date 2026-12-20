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
        gold: "#C9A24B", silver: "#B9BEC7", royal: "#2D4FE0", orange: "#FF5A1F",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: { wider2: "0.2em", wider3: "0.32em" },
    },
  },
  plugins: [],
};
export default config;
