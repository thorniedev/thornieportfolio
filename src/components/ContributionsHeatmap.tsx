"use client";

import { useMemo, useState } from "react";
import { PROFILE } from "@/src/data/profile";

type HeatmapCell = {
	date: string;
	level: 0 | 1 | 2 | 3 | 4;
};

const LEVEL_LABELS: Record<0 | 1 | 2 | 3 | 4, string> = {
	0: "No contributions",
	1: "Low activity",
	2: "Moderate activity",
	3: "High activity",
	4: "Peak sprint activity",
};

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
	0: "var(--heatmap-0)",
	1: "var(--heatmap-1)",
	2: "var(--heatmap-2)",
	3: "var(--heatmap-3)",
	4: "var(--heatmap-4)",
};

const buildWeeks = (startDate: string, levelsStr: string): HeatmapCell[][] => {
	const start = new Date(`${startDate}T00:00:00Z`);
	const weeks: HeatmapCell[][] = [];
	const totalDays = levelsStr.length;

	for (let offset = 0; offset < totalDays; offset += 7) {
		const week: HeatmapCell[] = [];
		for (let day = 0; day < 7 && offset + day < totalDays; day += 1) {
			const idx = offset + day;
			const current = new Date(start.getTime() + idx * 86_400_000);
			const iso = current.toISOString().slice(0, 10);
			const raw = Number(levelsStr[idx] ?? 0);
			const level = (raw >= 0 && raw <= 4 ? raw : 0) as 0 | 1 | 2 | 3 | 4;
			week.push({ date: iso, level });
		}
		weeks.push(week);
	}
	return weeks;
};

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

	return (
		<div className="control-card flex h-full flex-col justify-between p-5">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
						Contributions Heatmap
					</p>
					<p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
						{rangeLabel} &middot; {selected.date}:{" "}
						{LEVEL_LABELS[selected.level]}
					</p>
				</div>

				<div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
					<span>Less</span>
					{([0, 1, 2, 3, 4] as const).map((lvl) => (
						<span
							key={lvl}
							className="h-2.5 w-2.5 rounded-[2px] border border-[var(--border-subtle)]"
							style={{ backgroundColor: LEVEL_STYLES[lvl] }}
							aria-hidden="true"
						/>
					))}
					<span>More</span>
				</div>
			</div>

			<div className="mt-4 overflow-x-auto pb-1">
				<div
					className="inline-grid grid-flow-col gap-1"
					role="grid"
					aria-label="GitHub contributions heatmap across 52 weeks"
				>
					{weeks.map((week, weekIdx) => (
						<div
							key={week[0]?.date ?? weekIdx}
							className="grid grid-rows-7 gap-1"
						>
							{week.map((cell) => {
								const isSelected = selected.date === cell.date;
								return (
									<button
										key={cell.date}
										type="button"
										onMouseEnter={() => setSelected(cell)}
										onFocus={() => setSelected(cell)}
										onClick={() => setSelected(cell)}
										aria-label={`${cell.date}: ${LEVEL_LABELS[cell.level]}`}
										className={`h-2.5 w-2.5 rounded-[2px] border transition-transform hover:scale-125 ${
											isSelected
												? "border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]"
												: "border-[var(--border-subtle)]"
										}`}
										style={{ backgroundColor: LEVEL_STYLES[cell.level] }}
									/>
								);
							})}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
