"use client";

import { Code2, FileText, Pause, Play } from "lucide-react";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { OrbitingCircles } from "@/src/components/magicui/orbiting-circles";
import { useCvModal } from "@/src/context/CvModalContext";
import { type OrbitalTechNode, PROFILE } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";
import TechIcon from "./TechIcon";

const SPOKE_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

function OrbitalNodeTile({
	node,
	active,
	onSelect,
}: {
	node: OrbitalTechNode;
	active: boolean;
	onSelect: (target: OrbitalTechNode) => void;
}) {
	return (
		<button
			type="button"
			aria-label={`Select ${node.name}`}
			onMouseEnter={() => onSelect(node)}
			onFocus={() => onSelect(node)}
			onClick={() => onSelect(node)}
			className="group flex flex-col items-center gap-1.5 focus:outline-none"
		>
			<span
				className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-white text-slate-900 transition-all duration-200 ${
					active
						? "scale-105 ring-[3px] ring-[var(--accent-primary)] shadow-[0_0_24px_var(--accent-glow)]"
						: "border border-slate-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.38)] group-hover:scale-105 group-hover:ring-2 group-hover:ring-[var(--accent-primary)]"
				}`}
			>
				<TechIcon icon={node.icon} className="h-6 w-6" />
			</span>

			<span
				className={`whitespace-nowrap rounded-lg border px-2.5 py-0.5 font-mono text-[11px] font-medium backdrop-blur-md transition-colors ${
					active
						? "border-[var(--border-card-hover)] bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm"
						: "border-[var(--border-card)] bg-[var(--bg-surface)]/90 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
				}`}
			>
				{node.name}
			</span>
		</button>
	);
}

function OrbitalTechBlock() {
	const nodes = PROFILE.orbitalNodes;
	const innerRing = nodes.filter((node) => node.ring === 1);
	const outerRing = nodes.filter((node) => node.ring === 2);

	const [paused, setPaused] = useState(false);
	const [selectedNode, setSelectedNode] = useState<OrbitalTechNode>(nodes[0]);

	return (
		<div className="relative flex h-full flex-col items-center justify-between">
			<div className="flex w-full justify-end">
				<button
					type="button"
					onClick={() => setPaused((prev) => !prev)}
					aria-pressed={paused}
					aria-label={paused ? "Resume tech orbit" : "Pause tech orbit"}
					className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)]/90 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)] shadow-sm backdrop-blur-md transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]"
				>
					{paused ? (
						<>
							<Play className="h-3 w-3 text-[var(--accent-primary)]" />
							<span>PAUSED</span>
						</>
					) : (
						<>
							<Pause className="h-3 w-3 text-[var(--accent-primary)]" />
							<span>ORBIT</span>
						</>
					)}
				</button>
			</div>

			<div className="relative flex h-[350px] w-full items-center justify-center overflow-hidden sm:h-[430px] lg:h-[445px]">
				<div
					aria-hidden="true"
					style={{
						background:
							"radial-gradient(circle, var(--accent-soft-strong) 0%, transparent 62%)",
					}}
					className="pointer-events-none absolute h-72 w-72 rounded-full blur-2xl"
				/>

				<div className="relative flex h-[440px] w-[440px] shrink-0 items-center justify-center scale-[0.74] sm:scale-[0.92] xl:scale-100">
					<svg
						viewBox="0 0 440 440"
						className="pointer-events-none absolute inset-0 h-full w-full"
						aria-hidden="true"
					>
						{SPOKE_ANGLES.map((deg) => {
							const rad = (deg * Math.PI) / 180;
							const x1 = 220 + Math.cos(rad) * 42;
							const y1 = 220 + Math.sin(rad) * 42;
							const x2 = 220 + Math.cos(rad) * 204;
							const y2 = 220 + Math.sin(rad) * 204;
							return (
								<line
									key={deg}
									x1={x1}
									y1={y1}
									x2={x2}
									y2={y2}
									stroke="var(--border-card)"
									strokeOpacity="0.45"
									strokeWidth="1"
								/>
							);
						})}
						<circle
							cx="220"
							cy="220"
							r="56"
							fill="none"
							stroke="var(--border-card)"
							strokeOpacity="0.55"
							strokeWidth="1"
						/>
						<circle
							cx="220"
							cy="220"
							r="98"
							fill="none"
							stroke="var(--border-card)"
							strokeOpacity="0.8"
							strokeWidth="1.1"
						/>
						<circle
							cx="220"
							cy="220"
							r="136"
							fill="none"
							stroke="var(--border-card)"
							strokeOpacity="0.4"
							strokeWidth="1"
						/>
						<circle
							cx="220"
							cy="220"
							r="172"
							fill="none"
							stroke="var(--border-card)"
							strokeOpacity="0.8"
							strokeWidth="1.1"
						/>
						<circle
							cx="220"
							cy="220"
							r="202"
							fill="none"
							stroke="var(--border-card)"
							strokeOpacity="0.35"
							strokeWidth="1"
						/>
					</svg>

					<div className="relative z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-card-hover)] bg-[var(--bg-surface)] shadow-[0_0_32px_var(--accent-glow)]">
						<Code2 className="h-7 w-7 text-[var(--accent-primary)]" />
					</div>

					<OrbitingCircles
						path={false}
						iconSize={80}
						radius={98}
						duration={28}
						paused={paused}
					>
						{innerRing.map((node) => (
							<OrbitalNodeTile
								key={node.name}
								node={node}
								active={selectedNode.name === node.name}
								onSelect={setSelectedNode}
							/>
						))}
					</OrbitingCircles>

					<OrbitingCircles
						path={false}
						iconSize={84}
						radius={172}
						duration={42}
						reverse
						paused={paused}
					>
						{outerRing.map((node) => (
							<OrbitalNodeTile
								key={node.name}
								node={node}
								active={selectedNode.name === node.name}
								onSelect={setSelectedNode}
							/>
						))}
					</OrbitingCircles>
				</div>
			</div>

			<div
				aria-live="polite"
				className="mt-2 flex w-full max-w-xl items-center justify-between gap-3 rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)]/90 px-5 py-2.5 shadow-md backdrop-blur-md"
			>
				<div className="flex min-w-0 items-center gap-2.5">
					<span
						className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]"
						aria-hidden="true"
					/>
					<span className="shrink-0 font-mono text-xs font-semibold text-[var(--accent-primary)]">
						{selectedNode.name}
					</span>
					<span className="text-[var(--text-muted)]" aria-hidden="true">
						·
					</span>
					<span className="truncate font-mono text-xs text-[var(--text-secondary)]">
						{selectedNode.architectureRole}
					</span>
				</div>
				<span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
					{`${nodes.length} TOOLS`}
				</span>
			</div>
		</div>
	);
}

export default function AboutSection() {
	const { openCvModal } = useCvModal();

	return (
		<section
			id="about"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<MotionReveal>
					<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
						<div className="flex flex-col justify-between lg:col-span-6">
							<div>
								<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
									{PROFILE.about.sectionTag}
								</p>
								<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
									{PROFILE.about.heading}
								</h2>

								<div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
									{PROFILE.about.paragraphs.map((paragraph) => (
										<p key={paragraph.slice(0, 32)}>{paragraph}</p>
									))}
								</div>

								<div className="mt-6 flex flex-wrap gap-2.5">
									{PROFILE.about.rolePills.map((role) => (
										<span
											key={role}
											className="rounded-full border border-[var(--border-card)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-primary)]"
										>
											{role}
										</span>
									))}
								</div>
							</div>

							<div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
								<button
									type="button"
									onClick={openCvModal}
									className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] transition-opacity hover:opacity-90"
								>
									<FileText className="h-4 w-4" />
									<span>View &amp; Download CV</span>
								</button>
								<a
									href={PROFILE.github}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
								>
									GitHub
								</a>
								<a
									href={PROFILE.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
								>
									LinkedIn
								</a>
								<a
									href={PROFILE.telegram}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
								>
									Telegram
								</a>
							</div>
						</div>

						<div className="lg:col-span-6">
							<OrbitalTechBlock />
						</div>
					</div>

					<div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{PROFILE.about.pillars.map((pillar, index) => (
							<MagicCard key={pillar.id} className="p-5">
								<div className="flex items-center justify-between">
									<span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
										0{index + 1}
									</span>
									<span className="font-mono text-xs text-[var(--text-muted)]">
										{pillar.metric}
									</span>
								</div>
								<h3 className="mt-3 text-base font-bold tracking-tight text-[var(--text-primary)]">
									{pillar.title}
								</h3>
								<p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
									{pillar.subtitle}
								</p>
							</MagicCard>
						))}
					</div>
				</MotionReveal>
			</div>
		</section>
	);
}
