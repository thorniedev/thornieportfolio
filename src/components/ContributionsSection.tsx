import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { NumberTicker } from "@/src/components/magicui/number-ticker";
import { ButtonLink } from "@/src/components/ui/button";
import { SectionHeader } from "@/src/components/ui/section-header";
import { PROFILE } from "@/src/data/profile";
import ContributionsHeatmap from "./ContributionsHeatmap";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";

const LANGUAGE_DOTS: Record<string, string> = {
	Java: "#F89820",
	TypeScript: "#3178C6",
};

const formatDate = (iso: string) =>
	new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${iso}T00:00:00Z`));

export default function ContributionsSection() {
	const telemetry = PROFILE.githubTelemetry;

	const stats = [
		{ label: "Contributions this year", value: telemetry.yearlyContributions },
		{ label: "Public repositories", value: telemetry.publicRepos },
		{ label: "Active days", value: telemetry.activeDays },
	];

	return (
		<section
			id="contributions"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<SectionHeader
					index="06"
					eyebrow="Open source"
					title="GitHub activity"
					aside={
						<ButtonLink
							href={telemetry.profileUrl}
							target="_blank"
							rel="noopener noreferrer"
							variant="secondary"
						>
							<FaGithub className="h-4 w-4" />
							@{telemetry.username}
						</ButtonLink>
					}
				/>

				<RevealGroup className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
					<RevealItem className="lg:col-span-4">
						<TiltCard className="h-full" max={3.5}>
							<MagicCard className="h-full p-5 sm:p-6">
								<dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-6">
									{stats.map((stat) => (
										<div key={stat.label}>
											<dt className="text-caption text-[var(--text-muted)]">
												{stat.label}
											</dt>
											<dd className="mt-1 text-h3 font-bold tabular-nums text-[var(--text-primary)] lg:text-h2">
												<NumberTicker value={stat.value} />
											</dd>
										</div>
									))}
								</dl>
							</MagicCard>
						</TiltCard>
					</RevealItem>

					<RevealItem className="lg:col-span-8">
						<TiltCard className="h-full" max={3}>
							<ContributionsHeatmap />
						</TiltCard>
					</RevealItem>

					<RevealItem className="lg:col-span-5">
						<TiltCard className="h-full" max={3.5}>
							<MagicCard className="h-full p-5 sm:p-6">
							<div className="flex items-start justify-between gap-3">
								<div className="min-w-0">
									<h3 className="text-label font-semibold text-[var(--text-primary)]">
										Recent commits
									</h3>
									<a
										href={telemetry.recentRepo.url}
										target="_blank"
										rel="noopener noreferrer"
										className="mt-1 inline-block truncate font-mono text-caption text-[var(--accent-primary)] hover:underline"
									>
										{telemetry.recentRepo.name}
									</a>
								</div>
								<span className="shrink-0 rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-caption text-[var(--text-secondary)]">
									{telemetry.recentRepo.branch}
								</span>
							</div>

							<ul className="mt-4 divide-y divide-[var(--border-subtle)]">
								{telemetry.recentRepo.commits.map((commit) => (
									<li key={commit.sha} className="py-3 first:pt-0 last:pb-0">
										<p className="text-label text-[var(--text-primary)]">
											{commit.message}
										</p>
										<div className="mt-1 flex items-center gap-3 text-caption text-[var(--text-muted)]">
											<a
												href={commit.url}
												target="_blank"
												rel="noopener noreferrer"
												className="font-mono text-[var(--accent-primary)] hover:underline"
											>
												{commit.sha}
											</a>
											<span>{formatDate(commit.date)}</span>
										</div>
									</li>
								))}
							</ul>
							</MagicCard>
						</TiltCard>
					</RevealItem>

					<RevealItem className="lg:col-span-7">
						<TiltCard className="h-full" max={3}>
							<MagicCard className="h-full p-5 sm:p-6">
							<div className="flex items-center justify-between">
								<h3 className="text-label font-semibold text-[var(--text-primary)]">
									Active repositories
								</h3>
								<span className="text-caption text-[var(--text-muted)]">
									{telemetry.activeRepos.length} repositories
								</span>
							</div>

							<ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
								{telemetry.activeRepos.map((repo) => (
									<li key={repo.name}>
										<a
											href={repo.url}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex h-full flex-col rounded-control bg-[var(--bg-elevated)] p-4 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-chip)]"
										>
											<span className="flex items-center justify-between gap-2">
												<span className="truncate font-mono text-label font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
													{repo.name}
												</span>
												<ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
											</span>
											<span className="mt-2 text-label text-[var(--text-secondary)]">
												{repo.description}
											</span>
											<span className="mt-auto flex items-center justify-between pt-3 text-caption text-[var(--text-muted)]">
												<span className="inline-flex items-center gap-1.5">
													<span
														aria-hidden="true"
														className="h-2.5 w-2.5 rounded-full"
														style={{
															backgroundColor:
																LANGUAGE_DOTS[repo.language] ??
																"var(--accent-primary)",
														}}
													/>
													{repo.language}
												</span>
												<span>Updated {formatDate(repo.updatedAt)}</span>
											</span>
										</a>
									</li>
								))}
							</ul>
							</MagicCard>
						</TiltCard>
					</RevealItem>
				</RevealGroup>
			</div>
		</section>
	);
}
