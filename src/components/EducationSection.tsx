"use client";

import {
	BookOpen,
	Calendar,
	CheckCircle2,
	ExternalLink,
	MapPin,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { type EducationInstitutionNode, PROFILE } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";

type MilestoneFilter = "all" | "active" | "completed";

const FILTER_TABS: { id: MilestoneFilter; label: string }[] = [
	{ id: "all", label: "All Milestones" },
	{ id: "active", label: "Active" },
	{ id: "completed", label: "Completed" },
];

function EducationTimelineCard({
	node,
}: {
	node: EducationInstitutionNode;
}) {
	return (
		<MagicCard className="relative p-6 sm:p-7">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-[var(--border-card-hover)] opacity-60"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute top-3 right-3 h-2.5 w-2.5 border-t border-r border-[var(--border-card-hover)] opacity-60"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[var(--border-card-hover)] opacity-60"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-[var(--border-card-hover)] opacity-60"
			/>

			<span
				aria-hidden="true"
				className="pointer-events-none select-none absolute right-6 bottom-3 font-mono text-6xl font-extrabold text-[var(--text-primary)] opacity-[0.03]"
			>
				{node.nodeNumber}
			</span>

			<div className="flex flex-wrap items-start justify-between gap-4">
				<div className="flex items-center gap-3.5">
					<div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white p-1.5 shadow-sm">
						<Image
							src={node.logoPath}
							width={48}
							height={48}
							alt={`${node.shortName} logo`}
							className="h-full w-full object-contain"
						/>
					</div>

					<div>
						<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
							{node.categoryLabel}
						</p>
						<div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
							<span className="inline-flex items-center gap-1">
								<MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
								<span>{node.location}</span>
							</span>
							<span>·</span>
							<a
								href={node.websiteUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 font-mono text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
							>
								<span>{node.websiteLabel}</span>
								<ExternalLink className="h-3 w-3" />
							</a>
						</div>
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
						<Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
						<span>{node.period}</span>
					</span>
					<span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--status-up)]">
						<span
							className="h-1.5 w-1.5 rounded-full bg-[var(--status-up)]"
							aria-hidden="true"
						/>
						<span>{node.statusBadge}</span>
					</span>
				</div>
			</div>

			<h3 className="mt-5 text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl">
				{node.institution}
			</h3>

			<p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
				{node.summary}
			</p>

			<div className="mt-5 space-y-2.5">
				{node.programs.map((program) => {
					const isCompleted = program.filterStatus === "completed";
					return (
						<div
							key={program.id}
							className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3"
						>
							<div className="flex items-center gap-3 min-w-0">
								<BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
								<span className="text-sm font-semibold text-[var(--text-primary)]">
									{program.title}
								</span>
							</div>

							{isCompleted ? (
								<CheckCircle2
									aria-label="Completed"
									className="h-5 w-5 shrink-0 text-[var(--status-up)]"
								/>
							) : (
								<span className="shrink-0 rounded-full border border-[var(--border-card)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
									{program.badge}
								</span>
							)}
						</div>
					);
				})}
			</div>
		</MagicCard>
	);
}

export default function EducationSection() {
	const [filter, setFilter] = useState<MilestoneFilter>("all");

	const filteredInstitutions = PROFILE.education
		.map((node) => ({
			...node,
			programs: node.programs.filter((prog) =>
				filter === "all" ? true : prog.filterStatus === filter,
			),
		}))
		.filter((node) => node.programs.length > 0);

	return (
		<section
			id="education"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<MotionReveal>
					<div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
						<div>
							<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
								02 — ACADEMIC BACKGROUND
							</p>
							<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
								Education &amp; Academic Training
							</h2>
						</div>

						<div
							role="tablist"
							aria-label="Filter education milestones"
							className="inline-flex self-start rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] p-1 sm:self-auto"
						>
							{FILTER_TABS.map((tab) => {
								const active = filter === tab.id;
								return (
									<button
										key={tab.id}
										type="button"
										role="tab"
										aria-selected={active}
										onClick={() => setFilter(tab.id)}
										className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
											active
												? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
												: "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
										}`}
									>
										{tab.label}
									</button>
								);
							})}
						</div>
					</div>

					<div className="relative mt-14">
						<div
							aria-hidden="true"
							style={{ boxShadow: "0 0 14px var(--accent-glow)" }}
							className="absolute top-0 bottom-0 left-4 w-0.5 bg-[var(--accent-primary)] opacity-60 lg:left-1/2 lg:-translate-x-1/2"
						/>

						<ol className="space-y-12">
							{filteredInstitutions.map((node, index) => {
								const isLeft = index % 2 === 0;
								return (
									<li
										key={node.nodeNumber}
										className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
									>
										<div
											aria-hidden="true"
											style={{ boxShadow: "0 0 22px var(--accent-glow)" }}
											className="absolute left-0 top-8 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] font-mono text-xs font-bold text-[var(--accent-primary)] lg:left-1/2 lg:-translate-x-1/2"
										>
											{node.nodeNumber}
										</div>

										<span
											aria-hidden="true"
											className={`hidden lg:block absolute top-[49px] h-px w-8 bg-[var(--accent-primary)] opacity-60 ${
												isLeft
													? "right-1/2 mr-[18px]"
													: "left-1/2 ml-[18px]"
											}`}
										/>

										{isLeft ? (
											<>
												<div className="lg:col-start-1">
													<EducationTimelineCard node={node} />
												</div>
												<div className="hidden lg:block lg:col-start-2" />
											</>
										) : (
											<>
												<div className="hidden lg:block lg:col-start-1" />
												<div className="lg:col-start-2">
													<EducationTimelineCard node={node} />
												</div>
											</>
										)}
									</li>
								);
							})}
						</ol>
					</div>
				</MotionReveal>
			</div>
		</section>
	);
}
