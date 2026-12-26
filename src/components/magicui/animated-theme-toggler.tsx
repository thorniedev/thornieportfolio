"use client";

import { Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { type ThemeMode, useTheme } from "@/src/context/ThemeContext";
import { cn } from "@/src/lib/utils";

export async function runThemeViewTransition(
	originEl: HTMLElement | null,
	applyTheme: () => void,
	duration = 500,
) {
	const doc = document as Document & {
		startViewTransition?: (cb: () => void) => { ready: Promise<void> };
	};

	if (
		!originEl ||
		!doc.startViewTransition ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	) {
		applyTheme();
		return;
	}

	const { top, left, width, height } = originEl.getBoundingClientRect();
	const x = left + width / 2;
	const y = top + height / 2;
	const maxRadius = Math.hypot(
		Math.max(left, window.innerWidth - left),
		Math.max(top, window.innerHeight - top),
	);

	const transition = doc.startViewTransition(() => {
		flushSync(() => {
			applyTheme();
		});
	});

	try {
		await transition.ready;
		document.documentElement.animate(
			{
				clipPath: [
					`circle(0px at ${x}px ${y}px)`,
					`circle(${maxRadius}px at ${x}px ${y}px)`,
				],
			},
			{
				duration,
				easing: "ease-in-out",
				pseudoElement: "::view-transition-new(root)",
			},
		);
	} catch {
		return;
	}
}

interface AnimatedThemeTogglerProps {
	className?: string;
	duration?: number;
}

export function AnimatedThemeToggler({
	className,
	duration = 500,
}: AnimatedThemeTogglerProps) {
	const { theme, toggleColorMode } = useTheme();
	const buttonRef = useRef<HTMLButtonElement>(null);
	const isDark = theme !== "light";

	const handleToggle = () => {
		void runThemeViewTransition(buttonRef.current, toggleColorMode, duration);
	};

	return (
		<button
			ref={buttonRef}
			type="button"
			onClick={handleToggle}
			aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
			title={isDark ? "Switch to light mode" : "Switch to dark mode"}
			className={cn(
				"relative inline-flex h-9 w-9 items-center justify-center rounded-control border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-elevated)]",
				className,
			)}
		>
			{isDark ? (
				<Sun className="h-4 w-4 text-amber-400 transition-transform duration-300" />
			) : (
				<Moon className="h-4 w-4 text-[var(--accent-primary)] transition-transform duration-300" />
			)}
		</button>
	);
}

export function SpringThemeSelector({ className }: { className?: string }) {
	const { theme, setTheme } = useTheme();

	const handleSelect = (
		targetTheme: ThemeMode,
		buttonEl: HTMLButtonElement | null,
	) => {
		if (theme === targetTheme) return;
		void runThemeViewTransition(buttonEl, () => setTheme(targetTheme), 480);
	};

	return (
		<div
			role="group"
			aria-label="Theme palette"
			className={cn(
				"inline-flex h-9 items-center gap-1 rounded-control border border-[var(--border-card)] bg-[var(--bg-surface)] p-1",
				className,
			)}
		>
			<button
				type="button"
				aria-pressed={theme === "spring"}
				onClick={(e) => handleSelect("spring", e.currentTarget)}
				className={cn(
					"inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-all",
					theme === "spring"
						? "bg-[#6db33f] text-[#041208] shadow-sm"
						: "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
				)}
			>
				<span
					className={cn(
						"h-2 w-2 rounded-full",
						theme === "spring" ? "bg-[#041208]" : "bg-[#6db33f]",
					)}
					aria-hidden="true"
				/>
				<span>Spring</span>
			</button>

			<button
				type="button"
				aria-pressed={theme === "blueprint"}
				onClick={(e) => handleSelect("blueprint", e.currentTarget)}
				className={cn(
					"inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-all",
					theme === "blueprint"
						? "bg-[#38bdf8] text-[#04101d] shadow-sm"
						: "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
				)}
			>
				<span
					className={cn(
						"h-2 w-2 rounded-full",
						theme === "blueprint" ? "bg-[#04101d]" : "bg-[#38bdf8]",
					)}
					aria-hidden="true"
				/>
				<span>Cyber</span>
			</button>
		</div>
	);
}
