"use client";

import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { RoleTextAnimate } from "@/src/components/magicui/role-text-animate";
import { Badge } from "@/src/components/ui/badge";
import { Button, ButtonLink } from "@/src/components/ui/button";
import { useCvModal } from "@/src/context/CvModalContext";
import { PROFILE } from "@/src/data/profile";
import { EASE_OUT } from "@/src/lib/motion";
import { BootTerminal } from "./hero/BootTerminal";
import { EngineerPassCard } from "./hero/EngineerPassCard";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";
import TechIcon from "./TechIcon";
import { TrafficMeshScene } from "./three/TrafficMeshScene";
import { TriCubeLogo3D } from "./three/TriCubeLogo3D";

function CardHeader({
	title,
	badge,
}: {
	title: string;
	badge: string;
}) {
	return (
		<div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
			<div className="flex items-center gap-2.5">
				<span className="relative flex h-2.5 w-2.5">
					<span className="animate-actuator-pulse absolute inset-0 rounded-full bg-[var(--status-up)]" />
					<span className="relative h-2.5 w-2.5 rounded-full bg-[var(--status-up)]" />
				</span>
				<h2 className="text-label font-semibold text-[var(--text-primary)]">
					{title}
				</h2>
			</div>
			<Badge tone="success">{badge}</Badge>
		</div>
	);
}

export default function HeroDashboard() {
	const { openCvModal } = useCvModal();
	const banner = PROFILE.heroBanner;

	return (
		<section
			aria-labelledby="hero-title"
			className="relative border-b border-[var(--border-card)]"
		>
			<div className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-[var(--border-subtle)]">
				<div
					aria-hidden="true"
					style={{ backgroundImage: "var(--hero-radial)" }}
					className="pointer-events-none absolute inset-0"
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%]"
					style={{ perspective: "700px" }}
				>
					<div className="hero-floor" />
				</div>

				<div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
					<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
						<RevealGroup immediate stagger={0.08} className="min-w-0 lg:col-span-7">
							<RevealItem>
								<span className="hero-badge-3d inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
									<span className="relative flex h-2 w-2">
										<span className="animate-actuator-pulse absolute inset-0 rounded-full bg-[var(--status-up)]" />
										<span className="relative h-2 w-2 rounded-full bg-[var(--status-up)]" />
									</span>
									{banner.availability}
								</span>
							</RevealItem>

							<RevealItem>
								<h1 id="hero-title" className="mt-4 flex flex-col gap-1">
									<span className="hero-name-3d block">{banner.firstName}</span>
									<span className="hero-name-3d hero-name-3d-accent block">
										{banner.lastName}
									</span>
								</h1>
							</RevealItem>

							<RevealItem className="mt-5">
								<RoleTextAnimate roles={banner.animatedRoles} />
							</RevealItem>

							<RevealItem>
								<p className="mt-5 max-w-2xl text-body text-[var(--text-secondary)] sm:text-body-lg">
									I build{" "}
									<strong className="font-semibold text-[var(--text-primary)]">
										scalable, resilient systems
									</strong>
									, from{" "}
									<strong className="font-semibold text-[var(--text-primary)]">
										Java 25, Spring Boot 4, and FastAPI
									</strong>{" "}
									microservices to{" "}
									<strong className="font-semibold text-[var(--text-primary)]">
										Kafka &amp; Debezium CDC
									</strong>{" "}
									pipelines,{" "}
									<strong className="font-semibold text-[var(--text-primary)]">
										Next.js 16
									</strong>{" "}
									interfaces, and the{" "}
									<strong className="font-semibold text-[var(--text-primary)]">
										Docker, Terraform, Ansible &amp; AWS
									</strong>{" "}
									workflows that ship them.
								</p>
							</RevealItem>

							<RevealItem className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
								<ButtonLink href="#projects" size="lg" className="w-full sm:w-auto">
									Explore projects
									<ArrowRight className="h-4 w-4" />
								</ButtonLink>
								<Button
									variant="secondary"
									size="lg"
									onClick={openCvModal}
									className="w-full sm:w-auto"
								>
									<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
									Preview resume
								</Button>
								<ButtonLink
									href="#contact"
									variant="ghost"
									size="lg"
									className="w-full sm:w-auto"
								>
									<Mail className="h-4 w-4" />
									Contact me
								</ButtonLink>
							</RevealItem>
						</RevealGroup>

						<MotionConfig reducedMotion="user">
							<motion.div
								initial={{ opacity: 0, scale: 0.85, rotateY: -25 }}
								animate={{ opacity: 1, scale: 1, rotateY: 0 }}
								transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.3 }}
								className="lg:col-span-5"
							>
								<TriCubeLogo3D
									interactive
									rings
									showLabels
									className="mx-auto h-72 w-72 sm:h-80 sm:w-80 lg:h-[400px] lg:w-[400px] xl:h-[420px] xl:w-[420px]"
								/>
							</motion.div>
						</MotionConfig>
					</div>
				</div>
			</div>

			<div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
				<RevealGroup
					stagger={0.12}
					className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
				>
					<RevealItem className="min-w-0 md:col-span-2 lg:col-span-4">
						<TiltCard className="h-full" max={4}>
							<MagicCard
								className="h-full p-6"
								innerClassName="flex h-full flex-col justify-between"
							>
								<CardHeader title="Service mesh" badge="Live traffic" />
								<div className="mt-4">
									<TrafficMeshScene />
								</div>
							</MagicCard>
						</TiltCard>
					</RevealItem>

					<RevealItem className="min-w-0 lg:col-span-4">
						<EngineerPassCard />
					</RevealItem>

					<RevealItem className="flex min-w-0 flex-col gap-4 lg:col-span-4">
						<TiltCard className="flex flex-1 flex-col" max={3.5}>
							<BootTerminal />
						</TiltCard>
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							{PROFILE.heroHighlights.map((item) => (
								<TiltCard key={item.label} className="h-full" max={6}>
									<MagicCard className="h-full p-4">
										<div className="flex items-start gap-3">
											<span className="tool-tile shrink-0">
												<span className="tool-tile-face h-10 w-10 !rounded-xl">
													<TechIcon icon={item.icon} className="h-5 w-5" />
												</span>
											</span>
											<div className="min-w-0">
												<p className="text-caption text-[var(--text-muted)]">
													{item.label}
												</p>
												<p className="mt-0.5 text-label font-bold text-[var(--accent-primary)]">
													{item.value}
												</p>
												<p className="mt-0.5 text-caption text-[var(--text-secondary)]">
													{item.meta}
												</p>
											</div>
										</div>
									</MagicCard>
								</TiltCard>
							))}
						</div>
					</RevealItem>
				</RevealGroup>
			</div>
		</section>
	);
}
