import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  corePlugins: { preflight: false }, // keeps antd styles intact
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#101B2D", light: "#1B2A40", dark: "#0A1220", border: "#28364A", active: "#263449" },
        gold: { DEFAULT: "#C49A50", hover: "#D6AD60", dark: "#A77D37", champagne: "#E8D5AD", text: "#B78B43" },
        ivory: { DEFAULT: "#F5F1E8", 2: "#EEE9DF", border: "#E5DED1", hover: "#FAF7F0" },
        bid: { DEFAULT: "#16845B", hover: "#11734E" },
        danger: { DEFAULT: "#C44747", hover: "#A93636" },
        ink: { DEFAULT: "#172235", 2: "#263449", body: "#4B5563", muted: "#89909B" },
        
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
