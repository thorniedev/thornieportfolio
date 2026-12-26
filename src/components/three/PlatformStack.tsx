"use client";

import {
	AnimatePresence,
	MotionConfig,
	motion,
	useInView,
	useReducedMotion,
} from "framer-motion";
import { type RefObject, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/src/data/profile";
import { DURATION, EASE_OUT, panelSwap } from "@/src/lib/motion";
import TechIcon from "../TechIcon";
import { Box3D } from "./Box3D";

const LAYERS = PROFILE.platformLayers;
const SLAB = 54;
const SLAB_HEIGHT = 2.4;
const TILE = 10;
const TILE_POSITIONS = [
	{ x: 30, y: 30 },
	{ x: 70, y: 30 },
	{ x: 30, y: 70 },
	{ x: 70, y: 70 },
];
const CYCLE_MS = 3600;

export function PlatformStack() {
	const sceneRef = useRef<HTMLDivElement>(null);
	const inView = useInView(sceneRef as RefObject<Element>, { amount: 0.3 });
	const reduceMotion = useReducedMotion();
	const [activeId, setActiveId] = useState(LAYERS[0].id);
	const [interacted, setInteracted] = useState(false);
	const [exploded, setExploded] = useState(false);

	useEffect(() => {
		if (!inView) return;
		const timer = window.setTimeout(() => setExploded(true), 120);
		return () => window.clearTimeout(timer);
	}, [inView]);

	useEffect(() => {
		if (reduceMotion || interacted || !inView) return;
		const timer = window.setInterval(() => {
			setActiveId((current) => {
				const idx = LAYERS.findIndex((layer) => layer.id === current);
				return LAYERS[(idx + 1) % LAYERS.length].id;
			});
		}, CYCLE_MS);
		return () => window.clearInterval(timer);
	}, [reduceMotion, interacted, inView]);

	const select = (id: string) => {
		setInteracted(true);
		setActiveId(id);
	};

	const active = LAYERS.find((layer) => layer.id === activeId) ?? LAYERS[0];
	const stackOrder = [...LAYERS].reverse();

	return (
		<MotionConfig reducedMotion="user">
			<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
				<div className="order-2 lg:order-1">
					<p className="text-label font-semibold text-[var(--text-primary)]">
						How I build and ship a service
					</p>
					<ul role="tablist" aria-label="Platform layers" className="mt-4 space-y-3">
						{LAYERS.map((layer, idx) => {
							const isActive = layer.id === active.id;
							return (
								<li key={layer.id}>
									<button
										type="button"
										role="tab"
										aria-selected={isActive}
										aria-controls="platform-layer-panel"
										onClick={() => select(layer.id)}
										onPointerEnter={() => select(layer.id)}
										className={`card-tab-3d relative w-full rounded-card border p-4 text-left transition-colors duration-200 ${
											isActive
												? "border-[var(--accent-primary)]"
												: "border-[var(--border-card)] bg-[var(--bg-surface)] hover:border-[var(--border-card-hover)]"
										}`}
									>
										{isActive && (
											<motion.span
												layoutId="platform-layer-indicator"
												transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
												className="absolute inset-0 rounded-[inherit] bg-[var(--accent-soft)]"
											/>
										)}
										<span className="relative flex items-center justify-between gap-3">
											<span className="flex items-center gap-3">
												<span className="text-caption font-semibold tabular-nums text-[var(--accent-primary)]">
													0{idx + 1}
												</span>
												<span className="text-body font-semibold text-[var(--text-primary)]">
													{layer.name}
												</span>
											</span>
											<span className="flex items-center gap-1.5">
												{layer.tools.map((tool) => (
													<TechIcon key={tool.name} icon={tool.icon} className="h-4 w-4" />
												))}
											</span>
										</span>
									</button>
								</li>
							);
						})}
					</ul>
					<div
						id="platform-layer-panel"
						role="tabpanel"
						className="mt-4 min-h-[4.5rem]"
					>
						<AnimatePresence mode="wait" initial={false}>
							<motion.div key={active.id} {...panelSwap}>
								<p className="text-body text-[var(--text-secondary)]">
									{active.summary}
								</p>
								<p className="mt-2 text-label font-medium text-[var(--text-primary)]">
									{active.tools.map((tool) => tool.name).join(" · ")}
								</p>
							</motion.div>
						</AnimatePresence>
					</div>
				</div>

				<div
					ref={sceneRef}
					aria-hidden="true"
					data-paused={!inView}
					className="relative order-1 mx-auto aspect-square w-full max-w-[460px] select-none [container-type:inline-size] lg:order-2"
					style={{ perspective: "1500px" }}
				>
					<div
						className="pointer-events-none absolute inset-[15%] rounded-full blur-3xl"
						style={{
							background:
								"radial-gradient(circle, var(--accent-soft-strong) 0%, transparent 65%)",
						}}
					/>
					<div
						className="absolute top-[62%] left-1/2 [transform-style:preserve-3d]"
						style={{
							width: `${SLAB}cqw`,
							height: `${SLAB}cqw`,
							marginLeft: `-${SLAB / 2}cqw`,
							marginTop: `-${SLAB / 2}cqw`,
							transform: "rotateX(58deg) rotateZ(-45deg)",
						}}
					>
						{stackOrder.map((layer, stackIdx) => {
							const isActive = layer.id === active.id;
							const gap = exploded ? 15 : 4;
							const lift = stackIdx * gap + (isActive ? 4 : 0);
							return (
								<div
									key={layer.id}
									className="absolute inset-0 [transform-style:preserve-3d] transition-transform duration-700"
									style={{
										transform: `translateZ(${lift}cqw)`,
										transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
									}}
									onPointerEnter={() => select(layer.id)}
									onClick={() => select(layer.id)}
								>
									<Box3D
										width={`${SLAB}cqw`}
										depth={`${SLAB}cqw`}
										height={`${SLAB_HEIGHT}cqw`}
										dim={!isActive}
										topClassName={`rounded-[1.6cqw] border ${
											isActive
												? "border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-[0_0_5cqw_var(--accent-glow)]"
												: "border-[var(--border-card-hover)] bg-[var(--bg-surface)]"
										}`}
										frontClassName={
											isActive
												? "bg-[linear-gradient(180deg,var(--accent-primary),var(--bg-recessed))]"
												: "bg-[linear-gradient(180deg,var(--bg-chip),var(--bg-recessed))]"
										}
										sideClassName="bg-[var(--bg-recessed)]"
									>
										{layer.tools.map((tool, toolIdx) => {
											const pos = TILE_POSITIONS[toolIdx];
											return (
												<div
													key={tool.name}
													className="absolute [transform-style:preserve-3d] transition-transform duration-500"
													style={{
														left: `${pos.x}%`,
														top: `${pos.y}%`,
														width: `${TILE}cqw`,
														height: `${TILE}cqw`,
														transform: `translate(-50%, -50%) translateZ(${isActive ? 1.6 : 0}cqw)`,
														transitionDelay: `${toolIdx * 40}ms`,
													}}
												>
													<Box3D
														width={`${TILE}cqw`}
														depth={`${TILE}cqw`}
														height="2.4cqw"
														dim={!isActive}
														topClassName="rounded-[1cqw] bg-white"
														frontClassName="bg-slate-300"
														sideClassName="bg-slate-400"
													>
														<div className="absolute inset-0 flex items-center justify-center text-slate-900">
															<TechIcon icon={tool.icon} className="h-[5.5cqw] w-[5.5cqw]" />
														</div>
													</Box3D>
												</div>
											);
										})}
									</Box3D>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</MotionConfig>
	);
}
