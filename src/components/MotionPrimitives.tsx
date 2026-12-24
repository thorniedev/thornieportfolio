"use client";

import {
	MotionConfig,
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import { type MouseEvent, type ReactNode, useRef } from "react";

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
				initial={{ opacity: 0, y: 12 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0 }}
				transition={{ duration: 0.38, ease: "easeOut", delay }}
				className={className}
			>
				{children}
			</motion.div>
		</MotionConfig>
	);
}

interface Tilt3DCardProps {
	children: ReactNode;
	className?: string;
	maxTilt?: number;
}

export function Tilt3DCard({
	children,
	className = "",
	maxTilt = 6,
}: Tilt3DCardProps) {
	const prefersReducedMotion = useReducedMotion();
	const cardRef = useRef<HTMLDivElement>(null);
	const mouseX = useMotionValue(0.5);
	const mouseY = useMotionValue(0.5);

	const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.4 });
	const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.4 });

	const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
	const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

	const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
		if (prefersReducedMotion || !cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;
		mouseX.set((event.clientX - rect.left) / rect.width);
		mouseY.set((event.clientY - rect.top) / rect.height);
	};

	const handleMouseLeave = () => {
		mouseX.set(0.5);
		mouseY.set(0.5);
	};

	return (
		<div style={{ perspective: 1100 }} className="h-full">
			<motion.div
				ref={cardRef}
				onMouseMove={handleMouseMove}
				onMouseLeave={handleMouseLeave}
				style={{
					rotateX,
					rotateY,
					transformStyle: "preserve-3d",
				}}
				className={`will-change-transform h-full ${className}`}
			>
				{children}
			</motion.div>
		</div>
	);
}
