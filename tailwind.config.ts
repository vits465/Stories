import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stories: {
          red: "#853C31",
          "red-dark": "#653027",
          cream: "#FAF6EC",
          sand: "#F3ECE2",
          clay: "#E6DDD0",
          ink: "#32231D",
          espresso: "#261E1B",
          muted: "#5E534D",
          amber: "#DF9A38",
          glow: "#FDF0D8",
          jain: "#15803D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(25, 20, 18, 0.08)",
        "card-hover": "0 20px 40px -12px rgba(25, 20, 18, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
