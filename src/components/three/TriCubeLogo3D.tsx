"use client";

import {
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import type { CSSProperties, PointerEvent } from "react";
import { cn } from "@/src/lib/utils";

interface TriCubeLogo3DProps {
	className?: string;
	mode?: "ambient" | "boot";
	interactive?: boolean;
	rings?: boolean;
}

const CUBES = [
	{
		id: "top",
		left: "50%",
		top: "32%",
		bobDelay: "0s",
		bootDelay: "0.05s",
		fx: "0cqw",
		fy: "-26cqw",
	},
	{
		id: "bottom-left",
		left: "30.5%",
		top: "65.75%",
		bobDelay: "-1.2s",
		bootDelay: "0.15s",
		fx: "-24cqw",
		fy: "16cqw",
	},
	{
		id: "bottom-right",
		left: "69.5%",
		top: "65.75%",
		bobDelay: "-2.4s",
		bootDelay: "0.25s",
		fx: "24cqw",
		fy: "16cqw",
	},
] as const;

const HEX_PATH =
	"M 100 46 L 162.4 82 L 162.4 136 L 100 172 L 37.6 136 L 37.6 82 Z";

const CUBE_FACES = [
	{ key: "top", cls: "tricube-face tricube-face-top", tx: "rotateX(90deg) translateZ(11cqw)" },
	{ key: "left", cls: "tricube-face tricube-face-left", tx: "rotateY(-90deg) translateZ(11cqw)" },
	{ key: "front", cls: "tricube-face tricube-face-front", tx: "translateZ(11cqw)" },
	{ key: "right", cls: "tricube-face tricube-face-back", tx: "rotateY(90deg) translateZ(11cqw)" },
	{ key: "back", cls: "tricube-face tricube-face-back", tx: "rotateY(180deg) translateZ(11cqw)" },
	{ key: "bottom", cls: "tricube-face tricube-face-back", tx: "rotateX(-90deg) translateZ(11cqw)" },
] as const;

export function TriCubeLogo3D({
	className,
	mode = "ambient",
	interactive = false,
	rings = false,
}: TriCubeLogo3DProps) {
	const reduceMotion = useReducedMotion();
	const pointerX = useMotionValue(0);
	const pointerY = useMotionValue(0);
	const springX = useSpring(pointerX, { stiffness: 120, damping: 18 });
	const springY = useSpring(pointerY, { stiffness: 120, damping: 18 });
	const rotateX = useTransform(springY, [-1, 1], [14, -14]);
	const rotateY = useTransform(springX, [-1, 1], [-18, 18]);

	const handleMove = (event: PointerEvent<HTMLDivElement>) => {
		if (!interactive || reduceMotion || event.pointerType === "touch") return;
		const rect = event.currentTarget.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
		pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
	};

	const resetPointer = () => {
		pointerX.set(0);
		pointerY.set(0);
	};

	const rigClass = mode === "boot" ? "tricube-boot-rig" : "tricube-rig";
	const nodeClass =
		mode === "boot" ? "tricube-node-boot" : "tricube-node-bob";

	const rig = (
		<div className={cn("relative h-full w-full", rigClass)}>
			<svg
				viewBox="0 0 200 200"
				fill="none"
				className="pointer-events-none absolute inset-0 h-full w-full"
				style={{ transform: "translateZ(-9cqw)" }}
			>
				<path
					d={HEX_PATH}
					stroke="var(--accent-primary)"
					strokeOpacity="0.28"
					strokeWidth="3.5"
					strokeLinejoin="round"
				/>
			</svg>

			<svg
				viewBox="0 0 200 200"
				fill="none"
				className="pointer-events-none absolute inset-0 h-full w-full"
				style={{
					transform: "translateZ(-2cqw)",
					filter: "drop-shadow(0 0 8px var(--accent-glow))",
				}}
			>
				<path
					d={HEX_PATH}
					stroke="var(--accent-primary)"
					strokeWidth="7.5"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={mode === "boot" ? "tricube-hex-draw" : undefined}
				/>
				{mode === "ambient" && (
					<path
						d={HEX_PATH}
						stroke="var(--accent-secondary)"
						strokeWidth="8"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="tricube-hex-pulse"
					/>
				)}
			</svg>

			{CUBES.map((cube) => (
				<div
					key={cube.id}
					className={cn("absolute", nodeClass)}
					style={
						{
							left: cube.left,
							top: cube.top,
							width: "22cqw",
							height: "22cqw",
							"--bob-delay": cube.bobDelay,
							"--boot-delay": cube.bootDelay,
							"--fx": cube.fx,
							"--fy": cube.fy,
						} as CSSProperties
					}
				>
					<div
						className="relative h-full w-full [transform-style:preserve-3d]"
						style={{ transform: "rotateX(-35.264deg) rotateY(45deg)" }}
					>
						{CUBE_FACES.map((face) => (
							<span
								key={face.key}
								className={face.cls}
								style={{ transform: face.tx }}
							/>
						))}
					</div>
				</div>
			))}
		</div>
	);

	return (
		<div
			aria-hidden="true"
			onPointerMove={interactive ? handleMove : undefined}
			onPointerLeave={interactive ? resetPointer : undefined}
			className={cn(
				"relative aspect-square select-none [container-type:inline-size]",
				className,
			)}
			style={{ perspective: "900px" }}
		>
			{rings && (
				<>
					<div
						className="pointer-events-none absolute inset-[-10%] rounded-full blur-3xl"
						style={{
							background:
								"radial-gradient(circle, var(--accent-glow) 0%, transparent 64%)",
						}}
					/>
					<div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
						<span className="emblem-ring" />
						<span className="emblem-ring emblem-ring-alt" />
					</div>
				</>
			)}

			{interactive ? (
				<motion.div
					style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
					className="relative h-full w-full will-change-transform"
				>
					{rig}
				</motion.div>
			) : (
				rig
			)}
		</div>
	);
}
