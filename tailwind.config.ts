import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef4fb",
          100: "#d9e7f5",
          600: "#1f4f7a",
          700: "#173e61",
          800: "#123350",
          900: "#0f2740"
        },
        clinical: {
          gray: "#f4f7fb",
          line: "#d9e2ec",
          ink: "#1f2937"
        }
      },
      boxShadow: {
        soft: "0 14px 40px rgba(15, 39, 64, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

