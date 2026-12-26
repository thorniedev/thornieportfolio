"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, Hand, Pause } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { FaGithub, FaLinkedinIn, FaTelegram } from "react-icons/fa6";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { OrbitingCircles } from "@/src/components/magicui/orbiting-circles";
import { Badge } from "@/src/components/ui/badge";
import { Button, ButtonLink } from "@/src/components/ui/button";
import { SectionHeader } from "@/src/components/ui/section-header";
import { useCvModal } from "@/src/context/CvModalContext";
import { type OrbitalTechNode, PROFILE } from "@/src/data/profile";
import { panelSwap } from "@/src/lib/motion";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";
import TechIcon from "./TechIcon";
import { TriCubeLogo3D } from "./three/TriCubeLogo3D";

const SPOKE_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const RING_RADII = [56, 98, 136, 172, 202];

function ToolTile({
	node,
	active,
	size,
	delay,
}: {
	node: OrbitalTechNode;
	active: boolean;
	size: "md" | "lg";
	delay: number;
}) {
	return (
		<span className="tool-tile block">
			<span
				data-active={active}
				className={`tool-tile-face ${size === "lg" ? "h-[52px] w-[52px]" : "h-12 w-12"}`}
				style={{ "--d": `${delay}s` } as CSSProperties}
			>
				<TechIcon icon={node.icon} className="h-6 w-6" />
			</span>
		</span>
	);
}

function OrbitalNodeTile({
	node,
	index,
	active,
	onSelect,
}: {
	node: OrbitalTechNode;
	index: number;
	active: boolean;
	onSelect: (target: OrbitalTechNode) => void;
}) {
	return (
		<button
			type="button"
			aria-label={node.name}
			aria-pressed={active}
			onMouseEnter={() => onSelect(node)}
			onFocus={() => onSelect(node)}
			onClick={() => onSelect(node)}
			className="group flex flex-col items-center gap-2 focus:outline-none"
		>
			<span className="transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110">
				<ToolTile node={node} active={active} size="lg" delay={index * -0.45} />
			</span>
			<span
				className={`whitespace-nowrap rounded-md border bg-[var(--bg-surface)] px-2 py-0.5 text-caption font-medium transition-colors ${
					active
						? "border-[var(--border-card-hover)] text-[var(--accent-primary)]"
						: "border-[var(--border-card)] text-[var(--text-secondary)]"
				}`}
			>
				{node.name}
			</span>
		</button>
	);
}

function TechInfoRow({
	node,
	total,
	held,
}: {
	node: OrbitalTechNode;
	total: number;
	held: boolean;
}) {
	return (
		<div
			aria-live="polite"
			className="flex w-full items-center justify-between gap-4 rounded-card border border-[var(--border-card)] bg-[var(--bg-surface)] px-4 py-3"
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.div key={node.name} {...panelSwap} className="min-w-0">
					<p className="text-label font-semibold text-[var(--accent-primary)]">
						{node.name}
					</p>
					<p className="mt-0.5 text-label text-[var(--text-secondary)]">
						{node.architectureRole}
					</p>
				</motion.div>
			</AnimatePresence>
			<span className="shrink-0 text-caption text-[var(--text-muted)]">
				{held ? "Paused" : `${total} tools`}
			</span>
		</div>
	);
}

function OrbitalTechBlock() {
	const nodes = PROFILE.orbitalNodes;
	const innerRing = nodes.filter((node) => node.ring === 1);
	const outerRing = nodes.filter((node) => node.ring === 2);
	const [held, setHeld] = useState(false);
	const [selected, setSelected] = useState<OrbitalTechNode>(nodes[0]);

	const holdHandlers = {
		onPointerDown: () => setHeld(true),
		onPointerUp: () => setHeld(false),
		onPointerLeave: () => setHeld(false),
		onPointerCancel: () => setHeld(false),
		onContextMenu: (event: React.MouseEvent) => event.preventDefault(),
	};

	return (
		<div className="flex h-full flex-col gap-4">
			<div className="flex items-center justify-between gap-3">
				<h3 className="text-label font-semibold text-[var(--text-primary)]">
					Tools I ship with
				</h3>
				<span
					className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption font-medium transition-colors ${
						held
							? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
							: "border-[var(--border-card)] text-[var(--text-muted)]"
					}`}
				>
					{held ? (
						<Pause className="h-3.5 w-3.5" />
					) : (
						<Hand className="h-3.5 w-3.5" />
					)}
					{held ? "Paused" : "Press and hold to pause"}
				</span>
			</div>

			<div
				{...holdHandlers}
				data-paused={held}
				className="relative overflow-hidden rounded-card border border-[var(--border-subtle)] bg-[var(--bg-recessed)] p-4 [touch-action:pan-y] md:hidden"
			>
				<span className="scan-sweep" aria-hidden="true" />
				<ul className="relative grid grid-cols-4 gap-x-2 gap-y-5">
					{nodes.map((node, idx) => {
						const active = selected.name === node.name;
						return (
							<li key={node.name}>
								<button
									type="button"
									aria-pressed={active}
									onClick={() => setSelected(node)}
									className="flex w-full flex-col items-center gap-2"
								>
									<ToolTile node={node} active={active} size="md" delay={idx * -0.45} />
									<span
										className={`w-full truncate text-center text-caption font-medium ${
											active
												? "text-[var(--accent-primary)]"
												: "text-[var(--text-secondary)]"
										}`}
									>
										{node.name}
									</span>
								</button>
							</li>
						);
					})}
				</ul>
			</div>

			<div
				{...holdHandlers}
				data-paused={held}
				className="relative hidden h-[470px] select-none items-center justify-center overflow-hidden md:flex"
			>
				<div
					aria-hidden="true"
					style={{
						background:
							"radial-gradient(circle, var(--accent-soft-strong) 0%, transparent 62%)",
					}}
					className="pointer-events-none absolute h-80 w-80 rounded-full blur-2xl"
				/>
				<div className="relative flex h-[440px] w-[440px] shrink-0 items-center justify-center">
					<span aria-hidden="true" className="orbit-radar inset-[4%]" />
					<span
						aria-hidden="true"
						className="scan-sweep rounded-full"
						style={{ inset: "4%" }}
					/>
					<svg
						viewBox="0 0 440 440"
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 h-full w-full"
					>
						{SPOKE_ANGLES.map((deg) => {
							const rad = (deg * Math.PI) / 180;
							return (
								<line
									key={deg}
									x1={220 + Math.cos(rad) * 42}
									y1={220 + Math.sin(rad) * 42}
									x2={220 + Math.cos(rad) * 204}
									y2={220 + Math.sin(rad) * 204}
									stroke="var(--border-card)"
									strokeOpacity="0.45"
								/>
							);
						})}
						{RING_RADII.map((r, idx) => (
							<circle
								key={r}
								cx="220"
								cy="220"
								r={r}
								fill="none"
								stroke="var(--border-card)"
								strokeOpacity={idx % 2 === 1 ? 0.8 : 0.4}
							/>
						))}
					</svg>

					<div className="relative z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-card-hover)] bg-[var(--bg-surface)] shadow-[0_0_32px_var(--accent-glow)]">
						<TriCubeLogo3D className="h-12 w-12" />
					</div>

					<OrbitingCircles
						path={false}
						iconSize={84}
						radius={98}
						duration={32}
						paused={held}
					>
						{innerRing.map((node, idx) => (
							<OrbitalNodeTile
								key={node.name}
								node={node}
								index={idx}
								active={selected.name === node.name}
								onSelect={setSelected}
							/>
						))}
					</OrbitingCircles>
					<OrbitingCircles
						path={false}
						iconSize={88}
						radius={172}
						duration={48}
						reverse
						paused={held}
					>
						{outerRing.map((node, idx) => (
							<OrbitalNodeTile
								key={node.name}
								node={node}
								index={idx + 4}
								active={selected.name === node.name}
								onSelect={setSelected}
							/>
						))}
					</OrbitingCircles>
				</div>
			</div>

			<TechInfoRow node={selected} total={nodes.length} held={held} />
		</div>
	);
}

export default function AboutSection() {
	const { openCvModal } = useCvModal();

	return (
		<section
			id="about"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
					<div className="lg:col-span-6">
						<SectionHeader
							index="01"
							eyebrow="About"
							title={PROFILE.about.heading}
						/>

						<RevealGroup className="mt-6 space-y-4">
							{PROFILE.about.paragraphs.map((paragraph) => (
								<RevealItem key={paragraph.slice(0, 32)}>
									<p className="text-body text-[var(--text-secondary)] sm:text-body-lg">
										{paragraph}
									</p>
								</RevealItem>
							))}
							<RevealItem className="flex flex-wrap gap-2 pt-2">
								{PROFILE.about.rolePills.map((role) => (
									<Badge key={role} tone="accent">
										{role}
									</Badge>
								))}
							</RevealItem>
							<RevealItem className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
								<Button onClick={openCvModal}>
									<FileText className="h-4 w-4" />
									View resume
								</Button>
								<ButtonLink
									href={PROFILE.github}
									target="_blank"
									rel="noopener noreferrer"
									variant="secondary"
									size="icon"
									aria-label="GitHub profile"
									className="h-11 w-11"
								>
									<FaGithub className="h-5 w-5" />
								</ButtonLink>
								<ButtonLink
									href={PROFILE.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									variant="secondary"
									size="icon"
									aria-label="LinkedIn profile"
									className="h-11 w-11"
								>
									<FaLinkedinIn className="h-5 w-5" />
								</ButtonLink>
								<ButtonLink
									href={PROFILE.telegram}
									target="_blank"
									rel="noopener noreferrer"
									variant="secondary"
									size="icon"
									aria-label="Telegram"
									className="h-11 w-11"
								>
									<FaTelegram className="h-5 w-5" />
								</ButtonLink>
							</RevealItem>
						</RevealGroup>
					</div>

					<RevealGroup className="lg:col-span-6">
						<RevealItem>
							<OrbitalTechBlock />
						</RevealItem>
					</RevealGroup>
				</div>

				<RevealGroup className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{PROFILE.about.pillars.map((pillar, index) => (
						<RevealItem key={pillar.id}>
							<TiltCard className="h-full" max={7}>
							<MagicCard className="h-full p-5">
								<p className="text-caption font-semibold tabular-nums text-[var(--accent-primary)]">
									0{index + 1}
								</p>
								<h3 className="mt-3 text-body-lg font-bold text-[var(--text-primary)]">
									{pillar.title}
								</h3>
								<p className="mt-1.5 text-label text-[var(--text-secondary)]">
									{pillar.subtitle}
								</p>
								<p className="mt-4 text-caption font-medium text-[var(--text-muted)]">
									{pillar.metric}
								</p>
							</MagicCard>
							</TiltCard>
						</RevealItem>
					))}
				</RevealGroup>
			</div>
		</section>
	);
}
