import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonStyleProps {
	variant?: ButtonVariant;
	size?: ButtonSize;
	className?: string;
}

const BASE =
	"inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-control font-semibold transition-[transform,background-color,border-color,color,filter] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
	primary:
		"bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-[0_10px_28px_-14px_var(--accent-glow)] hover:brightness-110",
	secondary:
		"border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-elevated)]",
	ghost:
		"text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]",
};

const SIZES: Record<ButtonSize, string> = {
	sm: "h-9 px-3.5 text-label",
	md: "h-11 px-5 text-label",
	lg: "h-12 px-6 text-base",
	icon: "h-10 w-10",
};

export function buttonClasses({
	variant = "primary",
	size = "md",
	className,
}: ButtonStyleProps = {}) {
	return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

export function Button({
	variant,
	size,
	className,
	type = "button",
	...props
}: ButtonStyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			type={type}
			className={buttonClasses({ variant, size, className })}
			{...props}
		/>
	);
}

export function ButtonLink({
	variant,
	size,
	className,
	...props
}: ButtonStyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
	return (
		<a className={buttonClasses({ variant, size, className })} {...props} />
	);
}
