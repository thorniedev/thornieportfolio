"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PROFILE } from "@/src/data/profile";
import { DURATION, EASE_OUT } from "@/src/lib/motion";

const RING_RADIUS = 21.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ScrollProgressCore() {
	const [percent, setPercent] = useState(0);
	const [pastHero, setPastHero] = useState(false);
	const [footerVisible, setFooterVisible] = useState(false);
	const [hovered, setHovered] = useState(false);

	useEffect(() => {
		const updateScroll = () => {
			const doc = document.documentElement;
			const maxScroll = doc.scrollHeight - window.innerHeight;
			const next =
				maxScroll <= 0
					? 0
					: Math.min(
							100,
							Math.max(0, Math.round((window.scrollY / maxScroll) * 100)),
						);
			setPercent(next);
			setPastHero(window.scrollY > window.innerHeight * 0.75);
		};

		updateScroll();
		window.addEventListener("scroll", updateScroll, { passive: true });
		window.addEventListener("resize", updateScroll, { passive: true });

		const footer = document.querySelector("footer");
		const observer = footer
			? new IntersectionObserver(
					([entry]) => setFooterVisible(entry.isIntersecting),
					{ threshold: 0 },
				)
			: null;
		if (footer && observer) observer.observe(footer);

		return () => {
			window.removeEventListener("scroll", updateScroll);
			window.removeEventListener("resize", updateScroll);
			observer?.disconnect();
		};
	}, []);

	const visible = pastHero && !footerVisible;
	const dashOffset = RING_CIRCUMFERENCE - (percent / 100) * RING_CIRCUMFERENCE;

	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					key="scroll-launcher"
					initial={{ opacity: 0, y: 16, scale: 0.92 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					exit={{ opacity: 0, y: 16, scale: 0.92 }}
					transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
					onMouseEnter={() => setHovered(true)}
					onMouseLeave={() => setHovered(false)}
					className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-2 sm:right-6 sm:bottom-6"
				>
					<span
						aria-hidden="true"
						className="hidden min-w-[88px] items-center justify-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-caption font-semibold tabular-nums text-[var(--accent-primary)] shadow-lg sm:inline-flex"
					>
						{hovered ? (
							<>
								<ArrowUp className="h-3 w-3" />
								Launch
							</>
						) : (
							`ALT ${percent}%`
						)}
					</span>

					<button
						type="button"
						onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
						onFocus={() => setHovered(true)}
						onBlur={() => setHovered(false)}
						aria-label={`Back to top, ${percent}% scrolled`}
						className="group relative flex h-12 w-12 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] md:h-14 md:w-14"
					>
						<span
							aria-hidden="true"
							style={{ backgroundColor: "var(--accent-glow)" }}
							className="pointer-events-none absolute -inset-1 rounded-full opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-90 group-focus-visible:opacity-90"
						/>
						<svg
							viewBox="0 0 56 56"
							aria-hidden="true"
							className="pointer-events-none absolute inset-0 h-full w-full"
						>
							<circle
								cx="28"
								cy="28"
								r="26.5"
								fill="var(--bg-surface)"
								fillOpacity="0.96"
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
								strokeDashoffset={dashOffset}
								transform="rotate(-90 28 28)"
								className="transition-[stroke-dashoffset] duration-150 ease-out"
							/>
						</svg>
						<Image
							src={PROFILE.brandLogoPath}
							width={28}
							height={28}
							alt=""
							className="relative h-6 w-6 object-contain brightness-125 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 md:h-7 md:w-7"
						/>
					</button>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
