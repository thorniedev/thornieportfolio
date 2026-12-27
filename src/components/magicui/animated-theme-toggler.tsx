"use client";

import { Check, ChevronDown, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
	THEME_PRESETS,
	type ThemePreset,
	useTheme,
} from "@/src/context/ThemeContext";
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
	const { mode, toggleColorMode } = useTheme();
	const buttonRef = useRef<HTMLButtonElement>(null);
	const isDark = mode === "dark";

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

interface ThemePresetSelectorProps {
	className?: string;
	variant?: "dropdown" | "grid";
}

export function ThemePresetSelector({
	className,
	variant = "dropdown",
}: ThemePresetSelectorProps) {
	const { preset, mode, setPreset } = useTheme();
	const [open, setOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const activeMeta =
		THEME_PRESETS.find((item) => item.id === preset) ?? THEME_PRESETS[0];

	useEffect(() => {
		if (!open || variant !== "dropdown") return;

		const handlePointerDown = (event: PointerEvent) => {
			if (!containerRef.current?.contains(event.target as Node)) {
				setOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false);
			}
		};

		document.addEventListener("pointerdown", handlePointerDown);
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("pointerdown", handlePointerDown);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [open, variant]);

	const handleSelect = (
		targetPreset: ThemePreset,
		buttonEl: HTMLButtonElement | null,
	) => {
		setOpen(false);
		if (preset === targetPreset) return;
		void runThemeViewTransition(buttonEl, () => setPreset(targetPreset), 480);
	};

	if (variant === "grid") {
		return (
			<div
				role="group"
				aria-label="Theme preset"
				className={cn("grid grid-cols-2 gap-2", className)}
			>
				{THEME_PRESETS.map((item) => {
					const active = preset === item.id;
					const swatch = mode === "dark" ? item.darkSwatch : item.lightSwatch;
					return (
						<button
							key={item.id}
							type="button"
							aria-pressed={active}
							onClick={(event) => handleSelect(item.id, event.currentTarget)}
							className={cn(
								"flex min-w-0 flex-col items-start gap-0.5 overflow-hidden rounded-control border px-2.5 py-2.5 text-left transition-colors",
								active
									? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
									: "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]",
							)}
						>
							<span className="flex w-full min-w-0 items-center gap-2 text-label font-semibold">
								<span
									className="h-2.5 w-2.5 shrink-0 rounded-full"
									style={{ backgroundColor: swatch }}
									aria-hidden="true"
								/>
								<span className="truncate">{item.label}</span>
								{active && (
									<Check
										className="ml-auto h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
										aria-hidden="true"
									/>
								)}
							</span>
							<span className="w-full truncate text-[0.7rem] leading-tight text-[var(--text-muted)]">
								{item.fontLabel}
							</span>
						</button>
					);
				})}
			</div>
		);
	}

	const activeSwatch =
		mode === "dark" ? activeMeta.darkSwatch : activeMeta.lightSwatch;

	return (
		<div ref={containerRef} className={cn("relative", className)}>
			<button
				type="button"
				aria-haspopup="menu"
				aria-expanded={open}
				aria-label={`Select theme (current: ${activeMeta.label})`}
				onClick={() => setOpen((prev) => !prev)}
				className="inline-flex h-9 items-center gap-2 rounded-control border border-[var(--border-card)] bg-[var(--bg-surface)] px-3 text-caption font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-elevated)]"
			>
				<span
					className="h-2.5 w-2.5 shrink-0 rounded-full"
					style={{ backgroundColor: activeSwatch }}
					aria-hidden="true"
				/>
				<span>{activeMeta.label}</span>
				<ChevronDown
					className={cn(
						"h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-200",
						open && "rotate-180",
					)}
					aria-hidden="true"
				/>
			</button>

			{open && (
				<div
					role="menu"
					aria-label="Theme presets"
					className="absolute right-0 mt-2 w-60 overflow-hidden rounded-card border border-[var(--border-card)] bg-[var(--bg-surface)] p-1.5 shadow-2xl"
				>
					{THEME_PRESETS.map((item) => {
						const active = preset === item.id;
						const swatch = mode === "dark" ? item.darkSwatch : item.lightSwatch;
						return (
							<button
								key={item.id}
								type="button"
								role="menuitemradio"
								aria-checked={active}
								onClick={(event) => handleSelect(item.id, event.currentTarget)}
								className={cn(
									"flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
									active
										? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
										: "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
								)}
							>
								<span
									className="h-3 w-3 shrink-0 rounded-full ring-2 ring-black/10 dark:ring-white/15"
									style={{ backgroundColor: swatch }}
									aria-hidden="true"
								/>
								<span className="min-w-0 flex-1">
									<span className="block text-label font-semibold leading-tight">
										{item.label}
									</span>
									<span className="mt-0.5 block truncate text-[0.75rem] leading-tight text-[var(--text-muted)]">
										{item.fontLabel}
									</span>
								</span>
								{active && (
									<Check
										className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
										aria-hidden="true"
									/>
								)}
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
}
