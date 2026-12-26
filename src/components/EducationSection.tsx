"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Badge } from "@/src/components/ui/badge";
import { SectionHeader } from "@/src/components/ui/section-header";
import { type EducationInstitutionNode, PROFILE } from "@/src/data/profile";
import { DURATION, EASE_OUT } from "@/src/lib/motion";
import { TiltCard } from "./MotionPrimitives";

type MilestoneFilter = "all" | "active" | "completed";

const FILTER_TABS: { id: MilestoneFilter; label: string }[] = [
	{ id: "all", label: "All" },
	{ id: "active", label: "Active" },
	{ id: "completed", label: "Completed" },
];

function EducationCard({ node }: { node: EducationInstitutionNode }) {
	return (
		<MagicCard className="p-5 sm:p-7">
			<div className="flex items-start gap-4">
				<div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-control bg-white p-1.5 shadow-[0_3px_0_#cbd5e1,0_10px_20px_-6px_rgba(0,0,0,0.45)]">
					<Image
						src={node.logoPath}
						width={56}
						height={56}
						alt={`${node.shortName} logo`}
						className="h-full w-full object-contain"
					/>
				</div>
				<div className="min-w-0 flex-1">
					<div className="flex flex-wrap items-center gap-2">
						<Badge tone="success" dot>
							{node.statusBadge === "CURRENT" ? "Current" : node.statusBadge}
						</Badge>
						<span className="text-caption tabular-nums text-[var(--text-muted)]">
							{node.period}
						</span>
					</div>
					<p className="mt-2 text-caption font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
						{node.categoryLabel}
					</p>
				</div>
			</div>

			<h3 className="mt-5 text-h3 font-bold text-[var(--text-primary)]">
				{node.institution}
			</h3>
			<div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-label text-[var(--text-muted)]">
				<span className="inline-flex items-center gap-1.5">
					<MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
					{node.location}
				</span>
				<a
					href={node.websiteUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
				>
					{node.websiteLabel}
					<ExternalLink className="h-3.5 w-3.5" />
				</a>
			</div>

			<p className="mt-4 text-body text-[var(--text-secondary)]">
				{node.summary}
			</p>

			<ul className="mt-5 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
				<AnimatePresence initial={false}>
					{node.programs.map((program) => {
						const isCompleted = program.filterStatus === "completed";
						return (
							<motion.li
								key={program.id}
								layout
								initial={{ opacity: 0, height: 0 }}
								animate={{ opacity: 1, height: "auto" }}
								exit={{ opacity: 0, height: 0 }}
								transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
								className="overflow-hidden"
							>
								<div className="flex items-center justify-between gap-3 py-3.5">
									<div className="flex min-w-0 items-start gap-3">
										<BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
										<span className="text-label font-medium text-[var(--text-primary)]">
											{program.title}
										</span>
									</div>
									{isCompleted ? (
										<span className="inline-flex shrink-0 items-center gap-1.5 text-caption font-medium text-[var(--status-up)]">
											<CheckCircle2 className="h-4 w-4" />
											Completed
										</span>
									) : (
										<Badge tone="accent" className="shrink-0">
											{program.badge === "IN PROGRESS"
												? "In progress"
												: program.badge === "4TH YEAR"
													? "4th year"
													: program.badge}
										</Badge>
									)}
								</div>
							</motion.li>
						);
					})}
				</AnimatePresence>
			</ul>
		</MagicCard>
	);
}

export default function EducationSection() {
	const [filter, setFilter] = useState<MilestoneFilter>("all");

	const institutions = PROFILE.education
		.map((node) => ({
			...node,
			programs: node.programs.filter((program) =>
				filter === "all" ? true : program.filterStatus === filter,
			),
		}))
		.filter((node) => node.programs.length > 0);

	return (
		<section
			id="education"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<SectionHeader
					index="02"
					eyebrow="Education"
					title="Education & training"
					aside={
						<div
							role="tablist"
							aria-label="Filter education milestones"
							className="inline-flex rounded-control border border-[var(--border-card)] bg-[var(--bg-surface)] p-1"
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
										className={`relative h-10 rounded-lg px-4 text-label font-semibold transition-colors ${
											active
												? "text-[var(--accent-on-primary)]"
												: "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
										}`}
									>
										{active && (
											<motion.span
												layoutId="education-filter-indicator"
												transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
												className="absolute inset-0 rounded-lg bg-[var(--accent-primary)]"
											/>
										)}
										<span className="relative">{tab.label}</span>
									</button>
								);
							})}
						</div>
					}
				/>

				<div className="relative mt-12">
					<div
						aria-hidden="true"
						style={{ boxShadow: "0 0 14px var(--accent-glow)" }}
						className="absolute top-0 bottom-0 left-[17px] w-0.5 bg-[var(--accent-primary)] opacity-50 lg:left-1/2 lg:-translate-x-1/2"
					/>

					<ol className="space-y-10">
						<AnimatePresence initial={false} mode="popLayout">
							{institutions.map((node, index) => {
								const isLeft = index % 2 === 0;
								return (
									<motion.li
										key={node.nodeNumber}
										layout
										initial={{ opacity: 0, y: 24, rotateX: 12, transformPerspective: 900 }}
										whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 900 }}
										viewport={{ once: true, amount: 0.2 }}
										exit={{ opacity: 0, scale: 0.98 }}
										transition={{ duration: 0.55, ease: EASE_OUT }}
										className="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
									>
										<span
											aria-hidden="true"
											style={{ boxShadow: "0 0 20px var(--accent-glow)" }}
											className="absolute top-7 left-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)] text-caption font-bold tabular-nums text-[var(--accent-primary)] lg:left-1/2 lg:-translate-x-1/2"
										>
											{node.nodeNumber}
										</span>
										<div
											className={
												isLeft ? "lg:col-start-1" : "lg:col-start-2"
											}
										>
											<TiltCard max={3.5}>
												<EducationCard node={node} />
											</TiltCard>
										</div>
									</motion.li>
								);
							})}
						</AnimatePresence>
					</ol>
				</div>
			</div>
		</section>
	);
}
