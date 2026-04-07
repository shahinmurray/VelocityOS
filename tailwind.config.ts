import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#FAFAF9",
        surface: "#FFFFFF",
        "surface-elevated": "#F5F5F0",
        "text-primary": "#1A1A1A",
        "text-secondary": "#6B6B6B",
        "text-muted": "#A3A3A0",
        accent: "#2C2C2C",
        "accent-soft": "#E8E8E4",
        success: "#4A7C59",
        progress: "#C4A35A",
        locked: "#D4D4CF",
        focus: "#3B5998"
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px"
      },
      boxShadow: {
        soft: "0 1px 3px rgba(0,0,0,0.04)"
      }
    }
  },
  plugins: []
};

export default config;
