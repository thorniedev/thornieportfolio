import type React from "react";
import { cn } from "@/src/lib/utils";

interface TerminalProps {
	children: React.ReactNode;
	title?: string;
	rightSlot?: React.ReactNode;
	className?: string;
}

export function Terminal({
	children,
	title = "bash",
	rightSlot,
	className,
}: TerminalProps) {
	return (
		<div
			className={cn(
				"control-card flex flex-col overflow-hidden",
				className,
			)}
		>
			<div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
				<div className="flex items-center gap-2">
					<div className="flex items-center gap-1.5" aria-hidden="true">
						<span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
						<span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
						<span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
					</div>
					<span className="ml-2 font-mono text-xs font-medium text-[var(--text-secondary)]">
						{title}
					</span>
				</div>
				{rightSlot}
			</div>
			<div className="flex-1 bg-[var(--bg-recessed)] p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed">
				{children}
			</div>
		</div>
	);
}
