"use client";

import { useMemo, useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { PROFILE } from "@/src/data/profile";

type Level = 0 | 1 | 2 | 3 | 4;
type HeatmapCell = { date: string; level: Level };

const MOBILE_WEEKS = 16;

const LEVEL_LABELS: Record<Level, string> = {
	0: "No contributions",
	1: "Light activity",
	2: "Moderate activity",
	3: "High activity",
	4: "Peak activity",
};

const LEVEL_COLORS: Record<Level, string> = {
	0: "var(--heatmap-0)",
	1: "var(--heatmap-1)",
	2: "var(--heatmap-2)",
	3: "var(--heatmap-3)",
	4: "var(--heatmap-4)",
};

const buildWeeks = (startDate: string, levels: string): HeatmapCell[][] => {
	const start = new Date(`${startDate}T00:00:00Z`).getTime();
	const weeks: HeatmapCell[][] = [];
	for (let offset = 0; offset < levels.length; offset += 7) {
		const week: HeatmapCell[] = [];
		for (let day = 0; day < 7 && offset + day < levels.length; day += 1) {
			const idx = offset + day;
			const raw = Number(levels[idx] ?? 0);
			week.push({
				date: new Date(start + idx * 86_400_000).toISOString().slice(0, 10),
				level: (raw >= 0 && raw <= 4 ? raw : 0) as Level,
			});
		}
		weeks.push(week);
	}
	return weeks;
};

const formatDate = (iso: string) =>
	new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${iso}T00:00:00Z`));

export default function ContributionsHeatmap() {
	const { startDate, contributionLevels, rangeLabel } = PROFILE.githubTelemetry;
	const weeks = useMemo(
		() => buildWeeks(startDate, contributionLevels),
		[startDate, contributionLevels],
	);
	const [selected, setSelected] = useState<HeatmapCell>({
		date: "2026-11-03",
		level: 3,
	});
	const mobileCutoff = weeks.length - MOBILE_WEEKS;

	return (
		<MagicCard
			className="h-full p-5 sm:p-6"
			innerClassName="flex h-full flex-col"
		>
			<div className="flex flex-wrap items-start justify-between gap-3">
				<div>
					<h3 className="text-label font-semibold text-[var(--text-primary)]">
						Contribution activity
					</h3>
					<p className="mt-1 text-caption text-[var(--text-muted)]">
						<span className="md:hidden">Last {MOBILE_WEEKS} weeks</span>
						<span className="hidden md:inline">{rangeLabel}</span>
					</p>
				</div>
				<div className="flex items-center gap-1.5 text-caption text-[var(--text-muted)]">
					<span>Less</span>
					{([0, 1, 2, 3, 4] as const).map((lvl) => (
						<span
							key={lvl}
							aria-hidden="true"
							className="h-3 w-3 rounded-[3px]"
							style={{ backgroundColor: LEVEL_COLORS[lvl] }}
						/>
					))}
					<span>More</span>
				</div>
			</div>

			<div
				role="grid"
				aria-label="GitHub contribution heatmap"
				className="no-scrollbar mt-5 flex justify-between gap-[3px] overflow-x-auto md:justify-start"
			>
				{weeks.map((week, weekIdx) => (
					<div
						key={week[0]?.date ?? weekIdx}
						role="row"
						className={`grid-rows-7 gap-[3px] ${
							weekIdx < mobileCutoff ? "hidden md:grid" : "grid"
						}`}
					>
						{week.map((cell) => {
							const isSelected = selected.date === cell.date;
							return (
								<button
									key={cell.date}
									type="button"
									role="gridcell"
									onMouseEnter={() => setSelected(cell)}
									onFocus={() => setSelected(cell)}
									onClick={() => setSelected(cell)}
									aria-label={`${formatDate(cell.date)}: ${LEVEL_LABELS[cell.level]}`}
									className={`h-4 w-4 rounded-[3px] transition-transform duration-150 hover:scale-125 md:h-[9px] md:w-[9px] lg:h-[11px] lg:w-[11px] ${
										isSelected
											? "ring-2 ring-[var(--accent-primary)] ring-offset-1 ring-offset-[var(--bg-surface)]"
											: ""
									}`}
									style={{ backgroundColor: LEVEL_COLORS[cell.level] }}
								/>
							);
						})}
					</div>
				))}
			</div>

			<p
				aria-live="polite"
				className="mt-auto pt-5 text-label text-[var(--text-secondary)]"
			>
				<span className="font-semibold text-[var(--text-primary)]">
					{formatDate(selected.date)}
				</span>{" "}
				· {LEVEL_LABELS[selected.level]}
			</p>
		</MagicCard>
	);
}
