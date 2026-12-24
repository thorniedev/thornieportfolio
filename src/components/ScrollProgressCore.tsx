"use client";

import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PROFILE } from "@/src/data/profile";

const RING_RADIUS = 20.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ScrollProgressCore() {
	const [percent, setPercent] = useState(0);
	const [hovered, setHovered] = useState(false);

	useEffect(() => {
		const updateScroll = () => {
			const doc = document.documentElement;
			const maxScroll = doc.scrollHeight - window.innerHeight;
			if (maxScroll <= 0) {
				setPercent(0);
				return;
			}
			const next = Math.min(
				100,
				Math.max(0, Math.round((window.scrollY / maxScroll) * 100)),
			);
			setPercent(next);
		};

		updateScroll();
		window.addEventListener("scroll", updateScroll, { passive: true });
		window.addEventListener("resize", updateScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", updateScroll);
			window.removeEventListener("resize", updateScroll);
		};
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const strokeDashoffset =
		RING_CIRCUMFERENCE - (percent / 100) * RING_CIRCUMFERENCE;

	return (
		<div
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-2 sm:right-6"
		>
			<span
				aria-live="polite"
				className="min-w-[88px] rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)]/95 px-3.5 py-1 text-center font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)] shadow-lg backdrop-blur-md"
			>
				{hovered ? "LAUNCH" : `ALT ${percent}%`}
			</span>

			<button
				type="button"
				onClick={scrollToTop}
				aria-label="Restart scroll to top"
				className="group relative flex flex-col items-center focus:outline-none"
			>
				<div className="relative flex flex-col items-center py-1">
					<span
						aria-hidden="true"
						style={{ backgroundColor: "var(--accent-glow)" }}
						className="pointer-events-none absolute top-1 h-14 w-14 rounded-full blur-xl opacity-85 transition-opacity duration-300 group-hover:opacity-100"
					/>
					<div className="animate-float-slow relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
						<Image
							src={PROFILE.brandLogoPath}
							width={48}
							height={48}
							alt=""
							className="h-12 w-12 object-contain brightness-125 drop-shadow-[0_0_12px_var(--accent-glow)]"
						/>
						<span
							aria-hidden="true"
							style={{
								background:
									"linear-gradient(to bottom, var(--accent-primary), transparent)",
							}}
							className="mt-1 h-3.5 w-2 rounded-b-full opacity-80 blur-[0.5px] transition-all duration-300 group-hover:h-5 group-hover:opacity-100"
						/>
					</div>
				</div>

				<span className="relative flex h-14 w-14 items-center justify-center">
					<svg
						viewBox="0 0 56 56"
						className="pointer-events-none absolute inset-0 h-full w-full"
						aria-hidden="true"
					>
						<circle
							cx="28"
							cy="28"
							r="26.5"
							fill="var(--bg-surface)"
							fillOpacity="0.92"
							stroke="var(--border-card)"
							strokeWidth="1.2"
						/>
						<circle
							cx="28"
							cy="28"
							r={RING_RADIUS}
							fill="none"
							stroke="var(--border-subtle)"
							strokeWidth="2.5"
						/>
						<circle
							cx="28"
							cy="28"
							r={RING_RADIUS}
							fill="none"
							stroke="var(--accent-primary)"
							strokeWidth="2.75"
							strokeLinecap="round"
							strokeDasharray={RING_CIRCUMFERENCE}
							strokeDashoffset={strokeDashoffset}
							transform="rotate(-90 28 28)"
							className="transition-[stroke-dashoffset] duration-150 ease-out"
						/>
					</svg>
					<ArrowUp className="relative z-10 h-5 w-5 text-[var(--accent-primary)] transition-transform duration-200 group-hover:-translate-y-0.5" />
				</span>
			</button>
		</div>
	);
}
