"use client";

import {
	AnimatePresence,
	type MotionValue,
	motion,
	useInView,
	useMotionTemplate,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import {
	type CSSProperties,
	type PointerEvent,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";
import { PROFILE, type TrafficNode } from "@/src/data/profile";
import { DURATION, EASE_OUT } from "@/src/lib/motion";
import TechIcon from "../TechIcon";
import { Box3D } from "./Box3D";

const NODES = PROFILE.trafficMesh.nodes;
const STEPS = PROFILE.trafficMesh.steps;
const FLOOR = 66;
const NODE = 15;
const NODE_HEIGHT = 5;
const STEP_MS = 1500;
const CLIENT = { x: -6, y: 80 };

const EDGES: [string, string][] = [
	["client", "gateway"],
	["gateway", "iam"],
	["gateway", "services"],
	["services", "kafka"],
	["iam", "kafka"],
];

const positionOf = (id: string) =>
	id === "client" ? CLIENT : (NODES.find((node) => node.id === id) ?? CLIENT);

const geometry = (from: string, to: string) => {
	const a = positionOf(from);
	const b = positionOf(to);
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	return {
		left: a.x,
		top: a.y,
		length: (Math.hypot(dx, dy) / 100) * FLOOR,
		angle: (Math.atan2(dy, dx) * 180) / Math.PI,
	};
};

function Billboard({
	z,
	billboard,
	children,
}: {
	z: string;
	billboard: MotionValue<string>;
	children: React.ReactNode;
}) {
	return (
		<div
			className="pointer-events-none absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
			style={{ transform: `translateZ(${z})` }}
		>
			<motion.div style={{ transform: billboard }}>{children}</motion.div>
		</div>
	);
}

function TrafficBox({
	node,
	index,
	active,
	visited,
	billboard,
	onSelect,
}: {
	node: TrafficNode;
	index: number;
	active: boolean;
	visited: boolean;
	billboard: MotionValue<string>;
	onSelect: () => void;
}) {
	return (
		<div
			className="absolute [transform-style:preserve-3d] transition-transform duration-500 ease-out"
			style={{
				left: `${node.x}%`,
				top: `${node.y}%`,
				width: `${NODE}cqw`,
				height: `${NODE}cqw`,
				transform: `translate(-50%, -50%) translateZ(${active ? 3.5 : 0}cqw)`,
			}}
			onPointerEnter={onSelect}
			onClick={onSelect}
		>
			<span
				className={`absolute -inset-[30%] rounded-full transition-opacity duration-500 ${
					active ? "opacity-100" : "opacity-0"
				}`}
				style={{
					background:
						"radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)",
				}}
			/>
			<Box3D
				width={`${NODE}cqw`}
				depth={`${NODE}cqw`}
				height={`${NODE_HEIGHT}cqw`}
				className="mesh-bob cursor-pointer"
				style={{ "--delay": `${index * -0.9}s` } as CSSProperties}
				topClassName={`rounded-[1.2cqw] border-2 bg-[linear-gradient(145deg,#ffffff,#e7edf1)] ${
					active
						? "border-[var(--accent-primary)] shadow-[0_0_5cqw_var(--accent-glow)]"
						: visited
							? "border-[var(--border-card-hover)]"
							: "border-slate-200"
				}`}
				frontClassName={
					active
						? "bg-[linear-gradient(180deg,var(--accent-primary),#1f3d14)]"
						: "bg-[linear-gradient(180deg,#9fb0bd,#3b4a55)]"
				}
				sideClassName={active ? "bg-[#1f3d14]" : "bg-[#2c3840]"}
			>
				<div className="absolute inset-0 flex items-center justify-center text-slate-900">
					<TechIcon icon={node.icon} className="h-[6.5cqw] w-[6.5cqw]" />
				</div>
				<Billboard z="0cqw" billboard={billboard}>
					<span
						className={`block h-[13cqw] w-[1.6cqw] -translate-x-1/2 -translate-y-full rounded-full transition-opacity duration-500 ${
							active ? "opacity-100" : "opacity-0"
						}`}
						style={{
							background:
								"linear-gradient(to top, var(--accent-primary), transparent)",
							filter: "blur(0.4cqw)",
						}}
					/>
				</Billboard>
				<Billboard z="9.5cqw" billboard={billboard}>
					<span
						className={`block -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full border px-2.5 py-0.5 text-caption font-semibold shadow-lg transition-colors duration-300 ${
							active
								? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
								: "border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
						}`}
					>
						{node.label}
					</span>
				</Billboard>
			</Box3D>
		</div>
	);
}

export function TrafficMeshScene() {
	const sceneRef = useRef<HTMLDivElement>(null);
	const inView = useInView(sceneRef as RefObject<Element>, { amount: 0.3 });
	const reduceMotion = useReducedMotion();
	const [tick, setTick] = useState(0);
	const stepIndex = tick % STEPS.length;
	const [interacted, setInteracted] = useState(false);

	const pointerX = useMotionValue(0);
	const pointerY = useMotionValue(0);
	const springX = useSpring(pointerX, { stiffness: 70, damping: 16 });
	const springY = useSpring(pointerY, { stiffness: 70, damping: 16 });
	const rotateX = useTransform(springY, (v) => 55 - v * 7);
	const rotateZ = useTransform(springX, (v) => -38 + v * 10);
	const inverseX = useTransform(rotateX, (v) => -v);
	const inverseZ = useTransform(rotateZ, (v) => -v);
	const rig = useMotionTemplate`rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`;
	const billboard = useMotionTemplate`rotateZ(${inverseZ}deg) rotateX(${inverseX}deg)`;

	useEffect(() => {
		if (reduceMotion || interacted || !inView) return;
		const timer = window.setInterval(() => {
			setTick((value) => value + 1);
		}, STEP_MS);
		return () => window.clearInterval(timer);
	}, [reduceMotion, interacted, inView]);

	const selectStep = (index: number) => {
		setInteracted(true);
		setTick((value) => (Math.floor(value / STEPS.length) + 1) * STEPS.length + index);
	};

	const selectNode = (id: string) => {
		const index = STEPS.findIndex((step) => step.to === id);
		if (index >= 0) selectStep(index);
	};

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		if (reduceMotion || event.pointerType === "touch") return;
		const rect = event.currentTarget.getBoundingClientRect();
		pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
		pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
	};

	const step = STEPS[stepIndex];
	const activePath = geometry(step.from, step.to);
	const visitedIds = new Set(STEPS.slice(0, stepIndex).map((item) => item.to));

	return (
		<div className="flex flex-col gap-4">
			<div
				ref={sceneRef}
				aria-hidden="true"
				data-paused={!inView}
				onPointerMove={handlePointerMove}
				onPointerLeave={() => {
					pointerX.set(0);
					pointerY.set(0);
				}}
				className="relative aspect-[5/4] w-full select-none [container-type:inline-size]"
				style={{ perspective: "1400px" }}
			>
				<motion.div
					className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
					style={{
						width: `${FLOOR}cqw`,
						height: `${FLOOR}cqw`,
						marginLeft: `-${FLOOR / 2}cqw`,
						marginTop: `-${FLOOR / 2 - 6}cqw`,
						transform: rig,
					}}
				>
					<div
						className="absolute inset-0 rounded-[3cqw] border border-[var(--border-card-hover)]"
						style={{
							backgroundColor: "var(--bg-recessed)",
							backgroundImage:
								"radial-gradient(circle at 50% 50%, var(--accent-soft) 0%, transparent 70%), linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
							backgroundSize: "100% 100%, 6cqw 6cqw, 6cqw 6cqw",
							boxShadow:
								"0 0 0 0.4cqw var(--accent-soft), 0 6cqw 12cqw -4cqw rgba(0,0,0,0.6)",
						}}
					/>

					{EDGES.map(([from, to], idx) => {
						const g = geometry(from, to);
						const isActive =
							(step.from === from && step.to === to) ||
							(step.from === to && step.to === from);
						return (
							<div
								key={`${from}-${to}`}
								className="absolute h-[0.6cqw] origin-left"
								style={{
									left: `${g.left}%`,
									top: `${g.top}%`,
									width: `${g.length}cqw`,
									marginTop: "-0.3cqw",
									transform: `rotate(${g.angle}deg)`,
								}}
							>
								<span
									className={`absolute inset-0 rounded-full transition-[background-color,box-shadow] duration-300 ${
										isActive
											? "bg-[var(--accent-primary)] shadow-[0_0_2cqw_var(--accent-primary)]"
											: "bg-[var(--border-card-hover)]"
									}`}
								/>
								<span
									className="mesh-packet absolute left-0 h-[1cqw] w-[1cqw] rounded-full bg-[var(--accent-secondary)] opacity-70"
									style={
										{
											top: "-0.2cqw",
											"--len": `${g.length}cqw`,
											"--delay": `${idx * 0.45}s`,
										} as CSSProperties
									}
								/>
							</div>
						);
					})}

					<div
						key={`comet-${tick}`}
						className="absolute h-[0.6cqw] origin-left"
						style={{
							left: `${activePath.left}%`,
							top: `${activePath.top}%`,
							width: `${activePath.length}cqw`,
							marginTop: "-0.3cqw",
							transform: `rotate(${activePath.angle}deg)`,
						}}
					>
						<span
							className="mesh-comet absolute left-0 h-[2.4cqw] w-[5cqw] rounded-full"
							style={
								{
									top: "-0.9cqw",
									"--len": `${activePath.length - 4}cqw`,
									background:
										"linear-gradient(90deg, transparent, var(--accent-primary) 60%, #ffffff)",
									boxShadow: "0 0 3cqw var(--accent-primary)",
								} as CSSProperties
							}
						/>
					</div>

					<div
						className="absolute [transform-style:preserve-3d]"
						style={{ left: `${CLIENT.x}%`, top: `${CLIENT.y}%` }}
					>
						<span className="mesh-pulse absolute -top-[2cqw] -left-[2cqw] h-[4cqw] w-[4cqw] rounded-full border border-[var(--accent-primary)]" />
						<span className="absolute -top-[1cqw] -left-[1cqw] h-[2cqw] w-[2cqw] rounded-full bg-[var(--accent-primary)] shadow-[0_0_2cqw_var(--accent-primary)]" />
						<Billboard z="3cqw" billboard={billboard}>
							<span className="block -translate-x-[70%] -translate-y-full whitespace-nowrap rounded-full border border-dashed border-[var(--border-card-hover)] bg-[var(--bg-surface)] px-2 py-0.5 text-caption font-medium text-[var(--text-secondary)]">
								Client
							</span>
						</Billboard>
					</div>

					{NODES.map((node, idx) => (
						<TrafficBox
							key={node.id}
							node={node}
							index={idx}
							active={node.id === step.to}
							visited={visitedIds.has(node.id)}
							billboard={billboard}
							onSelect={() => selectNode(node.id)}
						/>
					))}
				</motion.div>
			</div>

			<ol className="grid grid-cols-2 gap-2" aria-label="Request lifecycle">
				{STEPS.map((item, idx) => {
					const isActive = idx === stepIndex;
					return (
						<li key={item.id}>
							<button
								type="button"
								onClick={() => selectStep(idx)}
								aria-current={isActive ? "step" : undefined}
								className={`relative w-full overflow-hidden rounded-control border px-3 py-2 text-left transition-colors ${
									isActive
										? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
										: "border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-card-hover)]"
								}`}
							>
								<span className="flex items-center gap-2">
									<span
										className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-caption font-bold tabular-nums ${
											isActive
												? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
												: "bg-[var(--bg-chip)] text-[var(--text-secondary)]"
										}`}
									>
										{idx + 1}
									</span>
									<span className="truncate text-label font-semibold text-[var(--text-primary)]">
										{item.title}
									</span>
								</span>
								{isActive && !interacted && !reduceMotion && (
									<motion.span
										key={`progress-${tick}`}
										initial={{ scaleX: 0 }}
										animate={{ scaleX: 1 }}
										transition={{ duration: STEP_MS / 1000, ease: "linear" }}
										className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--accent-primary)]"
									/>
								)}
							</button>
						</li>
					);
				})}
			</ol>

			<div className="min-h-[2.75rem]" aria-live="polite">
				<AnimatePresence mode="wait" initial={false}>
					<motion.p
						key={step.id}
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -4 }}
						transition={{ duration: DURATION.ui, ease: EASE_OUT }}
						className="text-label text-[var(--text-secondary)]"
					>
						{step.detail}
					</motion.p>
				</AnimatePresence>
			</div>
		</div>
	);
}
