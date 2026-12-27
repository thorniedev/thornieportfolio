import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			fontFamily: {
				display: ["var(--font-display-active)"],
				sans: ["var(--font-sans-active)"],
				mono: ["var(--font-mono-active)"],
			},
			fontSize: {
				display: [
					"clamp(2.25rem, 3.2vw + 1.1rem, 3.75rem)",
					{ lineHeight: "1.08", letterSpacing: "-0.025em" },
				],
				h2: [
					"clamp(1.75rem, 1.6vw + 1.2rem, 2.5rem)",
					{ lineHeight: "1.15", letterSpacing: "-0.02em" },
				],
				h3: [
					"clamp(1.375rem, 0.55vw + 1.15rem, 1.625rem)",
					{ lineHeight: "1.28", letterSpacing: "-0.015em" },
				],
				"body-lg": ["1.15625rem", { lineHeight: "1.7" }],
				body: ["1.03125rem", { lineHeight: "1.75" }],
				label: ["0.9375rem", { lineHeight: "1.45" }],
				caption: ["0.8125rem", { lineHeight: "1.35" }],
			},
			borderRadius: {
				control: "var(--radius-control)",
				card: "var(--radius-card)",
			},
			screens: {
				xs: "450px",
			},
		},
	},
	plugins: [],
};

export default config;
