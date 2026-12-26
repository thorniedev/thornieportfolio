import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/src/components/MotionPrimitives";

interface SectionHeaderProps {
	index: string;
	eyebrow?: string;
	title: string;
	description?: ReactNode;
	aside?: ReactNode;
}

export function SectionHeader({
	index,
	title,
	description,
	aside,
}: SectionHeaderProps) {
	return (
		<RevealGroup className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
			<div className="min-w-0 max-w-4xl flex-1">
				<RevealItem>
					<h2 className="title-3d">
						<span className="tabular-nums">{index}</span>
						<span className="mx-2.5 sm:mx-3" aria-hidden="true">
							/
						</span>
						<span>{title}</span>
					</h2>
				</RevealItem>
				{description && (
					<RevealItem>
						<p className="mt-4 max-w-2xl text-body text-[var(--text-secondary)] sm:text-body-lg">
							{description}
						</p>
					</RevealItem>
				)}
			</div>
			{aside && <RevealItem className="shrink-0">{aside}</RevealItem>}
		</RevealGroup>
	);
}
