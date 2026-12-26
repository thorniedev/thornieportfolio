import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/src/components/MotionPrimitives";

interface SectionHeaderProps {
	index: string;
	eyebrow: string;
	title: string;
	description?: ReactNode;
	aside?: ReactNode;
}

export function SectionHeader({
	index,
	eyebrow,
	title,
	description,
	aside,
}: SectionHeaderProps) {
	return (
		<RevealGroup className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
			<div className="max-w-2xl">
				<RevealItem>
					<p className="text-label font-semibold text-[var(--accent-primary)]">
						<span className="tabular-nums">{index}</span>
						<span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">
							/
						</span>
						{eyebrow}
					</p>
				</RevealItem>
				<RevealItem>
					<h2 className="mt-3 text-h2 font-bold text-[var(--text-primary)]">
						{title}
					</h2>
				</RevealItem>
				{description && (
					<RevealItem>
						<p className="mt-3 text-body text-[var(--text-secondary)] sm:text-body-lg">
							{description}
						</p>
					</RevealItem>
				)}
			</div>
			{aside && <RevealItem className="shrink-0">{aside}</RevealItem>}
		</RevealGroup>
	);
}
