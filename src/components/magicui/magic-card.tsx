"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type React from "react";
import { useCallback } from "react";
import { cn } from "@/src/lib/utils";

interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
	gradientSize?: number;
	gradientOpacity?: number;
	innerClassName?: string;
}

export function MagicCard({
	children,
	className,
	innerClassName,
	gradientSize = 260,
	gradientOpacity = 0.18,
	...props
}: MagicCardProps) {
	const mouseX = useMotionValue(-gradientSize);
	const mouseY = useMotionValue(-gradientSize);

	const handleMouseMove = useCallback(
		(e: React.MouseEvent<HTMLDivElement>) => {
			const { left, top } = e.currentTarget.getBoundingClientRect();
			mouseX.set(e.clientX - left);
			mouseY.set(e.clientY - top);
		},
		[mouseX, mouseY],
	);

	const handleMouseLeave = useCallback(() => {
		mouseX.set(-gradientSize);
		mouseY.set(-gradientSize);
	}, [mouseX, mouseY, gradientSize]);

	const spotlight = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, var(--accent-glow), transparent 80%)`;

	return (
		<div
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			className={cn("control-card group relative overflow-hidden", className)}
			{...props}
		>
			<div className={cn("relative z-10 h-full", innerClassName)}>{children}</div>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
			>
				<motion.div
					className="absolute inset-0 rounded-[inherit]"
					style={{ background: spotlight, opacity: gradientOpacity }}
				/>
			</div>
		</div>
	);
}
