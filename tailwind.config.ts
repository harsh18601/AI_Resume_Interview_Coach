import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                outfit: ["var(--font-outfit)", "sans-serif"],
                inter: ["var(--font-inter)", "sans-serif"],
            },
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "#3b82f6", // Use a hex color for easier v3 opacity support
                card: "var(--color-card)",
                border: "var(--color-border)",
                accent: "#a855f7",
                secondary: "#ec4899",
            },
        },
    },
    plugins: [],
};
export default config;
