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
                cozy: {
                    base: '#fafaf9', // stone-50
                    warm: '#fff7ed', // orange-50
                    text: '#44403c', // stone-700
                    muted: '#78716c', // stone-500
                },
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
            fontFamily: {
                sans: ['var(--font-nunito)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
