import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type BadgeTone = "accent" | "success" | "neutral";

const TONES: Record<BadgeTone, string> = {
	accent:
		"border-[var(--border-card)] bg-[var(--accent-soft)] text-[var(--accent-primary)]",
	success:
		"border-[var(--status-up-border)] bg-[var(--status-up-soft)] text-[var(--status-up)]",
	neutral:
		"border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]",
};

interface BadgeProps {
	tone?: BadgeTone;
	dot?: boolean;
	className?: string;
	children: ReactNode;
}

export function Badge({
	tone = "neutral",
	dot = false,
	className,
	children,
}: BadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-caption font-medium",
				TONES[tone],
				className,
			)}
		>
			{dot && (
				<span
					className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
					aria-hidden="true"
				/>
			)}
			{children}
		</span>
	);
}
