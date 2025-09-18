import type { Config } from "tailwindcss";

const config: Config = {
  // This tells Tailwind to scan all your component and page files for class names.
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // This enables dark mode.
  darkMode: "class",
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
