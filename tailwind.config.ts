import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        steel: "#455a64",
        signal: "#e84d4d",
        mint: "#2f9e75",
        amber: "#d98b17",
        sky: "#2563eb"
      },
      boxShadow: {
        panel: "0 12px 40px rgba(23, 32, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
