import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#101315", paper: "#f2eee7", amber: "#f5b74f", cyan: "#69d4d1" }, fontFamily: { display: ["var(--font-space-grotesk)"], mono: ["var(--font-ibm-plex-mono)"] } } },
  plugins: [],
};
export default config;