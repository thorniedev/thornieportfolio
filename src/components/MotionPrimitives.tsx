"use client";

import {
	MotionConfig,
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
	type Variants,
} from "framer-motion";
import { type PointerEvent, type ReactNode, useRef } from "react";
import { DURATION, EASE_OUT } from "@/src/lib/motion";

const ITEM_VARIANTS: Variants = {
	hidden: { opacity: 0, y: 24, rotateX: 14, transformPerspective: 900 },
	show: {
		opacity: 1,
		y: 0,
		rotateX: 0,
		transformPerspective: 900,
		transition: { duration: 0.65, ease: EASE_OUT },
	},
};

interface MotionRevealProps {
	children: ReactNode;
	className?: string;
	delay?: number;
}

export function MotionReveal({
	children,
	className,
	delay = 0,
}: MotionRevealProps) {
	return (
		<MotionConfig reducedMotion="user">
			<motion.div
				initial={{ opacity: 0, y: 16 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.15 }}
				transition={{ duration: DURATION.reveal, ease: EASE_OUT, delay }}
				className={className}
			>
				{children}
			</motion.div>
		</MotionConfig>
	);
}

interface RevealGroupProps {
	children: ReactNode;
	className?: string;
	stagger?: number;
	delay?: number;
	immediate?: boolean;
	as?: "div" | "ul" | "ol";
}

export function RevealGroup({
	children,
	className,
	stagger = 0.07,
	delay = 0,
	immediate = false,
	as = "div",
}: RevealGroupProps) {
	const variants: Variants = {
		hidden: {},
		show: { transition: { staggerChildren: stagger, delayChildren: delay } },
	};
	const trigger = immediate
		? { initial: "hidden", animate: "show" }
		: {
				initial: "hidden",
				whileInView: "show",
				viewport: { once: true, amount: 0.12 },
			};
	const Component =
		as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;

	return (
		<MotionConfig reducedMotion="user">
			<Component variants={variants} className={className} {...trigger}>
				{children}
			</Component>
		</MotionConfig>
	);
}

interface RevealItemProps {
	children: ReactNode;
	className?: string;
	as?: "div" | "li";
}

export function RevealItem({ children, className, as = "div" }: RevealItemProps) {
	const Component = as === "li" ? motion.li : motion.div;
	return (
		<Component variants={ITEM_VARIANTS} className={className}>
			{children}
		</Component>
	);
}

interface TiltCardProps {
	children: ReactNode;
	className?: string;
	max?: number;
}

export function TiltCard({ children, className, max = 5 }: TiltCardProps) {
	const reduceMotion = useReducedMotion();
	const ref = useRef<HTMLDivElement>(null);
	const x = useMotionValue(0.5);
	const y = useMotionValue(0.5);
	const springX = useSpring(x, { stiffness: 150, damping: 18 });
	const springY = useSpring(y, { stiffness: 150, damping: 18 });
	const rotateX = useTransform(springY, [0, 1], [max, -max]);
	const rotateY = useTransform(springX, [0, 1], [-max, max]);

	const handleMove = (event: PointerEvent<HTMLDivElement>) => {
		if (reduceMotion || event.pointerType === "touch" || !ref.current) return;
		const active = document.activeElement;
		if (
			active &&
			ref.current.contains(active) &&
			(active.tagName === "INPUT" || active.tagName === "TEXTAREA")
		) {
			return;
		}
		const rect = ref.current.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		x.set((event.clientX - rect.left) / rect.width);
		y.set((event.clientY - rect.top) / rect.height);
	};

	const handleLeave = () => {
		x.set(0.5);
		y.set(0.5);
	};

	return (
		<div className={className} style={{ perspective: "1400px" }}>
			<motion.div
				ref={ref}
				onPointerMove={handleMove}
				onPointerLeave={handleLeave}
				whileHover={reduceMotion ? undefined : { y: -3 }}
				transition={{ duration: 0.22, ease: EASE_OUT }}
				style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
				className="flex h-full flex-col will-change-transform"
			>
				{children}
			</motion.div>
		</div>
	);
}
