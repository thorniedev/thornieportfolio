import type React from "react";
import { cn } from "@/src/lib/utils";

interface ShimmerButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	className?: string;
}

export function ShimmerButton({
	children,
	className,
	...props
}: ShimmerButtonProps) {
	return (
		<button
			className={cn(
				"group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] shadow-md transition-all duration-200 hover:opacity-95 active:scale-[0.99]",
				className,
			)}
			{...props}
		>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
			/>
			<span className="relative z-10 inline-flex items-center gap-2">
				{children}
			</span>
		</button>
	);
}
