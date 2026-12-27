"use client";

import {
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import { type CSSProperties, type PointerEvent, useState } from "react";
import TechIcon from "@/src/components/TechIcon";
import type { TechIconKey } from "@/src/data/profile";
import { cn } from "@/src/lib/utils";

interface TriCubeLogo3DProps {
	className?: string;
	mode?: "ambient" | "boot";
	interactive?: boolean;
	rings?: boolean;
	showLabels?: boolean;
}

type CubeId = "top" | "bottom-left" | "bottom-right";

interface CubeConfig {
	id: CubeId;
	label: string;
	frontIcon: TechIconKey;
	leftIcon: TechIconKey;
	leftGlow: string;
	topIcon: TechIconKey;
	topGlow: string;
	dotColor: string;
	accent: string;
	glow: string;
	left: string;
	top: string;
	bobDelay: string;
	bootDelay: string;
	fx: string;
	fy: string;
	pillClass: string;
}

const CUBES: readonly CubeConfig[] = [
	{
		id: "top",
		label: "Spring",
		frontIcon: "springboot",
		leftIcon: "springcloud",
		leftGlow: "rgba(95, 184, 50, 0.55)",
		topIcon: "spring",
		topGlow: "rgba(109, 179, 63, 0.55)",
		dotColor: "#6DB33F",
		accent: "#6DB33F",
		glow: "rgba(109, 179, 63, 0.48)",
		left: "50%",
		top: "27.5%",
		bobDelay: "0s",
		bootDelay: "0.05s",
		fx: "0cqw",
		fy: "-24cqw",
		pillClass: "left-1/2 top-[-1%] -translate-x-1/2",
	},
	{
		id: "bottom-left",
		label: "Reactive Kafka",
		frontIcon: "kafka",
		leftIcon: "debezium",
		leftGlow: "rgba(83, 198, 232, 0.55)",
		topIcon: "mongodb",
		topGlow: "rgba(71, 162, 72, 0.55)",
		dotColor: "#38BDF8",
		accent: "#38BDF8",
		glow: "rgba(56, 189, 248, 0.45)",
		left: "25.5%",
		top: "67.5%",
		bobDelay: "-1.2s",
		bootDelay: "0.15s",
		fx: "-22cqw",
		fy: "15cqw",
		pillClass: "bottom-[2%] left-[2%]",
	},
	{
		id: "bottom-right",
		label: "Python",
		frontIcon: "python",
		leftIcon: "fastapi",
		leftGlow: "rgba(0, 150, 136, 0.55)",
		topIcon: "grpc",
		topGlow: "rgba(45, 212, 191, 0.55)",
		dotColor: "#FACC15",
		accent: "#FACC15",
		glow: "rgba(250, 204, 21, 0.42)",
		left: "74.5%",
		top: "67.5%",
		bobDelay: "-2.4s",
		bootDelay: "0.25s",
		fx: "22cqw",
		fy: "15cqw",
		pillClass: "bottom-[2%] right-[2%]",
	},
];

const OUTER_HEX =
	"M 100 16 L 171 57 L 171 143 L 100 184 L 29 143 L 29 57 Z";

const INNER_HEX =
	"M 100 25 L 163 61.5 L 163 138.5 L 100 175 L 37 138.5 L 37 61.5 Z";

const HEX_VERTICES = [
	[100, 16],
	[171, 57],
	[171, 143],
	[100, 184],
	[29, 143],
	[29, 57],
] as const;

const Y_CONDUITS = [
	{ id: "top", d: "M 100 106 L 100 62", stroke: "#6DB33F", rev: false },
	{ id: "bottom-left", d: "M 100 106 L 58 131", stroke: "#38BDF8", rev: true },
	{ id: "bottom-right", d: "M 100 106 L 142 131", stroke: "#FACC15", rev: false },
] as const;

const SPARKS = [
	{ left: "14%", top: "18%", size: "5px", color: "#6DB33F", delay: "0s" },
	{ left: "86%", top: "20%", size: "4px", color: "#34D399", delay: "-1.1s" },
	{ left: "6%", top: "52%", size: "4px", color: "#38BDF8", delay: "-2.2s" },
	{ left: "94%", top: "56%", size: "5px", color: "#FACC15", delay: "-0.7s" },
	{ left: "24%", top: "88%", size: "4px", color: "#38BDF8", delay: "-1.8s" },
	{ left: "78%", top: "86%", size: "4px", color: "#6DB33F", delay: "-3s" },
] as const;

function PythonDualGlyph({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 110 110" className={className} aria-hidden="true">
			<path
				d="M54.3 7.5c-24.6 0-23.1 10.7-23.1 10.7v11h23.6v3.3H21.9S6 30.7 6 55.6s13.9 24 13.9 24h8.3V68s-.4-13.9 13.7-13.9h23.6s13.3.2 13.3-12.8V20.5s2-13-24.5-13zm-13.1 7.6a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z"
				fill="#387EB8"
			/>
			<path
				d="M55.7 102.5c24.6 0 23.1-10.7 23.1-10.7v-11H55.2v-3.3h32.9s15.9 1.8 15.9-23.1-13.9-24-13.9-24h-8.3V42s.4 13.9-13.7 13.9H44.5s-13.3-.2-13.3 12.8v20.8s-2 13 24.5 13zm13.1-7.6a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z"
				fill="#FFE052"
			/>
		</svg>
	);
}

function SolidServiceCube({
	cube,
	hovered,
	compact,
}: {
	cube: CubeConfig;
	hovered: boolean;
	compact: boolean;
}) {
	return (
		<div
			className="relative h-full w-full [transform-style:preserve-3d] transition-transform duration-300"
			style={{
				transform: `rotateX(-24deg) rotateY(28deg) ${hovered ? "scale(1.1) translateZ(2.5cqw)" : "scale(1)"}`,
			}}
		>
			<span
				className="kup-face kup-top overflow-hidden"
				style={{ transform: "rotateX(90deg) translateZ(9.25cqw)" }}
			>
				<span
					className="absolute inset-0"
					style={{
						background: `radial-gradient(circle at 50% 50%, ${cube.topGlow} 0%, transparent 70%)`,
						opacity: 0.34,
					}}
				/>
				<span
					className="relative flex h-[56%] w-[56%] items-center justify-center"
					style={{
						filter: `drop-shadow(0 0 ${compact ? "3px" : "8px"} ${cube.topGlow})`,
					}}
				>
					<TechIcon icon={cube.topIcon} className="h-full w-full" />
				</span>
			</span>

			<span
				className="kup-face kup-left overflow-hidden"
				style={{ transform: "rotateY(-90deg) translateZ(9.25cqw)" }}
			>
				<span
					className="absolute inset-0"
					style={{
						background: `radial-gradient(circle at 50% 50%, ${cube.leftGlow} 0%, transparent 70%)`,
						opacity: 0.32,
					}}
				/>
				<span
					className="relative flex h-[56%] w-[56%] items-center justify-center"
					style={{
						filter: `drop-shadow(0 0 ${compact ? "3px" : "8px"} ${cube.leftGlow})`,
					}}
				>
					<TechIcon icon={cube.leftIcon} className="h-full w-full" />
				</span>
			</span>

			<span
				className="kup-face kup-back"
				style={{ transform: "rotateY(90deg) translateZ(9.25cqw)" }}
			/>
			<span
				className="kup-face kup-back"
				style={{ transform: "rotateY(180deg) translateZ(9.25cqw)" }}
			/>
			<span
				className="kup-face kup-back"
				style={{ transform: "rotateX(-90deg) translateZ(9.25cqw)" }}
			/>

			<span
				className="kup-face kup-front overflow-hidden"
				style={{ transform: "translateZ(9.25cqw)" }}
			>
				<span
					className="absolute inset-0"
					style={{
						background: `radial-gradient(circle at 50% 50%, ${cube.glow} 0%, transparent 68%)`,
						opacity: 0.28,
					}}
				/>
			</span>

			<div
				className="pointer-events-none absolute inset-0 flex items-center justify-center"
				style={{
					transform: "translateZ(9.85cqw)",
					backfaceVisibility: "hidden",
					WebkitBackfaceVisibility: "hidden",
				}}
			>
				{cube.id === "bottom-left" && (
					<svg
						viewBox="0 0 100 100"
						className="tricube-reactive-ring absolute h-[84%] w-[84%]"
						fill="none"
						aria-hidden="true"
					>
						<circle
							cx="50"
							cy="50"
							r="44"
							stroke="#38BDF8"
							strokeWidth="3.2"
							strokeDasharray="24 14"
							strokeLinecap="round"
						/>
						<circle cx="50" cy="6" r="5" fill="#34D399" />
						<circle cx="50" cy="94" r="4.5" fill="#38BDF8" />
					</svg>
				)}
				<div
					className={cn(
						"flex items-center justify-center",
						cube.id === "bottom-left" ? "h-[52%] w-[52%]" : "h-[60%] w-[60%]",
					)}
					style={{
						filter: `drop-shadow(0 0 ${compact ? "4px" : "9px"} ${cube.glow})`,
					}}
				>
					{cube.id === "top" && (
						<TechIcon icon="springboot" className="h-full w-full" />
					)}
					{cube.id === "bottom-left" && (
						<TechIcon icon="kafka" className="h-full w-full" />
					)}
					{cube.id === "bottom-right" && (
						<PythonDualGlyph className="h-full w-full" />
					)}
				</div>
			</div>
		</div>
	);
}

export function TriCubeLogo3D({
	className,
	mode = "ambient",
	interactive = false,
	rings = false,
	showLabels = false,
}: TriCubeLogo3DProps) {
	const reduceMotion = useReducedMotion();
	const [hoveredCube, setHoveredCube] = useState<CubeId | null>(null);
	const pointerX = useMotionValue(0);
	const pointerY = useMotionValue(0);
	const springX = useSpring(pointerX, { stiffness: 120, damping: 18 });
	const springY = useSpring(pointerY, { stiffness: 120, damping: 18 });
	const rotateX = useTransform(springY, [-1, 1], [10, -10]);
	const rotateY = useTransform(springX, [-1, 1], [-12, 12]);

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
		setHoveredCube(null);
	};

	const rigClass = mode === "boot" ? "tricube-boot-rig" : "tricube-rig";
	const nodeClass =
		mode === "boot" ? "tricube-node-boot" : "tricube-node-bob";
	const compact = !rings && !showLabels;

	const rig = (
		<div className={cn("relative h-full w-full", rigClass)}>
			<svg
				viewBox="0 0 200 200"
				fill="none"
				className="pointer-events-none absolute inset-0 h-full w-full"
				style={{ transform: "translateZ(-10cqw)" }}
			>
				<path
					d={OUTER_HEX}
					stroke="var(--accent-primary)"
					strokeOpacity="0.22"
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
			</svg>

			<svg
				viewBox="0 0 200 200"
				fill="none"
				className="pointer-events-none absolute inset-0 h-full w-full"
				style={{
					transform: "translateZ(-3.5cqw)",
					filter: "drop-shadow(0 0 7px var(--accent-glow))",
				}}
			>
				<path
					d={OUTER_HEX}
					stroke="var(--accent-primary)"
					strokeOpacity="0.78"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={mode === "boot" ? "tricube-hex-draw" : undefined}
				/>
				<path
					d={INNER_HEX}
					stroke="var(--accent-primary)"
					strokeOpacity="0.38"
					strokeWidth="1.2"
					strokeDasharray="6 6"
					strokeLinejoin="round"
				/>
				{mode === "ambient" && (
					<path
						d={OUTER_HEX}
						stroke="var(--accent-secondary)"
						strokeWidth="3"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="tricube-hex-pulse"
					/>
				)}
				{HEX_VERTICES.map(([cx, cy]) => (
					<g key={`${cx}-${cy}`}>
						<circle
							cx={cx}
							cy={cy}
							r="4.8"
							fill="var(--bg-surface)"
							stroke="var(--accent-primary)"
							strokeWidth="1.6"
						/>
						<circle cx={cx} cy={cy} r="2" fill="var(--accent-secondary)" />
					</g>
				))}
			</svg>

			{mode === "ambient" && (
				<svg
					viewBox="0 0 200 200"
					fill="none"
					className="pointer-events-none absolute inset-0 h-full w-full"
					style={{ transform: "translateZ(-1.5cqw)" }}
				>
					{Y_CONDUITS.map((conduit) => {
						const active = hoveredCube === conduit.id;
						return (
							<g key={conduit.id}>
								<path
									d={conduit.d}
									stroke={conduit.stroke}
									strokeOpacity={active ? 0.95 : 0.45}
									strokeWidth={active ? 3.8 : 2.6}
									strokeLinecap="round"
								/>
								<path
									d={conduit.d}
									stroke={conduit.stroke}
									strokeWidth={active ? 4.4 : 3.2}
									strokeLinecap="round"
									className={
										conduit.rev ? "tricube-y-stream-rev" : "tricube-y-stream"
									}
									style={{ filter: `drop-shadow(0 0 5px ${conduit.stroke})` }}
								/>
							</g>
						);
					})}

					<circle
						cx="100"
						cy="106"
						r="12.5"
						fill="var(--bg-surface)"
						stroke="var(--accent-primary)"
						strokeOpacity="0.45"
						strokeWidth="1.4"
					/>
					<circle
						cx="100"
						cy="106"
						r="8.5"
						fill="var(--bg-elevated)"
						stroke="var(--accent-primary)"
						strokeWidth="2"
						className="tricube-nexus-pulse"
					/>
					<circle
						cx="100"
						cy="106"
						r="4"
						fill="var(--accent-secondary)"
						style={{ filter: "drop-shadow(0 0 8px var(--accent-glow))" }}
					/>
				</svg>
			)}

			{CUBES.map((cube) => {
				const isHovered = hoveredCube === cube.id;
				return (
					<div
						key={cube.id}
						data-hovered={isHovered ? "true" : undefined}
						onPointerEnter={
							interactive ? () => setHoveredCube(cube.id) : undefined
						}
						onPointerLeave={interactive ? () => setHoveredCube(null) : undefined}
						className={cn(
							"absolute",
							nodeClass,
							interactive && "cursor-pointer",
						)}
						style={
							{
								left: cube.left,
								top: cube.top,
								width: "18.5cqw",
								height: "18.5cqw",
								"--bob-delay": cube.bobDelay,
								"--boot-delay": cube.bootDelay,
								"--fx": cube.fx,
								"--fy": cube.fy,
								"--cube-accent": cube.accent,
								"--cube-glow": cube.glow,
							} as CSSProperties
						}
					>
						<SolidServiceCube
							cube={cube}
							hovered={isHovered}
							compact={compact}
						/>
					</div>
				);
			})}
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
			style={{ perspective: "980px" }}
		>
			{rings && (
				<>
					<div
						className="pointer-events-none absolute inset-[-10%] rounded-full blur-3xl"
						style={{
							background:
								"radial-gradient(circle, var(--accent-glow) 0%, rgba(56, 189, 248, 0.14) 42%, transparent 70%)",
						}}
					/>
					<div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
						<span className="emblem-ring" />
						<span className="emblem-ring emblem-ring-alt" />
						<span className="emblem-ring emblem-ring-tilt" />
					</div>
					<div className="pointer-events-none absolute inset-0">
						{SPARKS.map((spark) => (
							<span
								key={`${spark.left}-${spark.top}`}
								className="tricube-spark"
								style={
									{
										left: spark.left,
										top: spark.top,
										width: spark.size,
										height: spark.size,
										"--spark-color": spark.color,
										"--spark-delay": spark.delay,
									} as CSSProperties
								}
							/>
						))}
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

			{showLabels &&
				CUBES.map((cube) => {
					const active = hoveredCube === cube.id;
					return (
						<span
							key={`label-${cube.id}`}
							onPointerEnter={
								interactive ? () => setHoveredCube(cube.id) : undefined
							}
							onPointerLeave={
								interactive ? () => setHoveredCube(null) : undefined
							}
							className={cn(
								"absolute z-20 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-semibold backdrop-blur-md transition-all duration-200",
								cube.pillClass,
								active
									? "scale-105 bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-lg"
									: "bg-[var(--bg-surface)]/92 text-[var(--text-secondary)]",
							)}
							style={{
								borderColor: active ? cube.accent : "var(--border-card)",
								boxShadow: active ? `0 0 18px ${cube.glow}` : undefined,
							}}
						>
							<span
								className="h-2 w-2 rounded-full"
								style={{
									backgroundColor: cube.dotColor,
									boxShadow: `0 0 8px ${cube.dotColor}`,
								}}
							/>
							{cube.label}
						</span>
					);
				})}
		</div>
	);
}
