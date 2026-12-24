import { MagicCard } from "@/src/components/magicui/magic-card";
import { NumberTicker } from "@/src/components/magicui/number-ticker";
import { PROFILE } from "@/src/data/profile";
import ContributionsHeatmap from "./ContributionsHeatmap";
import { MotionReveal } from "./MotionPrimitives";

const LANGUAGE_DOTS: Record<string, string> = {
	Java: "#F89820",
	TypeScript: "#3178C6",
};

export default function ContributionsSection() {
	const telemetry = PROFILE.githubTelemetry;

	return (
		<section
			id="contributions"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<MotionReveal>
					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div>
							<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
								OPEN SOURCE · contributions.sh
							</p>
							<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
								GitHub Activity &amp; Repositories
							</h2>
						</div>
						<a
							href={telemetry.profileUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:border-[var(--border-card-hover)] sm:self-auto"
						>
							<span
								className="h-2 w-2 rounded-full bg-[var(--status-up)]"
								aria-hidden="true"
							/>
							<span>{`github.com/${telemetry.username}`}</span>
						</a>
					</div>

					<div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
						<MagicCard className="lg:col-span-4 p-6">
							<div className="flex h-full flex-col justify-between">
								<div>
									<div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
										<span className="text-sm font-semibold text-[var(--text-secondary)]">
											GitHub Profile
										</span>
										<span className="rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--status-up)]">
											@{telemetry.username}
										</span>
									</div>

									<dl className="mt-5 grid grid-cols-2 gap-4">
										<div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
											<dt className="text-xs text-[var(--text-muted)]">
												Yearly Commits
											</dt>
											<dd className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
												<NumberTicker value={telemetry.yearlyContributions} />
											</dd>
										</div>
										<div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
											<dt className="text-xs text-[var(--text-muted)]">
												Public Repos
											</dt>
											<dd className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
												<NumberTicker value={telemetry.publicRepos} />
											</dd>
										</div>
									</dl>
								</div>

								<div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs sm:text-sm text-[var(--text-secondary)]">
									<span>Active Days</span>
									<span className="font-mono font-semibold text-[var(--accent-primary)]">
										<NumberTicker value={telemetry.activeDays} /> days / yr
									</span>
								</div>
							</div>
						</MagicCard>

						<div className="lg:col-span-8">
							<ContributionsHeatmap />
						</div>
					</div>

					<div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
						<MagicCard className="lg:col-span-5 p-6">
							<div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
								<div>
									<p className="text-xs font-medium text-[var(--text-muted)]">
										Recent Git Activity
									</p>
									<a
										href={telemetry.recentRepo.url}
										target="_blank"
										rel="noopener noreferrer"
										className="mt-0.5 inline-block font-mono text-sm font-bold text-[var(--accent-primary)] hover:underline"
									>
										{telemetry.recentRepo.name}
									</a>
								</div>
								<span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
									{telemetry.recentRepo.branch}
								</span>
							</div>

							<ul className="mt-4 space-y-3">
								{telemetry.recentRepo.commits.map((commit) => (
									<li
										key={commit.sha}
										className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--border-card-hover)]"
									>
										<div className="flex items-center justify-between gap-2">
											<a
												href={commit.url}
												target="_blank"
												rel="noopener noreferrer"
												className="font-mono text-xs font-bold text-[var(--accent-primary)] hover:underline"
											>
												{commit.sha}
											</a>
											<span className="font-mono text-xs text-[var(--text-muted)]">
												{commit.date}
											</span>
										</div>
										<p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
											{commit.message}
										</p>
									</li>
								))}
							</ul>
						</MagicCard>

						<MagicCard className="lg:col-span-7 p-6">
							<div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
								<h3 className="text-sm font-semibold text-[var(--text-secondary)]">
									Active Repositories
								</h3>
								<span className="font-mono text-xs text-[var(--text-muted)]">
									{telemetry.activeRepos.length} repositories
								</span>
							</div>

							<div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
								{telemetry.activeRepos.map((repo) => (
									<a
										key={repo.name}
										href={repo.url}
										target="_blank"
										rel="noopener noreferrer"
										className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--border-card-hover)]"
									>
										<div>
											<div className="flex items-center justify-between gap-2">
												<span className="truncate font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
													{repo.name}
												</span>
												<span
													className="font-mono text-xs text-[var(--text-muted)]"
													aria-hidden="true"
												>
													↗
												</span>
											</div>
											<p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
												{repo.description}
											</p>
										</div>

										<div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 font-mono text-xs text-[var(--text-muted)]">
											<span className="inline-flex items-center gap-1.5">
												<span
													className="h-2.5 w-2.5 rounded-full"
													style={{
														backgroundColor:
															LANGUAGE_DOTS[repo.language] ??
															"var(--accent-primary)",
													}}
													aria-hidden="true"
												/>
												<span>{repo.language}</span>
											</span>
											<span>{repo.updatedAt}</span>
										</div>
									</a>
								))}
							</div>
						</MagicCard>
					</div>
				</MotionReveal>
			</div>
		</section>
	);
}
