"use client";

import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { BorderBeam } from "@/src/components/magicui/border-beam";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Terminal } from "@/src/components/magicui/terminal";
import { useCvModal } from "@/src/context/CvModalContext";
import { PROFILE } from "@/src/data/profile";

function ServiceMeshCard() {
	const mesh = PROFILE.serviceMeshTelemetry;

	return (
		<MagicCard className="p-6 h-full">
			<div className="flex h-full flex-col justify-between">
				<div>
					<div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
						<div className="flex items-center gap-2.5">
							<span
								className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]"
								aria-hidden="true"
							/>
							<span className="text-sm font-semibold text-[var(--text-primary)]">
								{mesh.title}
							</span>
						</div>
						<span className="rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--status-up)]">
							Online
						</span>
					</div>

					<div className="relative mt-4 flex flex-col items-center justify-center overflow-hidden theme-inner border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-5">
						<svg
							viewBox="0 0 240 132"
							className="h-32 w-full max-w-[240px]"
							role="img"
							aria-label="Spring Microservices service mesh pinned to Phnom Penh"
						>
							<circle
								cx="120"
								cy="66"
								r="54"
								fill="none"
								stroke="var(--border-card)"
								strokeWidth="1"
								strokeDasharray="4 4"
							/>
							<circle
								cx="120"
								cy="66"
								r="36"
								fill="none"
								stroke="var(--border-card)"
								strokeWidth="1"
							/>
							<circle
								cx="120"
								cy="66"
								r="18"
								fill="var(--accent-soft)"
								stroke="var(--accent-primary)"
								strokeWidth="1"
							/>
							<line
								x1="120"
								y1="66"
								x2="78"
								y2="34"
								stroke="var(--accent-primary)"
								strokeWidth="1.4"
								strokeOpacity="0.7"
							/>
							<line
								x1="120"
								y1="66"
								x2="166"
								y2="38"
								stroke="var(--accent-primary)"
								strokeWidth="1.4"
								strokeOpacity="0.7"
							/>
							<line
								x1="120"
								y1="66"
								x2="158"
								y2="98"
								stroke="var(--accent-secondary)"
								strokeWidth="1.4"
								strokeOpacity="0.7"
							/>
							<line
								x1="120"
								y1="66"
								x2="76"
								y2="94"
								stroke="var(--accent-secondary)"
								strokeWidth="1.4"
								strokeOpacity="0.7"
							/>
							<circle cx="78" cy="34" r="4.5" fill="var(--accent-primary)" />
							<circle cx="166" cy="38" r="4.5" fill="var(--accent-primary)" />
							<circle cx="158" cy="98" r="4.5" fill="var(--accent-secondary)" />
							<circle cx="76" cy="94" r="4.5" fill="var(--accent-secondary)" />
							<circle cx="120" cy="66" r="6" fill="var(--status-up)" />
						</svg>

						<p className="mt-2 text-center font-mono text-xs text-[var(--text-secondary)]">
							{mesh.locationPin}
						</p>
					</div>

					<div className="mt-5 space-y-3.5">
						{mesh.metrics.map((metric) => (
							<div key={metric.label}>
								<div className="flex items-center justify-between text-xs sm:text-sm">
									<span className="font-medium text-[var(--text-secondary)]">
										{metric.label}
									</span>
									<span className="font-mono font-semibold text-[var(--accent-primary)]">
										{metric.value}
									</span>
								</div>
								<div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)] border border-[var(--border-subtle)]">
									<motion.div
										initial={{ scaleX: 0 }}
										animate={{ scaleX: metric.percent / 100 }}
										transition={{ duration: 0.9, ease: "easeOut" }}
										style={{ transformOrigin: "left" }}
										className="h-full w-full rounded-full bg-[var(--accent-primary)]"
									/>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
					{mesh.footer.map((item) => (
						<div key={item.key}>
							<span className="block text-[var(--text-muted)]">{item.key}</span>
							<span className="mt-0.5 block font-mono font-semibold text-[var(--text-primary)]">
								{item.value}
							</span>
						</div>
					))}
				</div>
			</div>
		</MagicCard>
	);
}

function EngineerPassCard() {
	const prefersReducedMotion = useReducedMotion();
	const cardRef = useRef<HTMLDivElement>(null);

	const mouseX = useMotionValue(0.5);
	const mouseY = useMotionValue(0.5);

	const springX = useSpring(mouseX, { stiffness: 200, damping: 22 });
	const springY = useSpring(mouseY, { stiffness: 200, damping: 22 });

	const rotateX = useTransform(springY, [0, 1], [9, -9]);
	const rotateY = useTransform(springX, [0, 1], [-9, 9]);
	const sheenX = useTransform(springX, [0, 1], [0, 100]);
	const sheenY = useTransform(springY, [0, 1], [0, 100]);

	const holographicSheen = useMotionTemplate`radial-gradient(360px circle at ${sheenX}% ${sheenY}%, var(--accent-glow), transparent 65%)`;

	const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
		if (prefersReducedMotion || !cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		mouseX.set((event.clientX - rect.left) / rect.width);
		mouseY.set((event.clientY - rect.top) / rect.height);
	};

	const handleMouseLeave = () => {
		mouseX.set(0.5);
		mouseY.set(0.5);
	};

	return (
		<div
			style={{ perspective: 1200 }}
			className="flex h-full items-stretch justify-center"
		>
			<motion.div
				ref={cardRef}
				onMouseMove={handleMouseMove}
				onMouseLeave={handleMouseLeave}
				style={{
					rotateX,
					rotateY,
					transformStyle: "preserve-3d",
				}}
				className="control-card relative flex w-full flex-col justify-between overflow-hidden p-6 will-change-transform"
			>
				<BorderBeam size={220} duration={14} />

				<motion.div
					aria-hidden="true"
					style={{ background: holographicSheen }}
					className="pointer-events-none absolute inset-0 opacity-60 transition-opacity"
				/>

				<div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
					<div className="flex items-center gap-2">
						<Image
							src={PROFILE.brandLogoPath}
							width={20}
							height={20}
							alt=""
							className="h-5 w-5 object-contain"
						/>
						<span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
							ENGINEER PASS
						</span>
					</div>
					<span className="font-mono text-xs text-[var(--text-muted)]">
						{PROFILE.brandDomain}
					</span>
				</div>

				<div className="relative z-10 my-6 flex flex-col items-center text-center">
					<div className="relative">
						<div
							className="absolute -inset-2 rounded-2xl opacity-50 blur-md"
							style={{ backgroundColor: "var(--accent-glow)" }}
							aria-hidden="true"
						/>
						<div className="relative h-28 w-28 overflow-hidden rounded-2xl border-2 border-[var(--accent-primary)] bg-[var(--bg-elevated)] shadow-lg sm:h-32 sm:w-32">
							<Image
								src={PROFILE.avatarPath}
								width={160}
								height={160}
								priority
								alt={`${PROFILE.fullName} - ${PROFILE.role}`}
								className="h-full w-full object-cover"
							/>
						</div>
					</div>

					<p className="mt-5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
						{PROFILE.fullName}
					</p>

					<span className="mt-2 inline-flex max-w-full items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--accent-soft)] px-3.5 py-1 text-center text-xs font-medium text-[var(--accent-primary)]">
						{PROFILE.passRole}
					</span>

					<div className="mt-5 grid w-full grid-cols-2 gap-3 theme-inner border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-left text-xs">
						<div>
							<span className="block text-[var(--text-muted)]">Focus</span>
							<span className="mt-0.5 block font-semibold text-[var(--text-primary)]">
								Distributed Systems
							</span>
						</div>
						<div>
							<span className="block text-[var(--text-muted)]">Base</span>
							<span className="mt-0.5 block font-semibold text-[var(--text-primary)]">
								Phnom Penh, KH
							</span>
						</div>
					</div>
				</div>

				<div className="relative z-10 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs">
					<span className="text-[var(--text-muted)]">Credential ID</span>
					<span className="font-mono font-semibold text-[var(--accent-primary)]">
						{PROFILE.passId}
					</span>
				</div>
			</motion.div>
		</div>
	);
}

function SpringBootTerminalColumn() {
	const prefersReducedMotion = useReducedMotion();
	const lines = PROFILE.terminalBootLines;
	const [visibleCount, setVisibleCount] = useState(1);

	useEffect(() => {
		if (prefersReducedMotion) {
			const immediate = window.setTimeout(
				() => setVisibleCount(lines.length),
				0,
			);
			return () => window.clearTimeout(immediate);
		}
		const interval = window.setInterval(() => {
			setVisibleCount((prev) => (prev < lines.length ? prev + 1 : prev));
		}, 650);
		return () => window.clearInterval(interval);
	}, [lines.length, prefersReducedMotion]);

	return (
		<div className="flex h-full flex-col justify-between gap-4">
			<Terminal
				title="spring-boot-4.1 · bootRun"
				className="flex-1"
				rightSlot={
					<button
						type="button"
						onClick={() => setVisibleCount(1)}
						aria-label="Replay Spring Boot startup sequence"
						className="font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
					>
						Replay
					</button>
				}
			>
				<div className="space-y-3">
					{lines.slice(0, visibleCount).map((entry) => (
						<div key={entry.prompt} className="space-y-0.5">
							<p className="text-[var(--text-muted)]">{entry.prompt}</p>
							<p
								className={
									entry.tone === "health"
										? "font-semibold text-[var(--status-up)]"
										: entry.tone === "accent"
											? "font-medium text-[var(--accent-primary)]"
											: "text-[var(--text-primary)]"
								}
							>
								{entry.output}
							</p>
						</div>
					))}
					<div className="flex items-center gap-1.5 pt-1 text-[var(--accent-primary)]">
						<span>$</span>
						<span
							className="inline-block h-4 w-2 animate-pulse bg-[var(--accent-primary)]"
							aria-hidden="true"
						/>
					</div>
				</div>
			</Terminal>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{PROFILE.heroCompactMetrics.map((card) => (
					<MagicCard key={card.label} className="p-4">
						<p className="text-xs font-medium text-[var(--text-muted)]">
							{card.label}
						</p>
						<p className="mt-1 text-sm font-bold text-[var(--accent-primary)]">
							{card.value}
						</p>
						<p className="mt-1 text-xs text-[var(--text-secondary)]">
							{card.meta}
						</p>
					</MagicCard>
				))}
			</div>
		</div>
	);
}

export default function HeroDashboard() {
	const { openCvModal } = useCvModal();
	const [selectedDomainId, setSelectedDomainId] = useState(
		PROFILE.heroBanner.domains[0].id,
	);

	const activeDomain =
		PROFILE.heroBanner.domains.find((item) => item.id === selectedDomainId) ??
		PROFILE.heroBanner.domains[0];

	return (
		<section
			aria-label="Portfolio overview"
			className="relative overflow-hidden border-b border-[var(--border-card)] bg-control-grid"
		>
			<div
				className="pointer-events-none absolute inset-0"
				style={{ backgroundImage: "var(--hero-radial)" }}
				aria-hidden="true"
			/>

			<div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
				<div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
					<div className="lg:col-span-4">
						<ServiceMeshCard />
					</div>
					<div className="lg:col-span-4">
						<EngineerPassCard />
					</div>
					<div className="lg:col-span-4">
						<SpringBootTerminalColumn />
					</div>
				</div>

				<MagicCard className="bg-blueprint-dots mt-8 p-6 sm:p-10">
					<div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
						<div className="max-w-3xl">
							<div className="inline-flex items-center gap-2 rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-3.5 py-1.5">
								<span
									className="h-2 w-2 rounded-full bg-[var(--status-up)]"
									aria-hidden="true"
								/>
								<span className="text-xs font-semibold text-[var(--status-up)]">
									{PROFILE.heroBanner.badge}
								</span>
							</div>

							<h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[50px] lg:leading-[1.15]">
								{PROFILE.heroBanner.headlinePrefix}{" "}
								<span className="text-[var(--accent-primary)]">
									{PROFILE.heroBanner.headlineCode}
								</span>{" "}
								{PROFILE.heroBanner.headlineConnector}{" "}
								<span className="underline decoration-[var(--accent-primary)] decoration-2 underline-offset-8">
									{PROFILE.heroBanner.headlineScale}
								</span>
							</h1>

							<div
								role="tablist"
								aria-label="Core architecture domains"
								className="mt-6 flex flex-wrap items-center gap-2.5"
							>
								{PROFILE.heroBanner.domains.map((domain) => {
									const isActive = domain.id === activeDomain.id;
									return (
										<button
											key={domain.id}
											type="button"
											role="tab"
											aria-selected={isActive}
											onClick={() => setSelectedDomainId(domain.id)}
											className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
												isActive
													? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]"
													: "border-[var(--border-card)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]"
											}`}
										>
											{domain.label}
										</button>
									);
								})}
							</div>

							<p
								role="tabpanel"
								className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]"
							>
								{activeDomain.detail}
							</p>
						</div>

						<div className="flex flex-wrap items-center gap-3 shrink-0">
							<a
								href="#projects"
								className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-on-primary)] transition-opacity hover:opacity-90"
							>
								<span>Explore Projects</span>
								<ArrowRight className="h-4 w-4" />
							</a>
							<button
								type="button"
								onClick={openCvModal}
								className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--accent-soft)]"
							>
								<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
								<span>Preview CV</span>
							</button>
							<a
								href="#contact"
								className="inline-flex items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]"
							>
								Contact Me
							</a>
						</div>
					</div>
				</MagicCard>
			</div>
		</section>
	);
}
