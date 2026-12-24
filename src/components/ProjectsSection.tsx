"use client";

import { ExternalLink, GitBranch, Layers } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { BorderBeam } from "@/src/components/magicui/border-beam";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { PROFILE, type ProjectShowcaseItem } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";
import TechIcon from "./TechIcon";

function ProjectBrowserFrame({
	project,
	viewMode,
	onToggleView,
}: {
	project: ProjectShowcaseItem;
	viewMode: "preview" | "architecture";
	onToggleView: (mode: "preview" | "architecture") => void;
}) {
	return (
		<div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)]">
			<div>
				<div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5">
					<div className="flex items-center gap-1.5" aria-hidden="true">
						<span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
						<span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
						<span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
					</div>

					<div className="flex min-w-0 flex-1 items-center justify-center px-2">
						<span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
							<span
								className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-up)]"
								aria-hidden="true"
							/>
							<span className="truncate">
								{`https://${project.liveDomainLabel}`}
							</span>
						</span>
					</div>

					<div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs">
						<button
							type="button"
							onClick={() => onToggleView("preview")}
							className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
								viewMode === "preview"
									? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
									: "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
							}`}
						>
							Preview
						</button>
						<button
							type="button"
							onClick={() => onToggleView("architecture")}
							className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
								viewMode === "architecture"
									? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
									: "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
							}`}
						>
							Topology
						</button>
					</div>
				</div>

				<div className="p-4 sm:p-5">
					{viewMode === "preview" && project.previewImage ? (
						<div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
							<Image
								src={project.previewImage}
								width={1200}
								height={720}
								alt={`${project.title} preview`}
								className="aspect-[16/10] h-full w-full object-cover"
							/>
						</div>
					) : viewMode === "preview" ? (
						<div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
							<div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
								<div>
									<p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
										{`ARCHITECTURE OVERVIEW · ${project.index}`}
									</p>
									<p className="text-base font-bold text-[var(--text-primary)]">
										{project.title}
									</p>
								</div>
								<span className="rounded-md border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--status-up)]">
									200 OK
								</span>
							</div>

							<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
								{project.architectureLayers.map((layer, idx) => (
									<div
										key={layer.layer}
										className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
									>
										<span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
											{`0${idx + 1} · ${layer.layer}`}
										</span>
										<p className="mt-1 text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-sm">
											{layer.components}
										</p>
										<p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
											{layer.protocol}
										</p>
									</div>
								))}
							</div>
						</div>
					) : (
						<div className="space-y-2.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] p-4">
							<div className="flex items-center justify-between pb-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
								<span>SERVICE LAYERS</span>
								<span>{project.architectureLayers.length} TIERS</span>
							</div>
							{project.architectureLayers.map((layer, idx) => (
								<div
									key={layer.layer}
									className="flex flex-col justify-between gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-3 sm:flex-row sm:items-center"
								>
									<div>
										<span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
											{`0${idx + 1} · ${layer.layer}`}
										</span>
										<p className="text-sm font-medium text-[var(--text-primary)]">
											{layer.components}
										</p>
									</div>
									<span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs text-[var(--accent-primary)]">
										{layer.protocol}
									</span>
								</div>
							))}
						</div>
					)}
				</div>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 font-mono text-xs">
				<span className="text-[var(--text-muted)]">Repositories</span>
				<div className="flex flex-wrap items-center gap-3">
					{project.repos.map((repo) => (
						<a
							key={repo.url}
							href={repo.url}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
						>
							<span>{repo.label}</span>
							<ExternalLink className="h-3 w-3" />
						</a>
					))}
				</div>
			</div>
		</div>
	);
}

function ProjectSplitCard({ project }: { project: ProjectShowcaseItem }) {
	const [viewMode, setViewMode] = useState<"preview" | "architecture">(
		"preview",
	);

	return (
		<MagicCard className="p-6 sm:p-8">
			{project.index === "01" && <BorderBeam size={260} duration={16} />}
			<article className="grid grid-cols-1 gap-8 lg:grid-cols-12">
				<div className="lg:col-span-6 flex flex-col justify-between">
					<div>
						<div className="flex flex-wrap items-center gap-2.5">
							<span className="font-mono text-sm font-bold text-[var(--accent-primary)]">
								{project.index}
							</span>
							{project.featured && (
								<span className="rounded-full border border-[var(--border-card)] bg-[var(--accent-soft)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
									FEATURED
								</span>
							)}
							<span className="rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--status-up)]">
								{project.statusBadge}
							</span>
							<span className="ml-auto font-mono text-xs text-[var(--text-muted)]">
								{project.period}
							</span>
						</div>

						<h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
							{project.title}
						</h3>
						<p className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
							{project.tagline}
						</p>
						<p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
							{project.description}
						</p>

						<ul className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
							{project.highlights.map((item) => (
								<li
									key={item.slice(0, 32)}
									className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
								>
									<span
										className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
										aria-hidden="true"
									/>
									<span>{item}</span>
								</li>
							))}
						</ul>

						<div className="mt-5 flex flex-wrap gap-2">
							{project.techPills.map((pill) => (
								<span
									key={`${project.id}-${pill.name}`}
									className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
								>
									<TechIcon icon={pill.icon} className="h-3.5 w-3.5" />
									<span>{pill.name}</span>
								</span>
							))}
						</div>
					</div>

					<div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
						{project.liveUrl && (
							<a
								href={project.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)] transition-opacity hover:opacity-90"
							>
								<span>Visit Live</span>
								<ExternalLink className="h-4 w-4" />
							</a>
						)}

						{project.githubUrl && (
							<a
								href={project.githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
							>
								<GitBranch className="h-4 w-4 text-[var(--accent-primary)]" />
								<span>View Repo</span>
							</a>
						)}

						<button
							type="button"
							onClick={() =>
								setViewMode((prev) =>
									prev === "architecture" ? "preview" : "architecture",
								)
							}
							aria-pressed={viewMode === "architecture"}
							className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
								viewMode === "architecture"
									? "border-[var(--accent-primary)] bg-[var(--accent-soft-strong)] text-[var(--accent-primary)]"
									: "border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]"
							}`}
						>
							<Layers className="h-4 w-4" />
							<span>Architecture</span>
						</button>
					</div>
				</div>

				<div className="lg:col-span-6">
					<ProjectBrowserFrame
						project={project}
						viewMode={viewMode}
						onToggleView={setViewMode}
					/>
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
				<MotionReveal>
					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div>
							<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
								05 — SELECTED WORK
							</p>
							<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
								Featured Projects
							</h2>
						</div>
						<p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
							Microservice ecosystems, event-driven data pipelines, and
							full-stack web applications.
						</p>
					</div>
				</MotionReveal>

				<div className="mt-10 space-y-8">
					{PROFILE.projects.map((project, idx) => (
						<MotionReveal key={project.id} delay={idx * 0.05}>
							<ProjectSplitCard project={project} />
						</MotionReveal>
					))}
				</div>
			</div>
		</section>
	);
}
