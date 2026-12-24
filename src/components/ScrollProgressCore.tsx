"use client";

import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PROFILE } from "@/src/data/profile";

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

	const showLaunchLabel = hovered || percent >= 98;

	return (
		<div
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-2.5 sm:right-6"
		>
			<span
				aria-live="polite"
				className="rounded-full border border-[var(--border-card)] bg-[var(--bg-glass)] px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-primary)] shadow-md backdrop-blur-md"
			>
				{showLaunchLabel ? "LAUNCH" : `SYNC ${percent}%`}
			</span>

			<button
				type="button"
				onClick={scrollToTop}
				aria-label="Restart scroll to top"
				className="group relative flex flex-col items-center focus:outline-none"
			>
				<div className="relative flex h-14 w-14 items-center justify-center">
					<span
						aria-hidden="true"
						style={{ backgroundColor: "var(--accent-glow)" }}
						className="pointer-events-none absolute inset-1 rounded-full blur-lg transition-opacity duration-300 group-hover:opacity-100 opacity-75"
					/>
					<Image
						src={PROFILE.brandLogoPath}
						width={46}
						height={46}
						alt=""
						className="relative z-10 h-11 w-11 object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
					/>
				</div>

				<span className="mt-1 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-glass)] p-1.5 shadow-lg backdrop-blur-md transition-colors group-hover:border-[var(--accent-primary)]">
					<span className="flex h-full w-full items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--accent-primary)] transition-colors group-hover:bg-[var(--accent-soft)]">
						<ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
					</span>
				</span>
			</button>
		</div>
	);
}
