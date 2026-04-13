import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        navy: "var(--navy)",
        accent: "var(--accent)",
        mist: "var(--mist)",
        line: "var(--line)"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(10, 22, 40, 0.12)",
        lift: "0 18px 50px rgba(10, 22, 40, 0.16)"
      },
      borderRadius: {
        xl2: "1.5rem"
      },
      maxWidth: {
        content: "76rem"
      },
      animation: {
        float: "float 8s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
