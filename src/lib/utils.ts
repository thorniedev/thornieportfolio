export type ClassValue =
	| string
	| number
	| boolean
	| null
	| undefined
	| Record<string, boolean | undefined | null>
	| ClassValue[];

export function cn(...inputs: ClassValue[]): string {
	const classes: string[] = [];

	const push = (val: ClassValue) => {
		if (!val) return;
		if (typeof val === "string" || typeof val === "number") {
			classes.push(String(val));
		} else if (Array.isArray(val)) {
			for (const item of val) push(item);
		} else if (typeof val === "object") {
			for (const [key, active] of Object.entries(val)) {
				if (active) classes.push(key);
			}
		}
	};

	for (const input of inputs) push(input);
	return classes.join(" ");
}
