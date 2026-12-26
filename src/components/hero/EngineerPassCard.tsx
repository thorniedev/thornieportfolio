"use client";

import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import { RotateCcw } from "lucide-react";
import Image from "next/image";
import { type MouseEvent, useRef, useState } from "react";
import { Badge } from "@/src/components/ui/badge";
import { PROFILE } from "@/src/data/profile";
import { EASE_OUT } from "@/src/lib/motion";
import { TriCubeLogo3D } from "../three/TriCubeLogo3D";

const BARS = PROFILE.passId
	.split("")
	.flatMap((char, idx) => {
		const code = char.charCodeAt(0);
		return [1 + (code % 3), 1 + ((code + idx) % 2), 2 + ((code * 7 + idx) % 3)];
	})
	.slice(0, 30);

const QR_CELLS = Array.from({ length: 81 }, (_, idx) => {
	const row = Math.floor(idx / 9);
	const col = idx % 9;
	const finder =
		(row < 3 && col < 3) || (row < 3 && col > 5) || (row > 5 && col < 3);
	if (finder) return !(row % 6 === 1 && col % 6 === 1);
	const seed = PROFILE.passId.charCodeAt(idx % PROFILE.passId.length);
	return (seed * (idx + 3)) % 5 < 2;
});

const STACK = PROFILE.platformLayers.flatMap((layer) =>
	layer.tools.slice(0, 3).map((tool) => tool.name),
);

export function EngineerPassCard() {
	const prefersReducedMotion = useReducedMotion();
	const cardRef = useRef<HTMLDivElement>(null);
	const [flipped, setFlipped] = useState(false);

	const mouseX = useMotionValue(0.5);
	const mouseY = useMotionValue(0.5);
	const springX = useSpring(mouseX, { stiffness: 160, damping: 20 });
	const springY = useSpring(mouseY, { stiffness: 160, damping: 20 });
	const rotateX = useTransform(springY, [0, 1], [8, -8]);
	const rotateY = useTransform(springX, [0, 1], [-10, 10]);
	const sheenX = useTransform(springX, [0, 1], [0, 100]);
	const sheenY = useTransform(springY, [0, 1], [0, 100]);
	const sheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, var(--accent-glow), transparent 60%)`;
	const foilAngle = useTransform(springX, [0, 1], [100, 160]);
	const foil = useMotionTemplate`linear-gradient(${foilAngle}deg, transparent 30%, rgba(255,255,255,0.10) 45%, rgba(109,179,63,0.18) 50%, rgba(56,189,248,0.12) 55%, transparent 70%)`;

	const handleMove = (event: MouseEvent<HTMLDivElement>) => {
		if (prefersReducedMotion || !cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		mouseX.set((event.clientX - rect.left) / rect.width);
		mouseY.set((event.clientY - rect.top) / rect.height);
	};

	const handleLeave = () => {
		mouseX.set(0.5);
		mouseY.set(0.5);
	};

	const flipButton = (label: string) => (
		<button
			type="button"
			onClick={(event) => {
				event.stopPropagation();
				setFlipped((value) => !value);
			}}
			aria-label={label}
			className="relative z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--accent-primary)]"
		>
			<RotateCcw className="h-4 w-4" />
		</button>
	);

	return (
		<div className="card-float h-full" style={{ perspective: "1400px" }}>
			<motion.div
				ref={cardRef}
				onMouseMove={handleMove}
				onMouseLeave={handleLeave}
				style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
				className="relative h-full"
			>
				<motion.div
					animate={{ rotateY: flipped ? 180 : 0 }}
					transition={{ duration: 0.8, ease: EASE_OUT }}
					onClick={() => setFlipped((value) => !value)}
					className="relative h-full cursor-pointer [transform-style:preserve-3d]"
				>
					<div
						inert={flipped}
						className="control-card relative flex h-full flex-col overflow-hidden p-6 [backface-visibility:hidden]"
					>
						<motion.div
							aria-hidden="true"
							style={{ background: sheen }}
							className="pointer-events-none absolute inset-0 opacity-80"
						/>
						<motion.div
							aria-hidden="true"
							style={{ background: foil }}
							className="pointer-events-none absolute inset-0"
						/>

						<div className="relative z-10 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
							<div className="flex items-center gap-2.5">
								<Image
									src={PROFILE.brandMarkPath}
									width={28}
									height={28}
									alt=""
									className="h-7 w-7 object-contain"
								/>
								<div>
									<p className="text-caption font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
										Engineer pass
									</p>
									<p className="text-caption text-[var(--text-muted)]">
										{PROFILE.brandDomain}
									</p>
								</div>
							</div>
							{flipButton("Show back of engineer pass")}
						</div>

						<div className="relative z-10 flex flex-1 flex-col items-center justify-center py-6 text-center">
							<div className="relative overflow-hidden rounded-[1.35rem] p-[3px] shadow-[0_0_32px_var(--accent-glow)]">
								<span
									aria-hidden="true"
									className="mesh-spin absolute -inset-1/2"
									style={{
										background:
											"conic-gradient(from 0deg, var(--accent-primary), transparent 30%, var(--accent-secondary) 55%, transparent 80%, var(--accent-primary))",
										animationDuration: "6s",
									}}
								/>
								<div className="relative h-32 w-32 overflow-hidden rounded-[1.2rem] bg-[var(--bg-elevated)]">
									<Image
										src={PROFILE.avatarPath}
										width={256}
										height={256}
										priority
										alt={`Portrait of ${PROFILE.fullName}`}
										className="h-full w-full object-cover"
									/>
								</div>
							</div>
							<p className="mt-5 text-h3 font-bold text-[var(--text-primary)]">
								{PROFILE.fullName}
							</p>
							<Badge tone="accent" className="mt-2">
								{PROFILE.passRole}
							</Badge>
							<dl className="mt-5 grid w-full grid-cols-2 gap-3 rounded-control bg-[var(--bg-elevated)] p-3.5 text-left">
								<div>
									<dt className="text-caption text-[var(--text-muted)]">Focus</dt>
									<dd className="text-label font-semibold text-[var(--text-primary)]">
										Distributed systems
									</dd>
								</div>
								<div>
									<dt className="text-caption text-[var(--text-muted)]">Base</dt>
									<dd className="text-label font-semibold text-[var(--text-primary)]">
										Phnom Penh, KH
									</dd>
								</div>
							</dl>
						</div>

						<div className="relative z-10 border-t border-[var(--border-subtle)] pt-4">
							<div className="relative flex h-9 items-end gap-[2px] overflow-hidden rounded-md bg-[var(--bg-elevated)] px-2 py-1.5">
								{BARS.map((width, idx) => (
									<span
										key={`${width}-${idx}`}
										className="h-full rounded-[1px] bg-[var(--text-primary)] opacity-80"
										style={{ width: `${width}px` }}
									/>
								))}
								<span aria-hidden="true" className="pass-laser" />
							</div>
							<div className="mt-2 flex items-center justify-between text-caption">
								<span className="text-[var(--text-muted)]">Credential ID</span>
								<span className="font-mono font-semibold text-[var(--accent-primary)]">
									{PROFILE.passId}
								</span>
							</div>
						</div>
					</div>

					<div
						inert={!flipped}
						className="control-card absolute inset-0 flex flex-col overflow-hidden p-6 [backface-visibility:hidden]"
						style={{ transform: "rotateY(180deg)" }}
					>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0"
							style={{
								background:
									"radial-gradient(circle at 50% 30%, var(--accent-soft-strong), transparent 60%)",
							}}
						/>
						<div className="relative z-10 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
							<p className="text-caption font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
								Signature stack
							</p>
							{flipButton("Show front of engineer pass")}
						</div>
						<div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 py-6">
							<div className="card-float flex items-center justify-center rounded-3xl border border-[var(--border-card)] bg-[var(--bg-elevated)] p-2 shadow-[0_0_40px_var(--accent-glow)]">
								<TriCubeLogo3D className="h-36 w-36" />
							</div>
							<div className="flex flex-wrap justify-center gap-2">
								{STACK.map((name) => (
									<Badge key={name} tone="accent">
										{name}
									</Badge>
								))}
							</div>
						</div>
						<div className="relative z-10 flex items-end justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
							<div>
								<p className="text-label font-semibold text-[var(--text-primary)]">
									{PROFILE.fullName}
								</p>
								<p className="text-caption text-[var(--text-muted)]">
									{PROFILE.email}
								</p>
							</div>
							<div className="grid shrink-0 grid-cols-9 gap-[2px] rounded-md bg-white p-1.5">
								{QR_CELLS.map((filled, idx) => (
									<span
										key={idx}
										className={`h-[5px] w-[5px] ${filled ? "bg-slate-900" : "bg-transparent"}`}
									/>
								))}
							</div>
						</div>
					</div>
				</motion.div>
			</motion.div>
		</div>
	);
}
