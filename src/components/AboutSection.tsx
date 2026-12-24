"use client";

import { FileText, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { OrbitingCircles } from "@/src/components/magicui/orbiting-circles";
import { useCvModal } from "@/src/context/CvModalContext";
import { type OrbitalTechNode, PROFILE } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";
import TechIcon from "./TechIcon";

function OrbitalTechBlock() {
	const nodes = PROFILE.orbitalNodes;
	const innerRing = nodes.filter((node) => node.ring === 1);
	const outerRing = nodes.filter((node) => node.ring === 2);

	const [paused, setPaused] = useState(false);
	const [selectedNode, setSelectedNode] = useState<OrbitalTechNode>(nodes[0]);

	return (
		<MagicCard className="h-full p-6">
			<div className="flex h-full flex-col justify-between">
				<div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
					<div className="flex items-center gap-2.5">
						<span
							className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]"
							aria-hidden="true"
						/>
						<span className="text-sm font-semibold text-[var(--text-primary)]">
							Orbital Tech Stack
						</span>
					</div>

					<button
						type="button"
						onClick={() => setPaused((prev) => !prev)}
						aria-pressed={paused}
						className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
					>
						{paused ? (
							<>
								<Play className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
								<span>Resume</span>
							</>
						) : (
							<>
								<Pause className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
								<span>Pause</span>
							</>
						)}
					</button>
				</div>

				<div className="relative my-4 flex h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-recessed)] sm:h-[360px]">
					<div className="relative z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-card)] bg-[var(--bg-surface)] p-2.5 shadow-lg">
						<Image
							src={PROFILE.brandLogoPath}
							width={40}
							height={40}
							alt="Microservices architecture core"
							className="h-10 w-10 object-contain"
						/>
					</div>

					<OrbitingCircles
						iconSize={44}
						radius={78}
						duration={24}
						paused={paused}
					>
						{innerRing.map((node) => {
							const active = selectedNode.name === node.name;
							return (
								<button
									key={node.name}
									type="button"
									aria-label={`Select ${node.name}`}
									title={node.name}
									onMouseEnter={() => setSelectedNode(node)}
									onFocus={() => setSelectedNode(node)}
									onClick={() => setSelectedNode(node)}
									className={`flex h-11 w-11 items-center justify-center rounded-full border bg-[var(--bg-surface)] shadow-md transition-transform hover:scale-110 ${
										active
											? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-glow)]"
											: "border-[var(--border-card)]"
									}`}
								>
									<TechIcon icon={node.icon} className="h-5 w-5" />
								</button>
							);
						})}
					</OrbitingCircles>

					<OrbitingCircles
						iconSize={44}
						radius={138}
						duration={34}
						reverse
						paused={paused}
					>
						{outerRing.map((node) => {
							const active = selectedNode.name === node.name;
							return (
								<button
									key={node.name}
									type="button"
									aria-label={`Select ${node.name}`}
									title={node.name}
									onMouseEnter={() => setSelectedNode(node)}
									onFocus={() => setSelectedNode(node)}
									onClick={() => setSelectedNode(node)}
									className={`flex h-11 w-11 items-center justify-center rounded-full border bg-[var(--bg-surface)] shadow-md transition-transform hover:scale-110 ${
										active
											? "border-[var(--accent-primary)] ring-2 ring-[var(--accent-glow)]"
											: "border-[var(--border-card)]"
									}`}
								>
									<TechIcon icon={node.icon} className="h-5 w-5" />
								</button>
							);
						})}
					</OrbitingCircles>
				</div>

				<div
					aria-live="polite"
					className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] p-4"
				>
					<div className="flex items-center justify-between gap-2">
						<div className="flex items-center gap-2.5">
							<TechIcon icon={selectedNode.icon} className="h-4 w-4" />
							<span className="text-sm font-bold text-[var(--text-primary)]">
								{selectedNode.name}
							</span>
						</div>
						<span className="font-mono text-xs text-[var(--accent-primary)]">
							{`Orbit Ring 0${selectedNode.ring}`}
						</span>
					</div>
					<p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
						{selectedNode.architectureRole}
					</p>
				</div>
			</div>
		</MagicCard>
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
					<div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
						<div className="lg:col-span-6 flex flex-col justify-between">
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

					<div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
