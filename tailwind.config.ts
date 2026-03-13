import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Core palette — deep navy + electric azure + warm ivory
        ink: "#0A0F1E",
        navy: {
          DEFAULT: "#0D2240",
          md: "#133260",
        },
        azure: {
          DEFAULT: "#0073E6",
          lt: "#2390FF",
          glow: "rgba(0,115,230,0.18)",
        },
        ivory: {
          DEFAULT: "#FAF8F5",
          2: "#F2EFE9",
          3: "#E8E3DB",
        },
        slate: {
          DEFAULT: "#4A5568",
          lt: "#718096",
        },
      },
      fontFamily: {
        head: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
      },
      transitionTimingFunction: {
        ease1: "cubic-bezier(.25,.46,.45,.94)",
        ease2: "cubic-bezier(.16,1,.3,1)",
      },
      maxWidth: {
        wrap: "1340px",
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(.25,.46,.45,.94) forwards",
        blink: "blink 2.5s infinite",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(22px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.85)" },
        },
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(0,115,230,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(0,115,230,.055) 1px,transparent 1px)",
        "azure-gradient": "linear-gradient(90deg,#2390FF,#60c8ff)",
      },
      backgroundSize: {
        grid: "56px 56px",
      },
      boxShadow: {
        azure: "0 14px 40px rgba(0,115,230,0.18)",
        "azure-lg": "0 20px 60px rgba(0,115,230,0.2)",
        card: "0 20px 60px rgba(0,0,0,0.09)",
        nav: "0 1px 0 rgba(10,15,30,0.09),0 4px 20px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
