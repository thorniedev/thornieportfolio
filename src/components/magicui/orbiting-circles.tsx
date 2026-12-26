import React from "react";
import { cn } from "@/src/lib/utils";

export interface OrbitingCirclesProps
	extends React.HTMLAttributes<HTMLDivElement> {
	className?: string;
	children?: React.ReactNode;
	reverse?: boolean;
	duration?: number;
	delay?: number;
	radius?: number;
	radiusCqw?: number;
	path?: boolean;
	iconSize?: number;
	speed?: number;
	paused?: boolean;
}

export function OrbitingCircles({
	className,
	children,
	reverse,
	duration = 20,
	radius = 160,
	radiusCqw,
	path = true,
	iconSize = 40,
	speed = 1,
	paused = false,
	...props
}: OrbitingCirclesProps) {
	const calculatedDuration = duration / speed;
	const count = React.Children.count(children);

	return (
		<>
			{path && (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					version="1.1"
					className="pointer-events-none absolute inset-0 h-full w-full"
					aria-hidden="true"
				>
					<circle
						className="stroke-[var(--border-card)] stroke-1"
						strokeDasharray="4 4"
						cx="50%"
						cy="50%"
						r={radius}
						fill="none"
					/>
				</svg>
			)}
			{React.Children.map(children, (child, index) => {
				const angle = (360 / Math.max(count, 1)) * index;
				return (
					<div
						style={
							{
								"--duration": calculatedDuration,
								"--radius": radius,
								"--orbit-r":
									radiusCqw !== undefined ? `${radiusCqw}cqw` : `${radius}px`,
								"--angle": angle,
								"--icon-size": `${iconSize}px`,
							} as React.CSSProperties
						}
						className={cn(
							"absolute flex h-[var(--icon-size)] w-[var(--icon-size)] transform-gpu animate-orbit items-center justify-center rounded-full",
							{ "[animation-direction:reverse]": reverse },
							{ "[animation-play-state:paused]": paused },
							className,
						)}
						{...props}
					>
						{child}
					</div>
				);
			})}
		</>
	);
}
