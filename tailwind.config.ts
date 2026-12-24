import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ["var(--font-sans-active)"],
				mono: ["var(--font-mono-active)"],
			},
			screens: {
				xs: "450px",
			},
		},
	},
	plugins: [],
};

export default config;
