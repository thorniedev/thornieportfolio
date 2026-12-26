"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Badge } from "@/src/components/ui/badge";
import { SectionHeader } from "@/src/components/ui/section-header";
import { PROFILE, type ProficiencyLevel } from "@/src/data/profile";
import { DURATION, EASE_OUT } from "@/src/lib/motion";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";
import TechIcon from "./TechIcon";
import { PlatformStack } from "./three/PlatformStack";

const LEVEL_LABEL: Record<ProficiencyLevel, string> = {
	CORE: "Core",
	PRODUCTION: "Production",
	ADVANCED: "Advanced",
};

const LEVEL_TONE: Record<ProficiencyLevel, "accent" | "success" | "neutral"> = {
	CORE: "accent",
	PRODUCTION: "success",
	ADVANCED: "neutral",
};

export default function TechStackSection() {
	const categories = PROFILE.techStackCategories;
	const [activeId, setActiveId] = useState(categories[0].id);
	const active = categories.find((cat) => cat.id === activeId) ?? categories[0];
	const total = categories.reduce((sum, cat) => sum + cat.items.length, 0);

	return (
		<section
			id="skills"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<SectionHeader
					index="03"
					eyebrow="Skills"
					title="Tech stack & architecture"
					description={`${total} technologies across ${categories.length} areas, rated by how I use them today.`}
				/>

				<RevealGroup className="mt-12">
					<RevealItem>
						<PlatformStack />
					</RevealItem>
				</RevealGroup>

				<RevealGroup className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
					<RevealItem className="lg:col-span-4">
						<div
							role="tablist"
							aria-label="Technology categories"
							className="no-scrollbar flex w-full snap-x gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
						>
							{categories.map((category) => {
								const isSelected = category.id === active.id;
								return (
									<button
										key={category.id}
										type="button"
										role="tab"
										id={`tab-${category.id}`}
										aria-selected={isSelected}
										aria-controls="skills-panel"
										onClick={() => setActiveId(category.id)}
										className={`card-tab-3d relative flex shrink-0 snap-start items-center justify-between gap-3 rounded-control border px-4 text-left transition-colors lg:w-full lg:py-4 ${
											isSelected
												? "border-[var(--accent-primary)]"
												: "border-[var(--border-card)] bg-[var(--bg-surface)] hover:border-[var(--border-card-hover)]"
										} h-11 lg:h-auto`}
									>
										{isSelected && (
											<motion.span
												layoutId="skills-tab-indicator"
												transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
												className="absolute inset-0 rounded-[inherit] bg-[var(--accent-soft)]"
											/>
										)}
										<span className="relative min-w-0">
											<span className="block whitespace-nowrap text-label font-semibold text-[var(--text-primary)] lg:text-body">
												{category.label}
											</span>
											<span className="mt-1 hidden text-label text-[var(--text-muted)] lg:block">
												{category.summary}
											</span>
										</span>
										<span
											className={`relative shrink-0 rounded-md px-2 py-0.5 text-caption font-semibold tabular-nums ${
												isSelected
													? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
													: "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
											}`}
										>
											{category.items.length}
										</span>
									</button>
								);
							})}
						</div>
					</RevealItem>

					<RevealItem className="lg:col-span-8">
						<TiltCard max={2.5}>
						<MagicCard
							id="skills-panel"
							role="tabpanel"
							aria-labelledby={`tab-${active.id}`}
							className="overflow-hidden"
						>
							<div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
								<div className="flex min-w-0 items-center gap-2">
									<span className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
										<span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
										<span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
										<span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
									</span>
									<span className="truncate font-mono text-caption text-[var(--text-secondary)] sm:ml-2">
										~/stack/{active.slug}
									</span>
								</div>
								<span className="shrink-0 text-caption text-[var(--text-muted)]">
									{active.items.length} items
								</span>
							</div>

							<AnimatePresence mode="wait" initial={false}>
								<motion.ul
									key={active.id}
									initial="hidden"
									animate="show"
									exit={{ opacity: 0, transition: { duration: 0.12 } }}
									variants={{
										hidden: {},
										show: { transition: { staggerChildren: 0.035 } },
									}}
									className="grid grid-cols-1 gap-px bg-[var(--border-subtle)] sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2"
								>
									{active.items.map((tech) => (
										<motion.li
											key={tech.name}
											variants={{
												hidden: { opacity: 0, y: 8 },
												show: {
													opacity: 1,
													y: 0,
													transition: { duration: DURATION.ui, ease: EASE_OUT },
												},
											}}
											className="group/tech bg-[var(--bg-surface)] p-4 transition-colors hover:bg-[var(--bg-elevated)]"
										>
											<div className="flex items-start gap-3">
												<span className="icon-plate-3d flex h-10 w-10 shrink-0 items-center justify-center rounded-control group-hover/tech:-translate-y-0.5">
													<TechIcon icon={tech.icon} className="h-5 w-5" />
												</span>
												<div className="min-w-0 flex-1">
													<div className="flex items-start justify-between gap-2">
														<h3 className="text-label font-semibold text-[var(--text-primary)]">
															{tech.name}
														</h3>
														<Badge tone={LEVEL_TONE[tech.level]} className="shrink-0">
															{LEVEL_LABEL[tech.level]}
														</Badge>
													</div>
													<p className="mt-1 text-label text-[var(--text-muted)]">
														{tech.roleNote}
													</p>
												</div>
											</div>
											<div
												className="mt-3 flex items-center gap-1"
												role="img"
												aria-label={`Proficiency ${tech.segments} of 5`}
											>
												{[1, 2, 3, 4, 5].map((segment) => (
													<span
														key={segment}
														className={`h-1.5 flex-1 rounded-full ${
															segment <= tech.segments
																? "bg-[var(--accent-primary)]"
																: "bg-[var(--bg-chip)]"
														}`}
													/>
												))}
											</div>
										</motion.li>
									))}
								</motion.ul>
							</AnimatePresence>
						</MagicCard>
						</TiltCard>
					</RevealItem>
				</RevealGroup>
			</div>
		</section>
	);
}
