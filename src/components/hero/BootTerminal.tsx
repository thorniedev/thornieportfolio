"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { PROFILE } from "@/src/data/profile";

const LINES = PROFILE.heroTerminal;

export function BootTerminal() {
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref as RefObject<Element>, { once: true, amount: 0.3 });
	const reduceMotion = useReducedMotion();
	const [cursor, setCursor] = useState({ line: 0, char: 0 });

	useEffect(() => {
		if (!inView || cursor.line >= LINES.length) return;
		const current = LINES[cursor.line];
		const typing = current.kind === "cmd" && cursor.char < current.text.length;
		const delay = reduceMotion ? 0 : typing ? 34 : current.kind === "cmd" ? 320 : 240;
		const timer = window.setTimeout(() => {
			setCursor((value) => {
				if (reduceMotion) return { line: LINES.length, char: 0 };
				const line = LINES[value.line];
				if (line.kind === "cmd" && value.char < line.text.length) {
					return { line: value.line, char: value.char + 1 };
				}
				return { line: value.line + 1, char: 0 };
			});
		}, delay);
		return () => window.clearTimeout(timer);
	}, [cursor, inView, reduceMotion]);

	const done = cursor.line >= LINES.length;

	return (
		<div ref={ref} className="flex flex-1 flex-col">
			<MagicCard
				className="flex flex-1 flex-col overflow-hidden"
				innerClassName="flex flex-1 flex-col"
			>
			<div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
				<div className="flex min-w-0 items-center gap-2">
					<span className="flex items-center gap-1.5" aria-hidden="true">
						<span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
						<span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
						<span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
					</span>
					<span className="ml-1 truncate font-mono text-caption text-[var(--text-secondary)]">
						platform · zsh
					</span>
				</div>
				<button
					type="button"
					onClick={() => setCursor({ line: 0, char: 0 })}
					className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-caption font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-soft)]"
				>
					<RotateCcw className="h-3.5 w-3.5" />
					Replay
				</button>
			</div>

			<div
				className="flex-1 space-y-1.5 bg-[var(--bg-recessed)] p-4 font-mono text-[0.8125rem] leading-relaxed sm:p-5"
				aria-label="Platform startup log"
			>
				{LINES.map((line, idx) => {
					if (idx > cursor.line) return null;
					const isCurrent = idx === cursor.line;
					if (line.kind === "cmd") {
						const text = isCurrent ? line.text.slice(0, cursor.char) : line.text;
						return (
							<p key={idx} className="text-[var(--text-primary)]">
								<span className="text-[var(--accent-primary)]">$ </span>
								{text}
								{isCurrent && (
									<span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[var(--accent-primary)]" />
								)}
							</p>
						);
					}
					if (isCurrent) return null;
					if (line.kind === "ok") {
						return (
							<p key={idx} className="flex items-center gap-2 text-[var(--text-secondary)]">
								<Check className="h-3.5 w-3.5 shrink-0 text-[var(--status-up)]" />
								<span className="w-[6.5rem] shrink-0 text-[var(--text-primary)]">
									{line.name}
								</span>
								<span className="truncate">{line.note}</span>
							</p>
						);
					}
					return (
						<p key={idx} className="font-semibold text-[var(--status-up)]">
							{line.text}
						</p>
					);
				})}
				{done && (
					<p className="text-[var(--accent-primary)]">
						${" "}
						<span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[var(--accent-primary)]" />
					</p>
				)}
			</div>
			</MagicCard>
		</div>
	);
}
