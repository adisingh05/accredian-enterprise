import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F1B3D",
          light: "#3D4E81",
        },
        paper: "#FAFAF7",
        mist: "#EDEFF5",
        amber: {
          DEFAULT: "#E8A33D",
          dark: "#C97F1E",
        },
        graphite: "#2A2E35",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
      backgroundImage: {
        "grain-gradient":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(232,163,61,0.10), rgba(15,27,61,0))",
      },
    },
  },
  plugins: [],
};

export default config;
