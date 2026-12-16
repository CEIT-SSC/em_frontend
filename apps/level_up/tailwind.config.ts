import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        estedad: ["Estedad", "sans-serif"],
        vazirmatn: ["Vazirmatn", "sans-serif"],
        "iran-yekan": ["IRANYekanX", "sans-serif"],
        "sf-pro": ["SF Pro Rounded", "sans-serif"],
      },
      colors: {
        primary: "#23264D",
        action: "#DC3626",
        "offline-workshop": "#0F6B88",

        "antd-primary": "#23264D",
        "antd-primary-hover": "#30356B",
        "antd-primary-active": "#181A36",
        "antd-success": "#0D9488",
        "antd-warning": "#F59E0B",
        "antd-error": "#EF4444",

        "antd-bg-base": "#FFFFFF",
        "antd-bg-container": "#F8FAFC",
        "antd-bg-elevated": "#FFFFFF",
        "antd-text": "#111827",
        "antd-text-secondary": "#4B5563",
        "antd-layout-header": "#23264D",
        "antd-layout-body": "#F3F4F8",

        "antd-dark-bg-base": "#121324",
        "antd-dark-bg-container": "#1B1D36",
        "antd-dark-bg-elevated": "#23264D",
        "antd-dark-text": "#F8FAFC",
        "antd-dark-text-secondary": "#A1A1AA",
        "antd-dark-layout-header": "#23264D",
        "antd-dark-layout-body": "#121324",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
  darkMode: "class",
  corePlugins: {
    preflight: false, // Disable to avoid conflicts with Ant Design
  },
};

export default config;
