import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0f",
        bg2: "#0f0f1a",
        magenta: "#ff2d78",
        cyan: "#00f5ff",
        yellow: "#ffd700",
        card: "#12121e",
        "pixel-border": "#1e1e2e",
        "pixel-white": "#f0f0f0",
        "pixel-grey": "#6b7280",
      },
      fontFamily: {
        pixel: ["var(--font-press-start)", "monospace"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      boxShadow: {
        "pixel-m": "4px 4px 0px #cc1155",
        "pixel-c": "4px 4px 0px #009aa8",
        "pixel-y": "4px 4px 0px #c8a000",
      },
      transitionDuration: {
        "400": "400ms",
      },
    },
  },
  plugins: [],
};
export default config;
