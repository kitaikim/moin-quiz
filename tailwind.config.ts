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
        // MDS Brand Primary
        primary: {
          10: "#e5f2ff",
          20: "#e5f2ff",
          30: "#b2d9ff",
          50: "#2292ff",
          60: "#0082ff",
          70: "#0070d9",
          90: "#0050a0",
          100: "#021457",
        },
        // MDS Greyscale
        grey: {
          0: "#ffffff",
          5: "#f7f7f8",
          30: "#daddde",
          45: "#a9abb4",
          500: "#5b6270",
          700: "#0f1623",
        },
        // MDS Functional
        red: {
          40: "#ff8594",
          50: "#ff5d70",
        },
        green: {
          50: "#00c471",
          10: "#e6f9f0",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 2px 16px rgba(0, 130, 255, 0.08)",
        button: "0 4px 12px rgba(0, 130, 255, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
