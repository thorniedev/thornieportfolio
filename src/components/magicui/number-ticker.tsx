"use client";

import { useInView, useMotionValue, useSpring } from "framer-motion";
import { type RefObject, useEffect, useRef } from "react";
import { cn } from "@/src/lib/utils";

interface NumberTickerProps {
	value: number;
	className?: string;
	decimalPlaces?: number;
}

export function NumberTicker({
	value,
	className,
	decimalPlaces = 0,
}: NumberTickerProps) {
	const ref = useRef<HTMLSpanElement>(null);
	const motionValue = useMotionValue(value);
	const springValue = useSpring(motionValue, {
		damping: 36,
		stiffness: 140,
	});
	const isInView = useInView(ref as RefObject<Element>, {
		once: true,
		margin: "0px",
	});

	useEffect(() => {
		if (!isInView) return;
		motionValue.set(0);
		const id = window.requestAnimationFrame(() => {
			motionValue.set(value);
		});
		return () => window.cancelAnimationFrame(id);
	}, [motionValue, isInView, value]);

	useEffect(() => {
		return springValue.on("change", (latest) => {
			if (ref.current) {
				ref.current.textContent = Intl.NumberFormat("en-US", {
					minimumFractionDigits: decimalPlaces,
					maximumFractionDigits: decimalPlaces,
				}).format(Number(latest.toFixed(decimalPlaces)));
			}
		});
	}, [springValue, decimalPlaces]);

	return (
		<span ref={ref} className={cn("tabular-nums", className)}>
			{Intl.NumberFormat("en-US", {
				minimumFractionDigits: decimalPlaces,
				maximumFractionDigits: decimalPlaces,
			}).format(value)}
		</span>
	);
}
