import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: {
    ink: "rgb(var(--text) / <alpha-value>)",
    paper: "rgb(var(--background) / <alpha-value>)",
    amber: "rgb(var(--accent) / <alpha-value>)",
    cyan: "rgb(var(--secondary) / <alpha-value>)",
    white: "rgb(var(--text) / <alpha-value>)",
    surface: "rgb(var(--surface) / <alpha-value>)",
  }, fontFamily: { display: ["var(--font-space-grotesk)"], mono: ["var(--font-ibm-plex-mono)"] } } },
  plugins: [],
};
export default config;