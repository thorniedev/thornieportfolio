export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
	ui: 0.18,
	overlay: 0.24,
	reveal: 0.5,
} as const;

export const panelSwap = {
	initial: { opacity: 0, y: 6 },
	animate: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: -4 },
	transition: { duration: DURATION.ui, ease: EASE_OUT },
};
