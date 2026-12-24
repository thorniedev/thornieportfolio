"use client";

import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import { ArrowRight, Download, Layers, Mail, Sparkles } from "lucide-react";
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
		<MagicCard className="h-full p-6">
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

					<div className="theme-inner relative mt-4 flex flex-col items-center justify-center overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-5">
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
								<div className="mt-1.5 h-2 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-recessed)]">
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
							className="h-5 w-5 object-contain brightness-125"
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

					<div className="theme-inner mt-5 grid w-full grid-cols-2 gap-3 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-left text-xs">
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
	const banner = PROFILE.heroBanner;
	const [selectedDomainId, setSelectedDomainId] = useState(
		banner.domains[0].id,
	);

	const activeDomain =
		banner.domains.find((item) => item.id === selectedDomainId) ??
		banner.domains[0];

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

				<div className="control-card bg-control-grid relative mt-8 overflow-hidden">
					<div
						aria-hidden="true"
						style={{
							background:
								"radial-gradient(ellipse at 50% 44%, var(--accent-soft-strong) 0%, transparent 66%)",
						}}
						className="pointer-events-none absolute inset-0"
					/>

					<svg
						viewBox="0 0 1200 540"
						className="pointer-events-none absolute inset-0 h-full w-full"
						aria-hidden="true"
					>
						<g transform="rotate(-14 600 270)">
							<ellipse
								cx="600"
								cy="270"
								rx="430"
								ry="155"
								fill="none"
								stroke="var(--accent-primary)"
								strokeOpacity="0.22"
								strokeWidth="1.2"
							/>
							<ellipse
								cx="600"
								cy="270"
								rx="395"
								ry="135"
								fill="none"
								stroke="var(--accent-primary)"
								strokeOpacity="0.28"
								strokeWidth="1.1"
								strokeDasharray="6 8"
							/>
						</g>
						<circle
							cx="320"
							cy="146"
							r="4"
							fill="var(--accent-secondary)"
							fillOpacity="0.85"
						/>
						<circle
							cx="840"
							cy="112"
							r="4.5"
							fill="var(--accent-primary)"
							fillOpacity="0.85"
						/>
						<circle
							cx="192"
							cy="268"
							r="3"
							fill="var(--accent-primary)"
							fillOpacity="0.65"
						/>
						<circle
							cx="1045"
							cy="340"
							r="3.5"
							fill="var(--accent-secondary)"
							fillOpacity="0.75"
						/>
					</svg>

					<div
						aria-hidden="true"
						className="animate-float-slow pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 lg:flex"
					>
						<div className="relative flex h-12 w-12 items-center justify-center">
							<span
								style={{ backgroundColor: "var(--accent-glow)" }}
								className="absolute inset-0 rounded-full blur-lg"
							/>
							<Image
								src={PROFILE.brandLogoPath}
								width={38}
								height={38}
								alt=""
								className="relative z-10 h-9 w-9 object-contain brightness-125"
							/>
						</div>
					</div>

					<div className="relative z-10 px-5 pt-5 pb-8 sm:px-10 sm:pt-7 sm:pb-11">
						<div className="flex items-start justify-between gap-4">
							<div className="flex items-start gap-2.5">
								<span
									aria-hidden="true"
									className="mt-0.5 h-3.5 w-3.5 shrink-0 border-l-2 border-t-2 border-[var(--accent-primary)] opacity-75"
								/>
								<span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
									{banner.topLeftMeta}
								</span>
							</div>

							<div className="hidden items-start gap-2.5 sm:flex">
								<span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
									{banner.topRightMeta}
								</span>
								<span
									aria-hidden="true"
									className="mt-0.5 h-3.5 w-3.5 shrink-0 border-r-2 border-t-2 border-[var(--accent-primary)] opacity-75"
								/>
							</div>
						</div>

						<div className="mx-auto mt-6 flex max-w-4xl flex-col items-center text-center sm:mt-8">
							<div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card-hover)] bg-[var(--accent-soft)] px-4 py-1.5 shadow-[0_0_24px_var(--accent-soft)]">
								<Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
								<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-primary)] sm:text-xs">
									{banner.badge}
								</span>
							</div>

							<h1 className="mt-6 font-extrabold tracking-tight">
								<span className="block text-3xl text-[var(--text-primary)] sm:text-5xl lg:text-[56px] lg:leading-[1.12]">
									{banner.headlineName}
								</span>
								<span className="mt-1.5 block text-2xl text-[var(--text-secondary)] sm:text-5xl lg:text-[52px] lg:leading-[1.16]">
									{banner.headlineMiddlePrefix}{" "}
									<span className="font-mono text-[var(--accent-primary)] drop-shadow-[0_0_22px_var(--accent-glow)]">
										{banner.headlineCode}
									</span>{" "}
									{banner.headlineConnector}
								</span>
								<span className="mt-1.5 block text-3xl sm:text-5xl lg:text-[56px] lg:leading-[1.14]">
									<span className="font-mono text-[var(--accent-primary)] drop-shadow-[0_0_26px_var(--accent-glow)]">
										{banner.headlineScale}
									</span>
									<span className="text-[var(--text-secondary)]"> .</span>
								</span>
							</h1>

							<p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
								{banner.subtitle}
							</p>

							<div className="mt-7 flex flex-col items-center">
								<div
									role="tablist"
									aria-label="Core architecture domains"
									className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-recessed)]/90 p-1"
								>
									{banner.domains.map((domain) => {
										const isActive = domain.id === activeDomain.id;
										return (
											<button
												key={domain.id}
												type="button"
												role="tab"
												aria-selected={isActive}
												onClick={() => setSelectedDomainId(domain.id)}
												className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
													isActive
														? "border border-[var(--border-card-hover)] bg-[var(--accent-soft-strong)] text-[var(--accent-primary)] shadow-sm"
														: "border border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
												}`}
											>
												{domain.label}
											</button>
										);
									})}
								</div>

								<p
									role="tabpanel"
									className="mt-2.5 font-mono text-xs text-[var(--accent-primary)]"
								>
									{activeDomain.detail}
								</p>
							</div>

							<div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
								<a
									href="#projects"
									className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-on-primary)] shadow-[0_0_28px_var(--accent-glow)] transition-transform hover:-translate-y-0.5"
								>
									<Layers className="h-4 w-4" />
									<span>EXPLORE PROJECTS</span>
									<ArrowRight className="h-4 w-4" />
								</a>

								<button
									type="button"
									onClick={openCvModal}
									className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)]/85 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--accent-soft)]"
								>
									<Download className="h-4 w-4 text-[var(--accent-primary)]" />
									<span>PREVIEW RESUME</span>
								</button>

								<a
									href="#contact"
									className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)]/85 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--accent-soft)]"
								>
									<Mail className="h-4 w-4 text-[var(--accent-primary)]" />
									<span>OPEN COMMS</span>
								</a>
							</div>
						</div>

						<div
							aria-hidden="true"
							className="mt-6 flex items-end justify-between"
						>
							<span className="h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--accent-primary)] opacity-75" />
							<span className="h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--accent-primary)] opacity-75" />
						</div>
					</div>

					<div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] bg-[var(--bg-recessed)]/90 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] sm:px-10">
						<div className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
							<span
								className="animate-actuator-pulse h-2 w-2 rounded-full bg-[var(--status-up)]"
								aria-hidden="true"
							/>
							<span>{banner.availabilityStatus}</span>
						</div>

						<div className="text-[var(--text-muted)]">
							<span>FOCUS: </span>
							<strong className="font-semibold text-[var(--text-primary)]">
								{banner.focusPlan}
							</strong>
						</div>

						<div className="hidden text-[var(--text-muted)] lg:block">
							<span>ENGINEER: </span>
							<strong className="font-semibold text-[var(--text-primary)]">
								{banner.engineerPayload}
							</strong>
						</div>

						<div className="inline-flex items-center gap-2.5">
							<span className="text-[var(--text-muted)]">
								{banner.healthLabel}
							</span>
							<span className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--bg-chip)]">
								<span className="block h-full w-[96%] rounded-full bg-[var(--accent-primary)]" />
							</span>
							<span className="font-semibold text-[var(--accent-primary)]">
								{banner.healthValue}
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
