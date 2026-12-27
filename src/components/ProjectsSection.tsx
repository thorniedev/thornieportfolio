"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Badge } from "@/src/components/ui/badge";
import { ButtonLink } from "@/src/components/ui/button";
import { SectionHeader } from "@/src/components/ui/section-header";
import { PROFILE, type ProjectShowcaseItem } from "@/src/data/profile";
import { DURATION, EASE_OUT, panelSwap } from "@/src/lib/motion";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";
import TechIcon from "./TechIcon";

type ViewMode = "preview" | "architecture";

const VIEW_TABS: { id: ViewMode; label: string }[] = [
	{ id: "preview", label: "Overview" },
	{ id: "architecture", label: "Architecture" },
];

function ArchitectureList({ project }: { project: ProjectShowcaseItem }) {
	return (
		<ol className="divide-y divide-[var(--border-subtle)]">
			{project.architectureLayers.map((layer, idx) => (
				<li key={layer.layer} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
					<span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-caption font-semibold tabular-nums text-[var(--accent-primary)]">
						{idx + 1}
					</span>
					<div className="min-w-0">
						<p className="text-caption font-semibold uppercase tracking-wide text-[var(--text-muted)]">
							{layer.layer.toLowerCase()}
						</p>
						<p className="mt-1 text-label font-medium text-[var(--text-primary)]">
							{layer.components}
						</p>
						<p className="mt-1 text-caption text-[var(--accent-primary)]">
							{layer.protocol}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}

function ProjectPreviewFrame({ project }: { project: ProjectShowcaseItem }) {
	const [view, setView] = useState<ViewMode>("preview");

	return (
		<div className="flex h-full flex-col overflow-hidden rounded-card border border-[var(--border-card)] bg-[var(--bg-recessed)]">
			<div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5">
				<span className="hidden min-w-0 items-center gap-1.5 truncate rounded-md bg-[var(--bg-surface)] px-3 py-1 font-mono text-caption text-[var(--text-secondary)] sm:inline-flex">
					<span
						className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-up)]"
						aria-hidden="true"
					/>
					<span className="truncate">{project.liveDomainLabel}</span>
				</span>
				<div
					role="tablist"
					aria-label={`${project.title} view`}
					className="inline-flex rounded-control bg-[var(--bg-surface)] p-1 max-sm:w-full"
				>
					{VIEW_TABS.map((tab) => {
						const isActive = view === tab.id;
						return (
							<button
								key={tab.id}
								id={`project-tab-${project.id}-${tab.id}`}
								type="button"
								role="tab"
								aria-selected={isActive}
								aria-controls={`project-panel-${project.id}`}
								onClick={() => setView(tab.id)}
								className={`relative h-8 flex-1 rounded-lg px-3 text-label font-medium transition-colors ${
									isActive
										? "text-[var(--accent-on-primary)]"
										: "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
								}`}
							>
								{isActive && (
									<motion.span
										layoutId={`project-view-${project.id}`}
										transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
										className="absolute inset-0 rounded-lg bg-[var(--accent-primary)]"
									/>
								)}
								<span className="relative">{tab.label}</span>
							</button>
						);
					})}
				</div>
			</div>

			<div
				id={`project-panel-${project.id}`}
				role="tabpanel"
				aria-labelledby={`project-tab-${project.id}-${view}`}
				className="flex-1 p-4 sm:p-5"
			>
				<AnimatePresence mode="wait" initial={false}>
					<motion.div key={view} {...panelSwap}>
						{view === "preview" && project.previewImage ? (
							<div className="overflow-hidden rounded-control border border-[var(--border-subtle)]">
								<Image
									src={project.previewImage}
									width={1200}
									height={750}
									alt={`${project.title} screenshot`}
									className="aspect-[16/10] w-full object-cover"
								/>
							</div>
						) : view === "preview" ? (
							<div>
								<p className="text-caption font-semibold uppercase tracking-wide text-[var(--text-muted)]">
									Highlights
								</p>
								<ul className="mt-3 space-y-3">
									{project.highlights.map((item) => (
										<li
											key={item.slice(0, 32)}
											className="flex gap-3 text-label text-[var(--text-secondary)]"
										>
											<span
												aria-hidden="true"
												className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
											/>
											{item}
										</li>
									))}
								</ul>
							</div>
						) : (
							<ArchitectureList project={project} />
						)}
					</motion.div>
				</AnimatePresence>
			</div>

			{project.repos.length > 0 && (
				<div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
					{project.repos.map((repo) => (
						<a
							key={repo.url}
							href={repo.url}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex min-h-[32px] items-center gap-1.5 font-mono text-caption text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
						>
							<FaGithub className="h-3.5 w-3.5" />
							{repo.label}
						</a>
					))}
				</div>
			)}
		</div>
	);
}

function ProjectCard({ project }: { project: ProjectShowcaseItem }) {
	const hasImage = Boolean(project.previewImage);

	return (
		<MagicCard className="p-5 sm:p-8">
			<article className="grid grid-cols-1 gap-8 lg:grid-cols-12">
				<div className="flex flex-col lg:col-span-6">
					<div className="flex flex-wrap items-center gap-2">
						<span className="text-label font-bold tabular-nums text-[var(--accent-primary)]">
							{project.index}
						</span>
						<Badge tone={project.statusBadge === "LIVE" ? "success" : "accent"} dot>
							{project.statusBadge === "LIVE" ? "Live" : "Flagship"}
						</Badge>
						<span className="ml-auto text-caption text-[var(--text-muted)]">
							{project.period}
						</span>
					</div>

					<h3 className="mt-4 text-h3 font-bold text-[var(--text-primary)] lg:text-[1.75rem]">
						{project.title}
					</h3>
					<p className="mt-1.5 text-label font-semibold text-[var(--accent-primary)]">
						{project.tagline}
					</p>
					<p className="mt-4 text-body text-[var(--text-secondary)]">
						{project.description}
					</p>

					{hasImage && (
						<ul className="mt-5 space-y-2.5">
							{project.highlights.map((item) => (
								<li
									key={item.slice(0, 32)}
									className="flex gap-3 text-label text-[var(--text-secondary)]"
								>
									<span
										aria-hidden="true"
										className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
									/>
									{item}
								</li>
							))}
						</ul>
					)}

					<div className="mt-6 flex flex-wrap gap-2">
						{project.techPills.map((pill) => (
							<span
								key={`${project.id}-${pill.name}`}
								className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-caption font-medium text-[var(--text-primary)]"
							>
								<TechIcon icon={pill.icon} className="h-3.5 w-3.5" />
								{pill.name}
							</span>
						))}
					</div>

					<div className="mt-auto flex flex-wrap gap-3 pt-7">
						{project.liveUrl && (
							<ButtonLink
								href={project.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								Visit live site
								<ExternalLink className="h-4 w-4" />
							</ButtonLink>
						)}
						{project.githubUrl && (
							<ButtonLink
								href={project.githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								variant="secondary"
							>
								<FaGithub className="h-4 w-4" />
								Source code
							</ButtonLink>
						)}
					</div>
				</div>

				<div className="lg:col-span-6">
					<ProjectPreviewFrame project={project} />
				</div>
			</article>
		</MagicCard>
	);
}

export default function ProjectsSection() {
	return (
		<section
			id="projects"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<SectionHeader
					index="05"
					eyebrow="Selected work"
					title="Featured projects"
					description="Microservice platforms, event-driven data pipelines, and full-stack products running in production."
				/>

				<RevealGroup stagger={0.1} className="mt-10 space-y-8">
					{PROFILE.projects.map((project) => (
						<RevealItem key={project.id}>
							<TiltCard max={2.5}>
								<ProjectCard project={project} />
							</TiltCard>
						</RevealItem>
					))}
				</RevealGroup>
			</div>
		</section>
	);
}
