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
					"clamp(1.25rem, 0.5vw + 1.1rem, 1.5rem)",
					{ lineHeight: "1.3", letterSpacing: "-0.01em" },
				],
				"body-lg": ["1.0625rem", { lineHeight: "1.7" }],
				body: ["0.9375rem", { lineHeight: "1.7" }],
				label: ["0.875rem", { lineHeight: "1.25rem" }],
				caption: ["0.75rem", { lineHeight: "1rem" }],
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
