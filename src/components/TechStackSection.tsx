"use client";

import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Terminal } from "@/src/components/magicui/terminal";
import { PROFILE, type ProficiencyLevel } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";
import TechIcon from "./TechIcon";

const LEVEL_BADGE_CLASSES: Record<ProficiencyLevel, string> = {
	CORE: "border-[var(--accent-primary)] bg-[var(--accent-soft-strong)] text-[var(--accent-primary)]",
	PRODUCTION:
		"border-[var(--status-up-border)] bg-[var(--status-up-soft)] text-[var(--status-up)]",
	ADVANCED:
		"border-[var(--border-card)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]",
};

export default function TechStackSection() {
	const categories = PROFILE.techStackCategories;
	const [activeId, setActiveId] = useState<string>(categories[0].id);

	const activeCategory =
		categories.find((cat) => cat.id === activeId) ?? categories[0];

	const totalTechCount = categories.reduce(
		(sum, cat) => sum + cat.items.length,
		0,
	);

	return (
		<section
			id="skills"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<MotionReveal>
					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div>
							<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
								03 — WHAT I WORK WITH
							</p>
							<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
								Tech Stack &amp; Architecture
							</h2>
						</div>
						<p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
							{totalTechCount} TECHNOLOGIES ACROSS {categories.length} DOMAINS
						</p>
					</div>

					<div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
						<div
							role="tablist"
							aria-label="Technology stack categories"
							className="lg:col-span-4 flex flex-col gap-3"
						>
							{categories.map((category, idx) => {
								const isSelected = category.id === activeCategory.id;
								return (
									<button
										key={category.id}
										type="button"
										role="tab"
										aria-selected={isSelected}
										onClick={() => setActiveId(category.id)}
										className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
											isSelected
												? "border-[var(--accent-primary)] bg-[var(--accent-soft)] shadow-sm"
												: "border-[var(--border-card)] bg-[var(--bg-surface)] hover:border-[var(--border-card-hover)]"
										}`}
									>
										<div>
											<div className="flex items-center gap-2.5">
												<span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
													0{idx + 1}
												</span>
												<span className="text-base font-bold text-[var(--text-primary)]">
													{category.label}
												</span>
											</div>
											<p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
												{category.summary}
											</p>
										</div>

										<span
											className={`ml-3 shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
												isSelected
													? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
													: "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
											}`}
										>
											{category.items.length}
										</span>
									</button>
								);
							})}
						</div>

						<div
							role="tabpanel"
							aria-label={`${activeCategory.label} modules`}
							className="lg:col-span-8"
						>
							<Terminal
								title={`$ ls ~/stack/${activeCategory.slug}`}
								rightSlot={
									<span className="font-mono text-xs text-[var(--accent-primary)]">
										{activeCategory.items.length} items
									</span>
								}
							>
								<div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 font-sans">
									{activeCategory.items.map((tech) => (
										<MagicCard key={tech.name} className="p-4">
											<div className="flex items-start gap-3">
												<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
													<TechIcon icon={tech.icon} className="h-5 w-5" />
												</span>
												<div className="min-w-0 flex-1">
													<h3 className="truncate text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
														{tech.name}
													</h3>
													<p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
														{tech.roleNote}
													</p>
												</div>
											</div>

											<div className="mt-3.5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
												<div
													className="flex flex-1 items-center gap-1"
													aria-label={`Proficiency ${tech.segments} out of 5 (${tech.level})`}
												>
													{[1, 2, 3, 4, 5].map((segment) => (
														<span
															key={segment}
															className={`h-1.5 flex-1 rounded-full transition-colors ${
																segment <= tech.segments
																	? "bg-[var(--accent-primary)]"
																	: "bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
															}`}
														/>
													))}
												</div>

												<span
													className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${LEVEL_BADGE_CLASSES[tech.level]}`}
												>
													{tech.level}
												</span>
											</div>
										</MagicCard>
									))}
								</div>
							</Terminal>
						</div>
					</div>
				</MotionReveal>
			</div>
		</section>
	);
}
