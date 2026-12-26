import type { CSSProperties } from "react";
import TechIcon from "@/src/components/TechIcon";
import type { TechIconKey } from "@/src/data/profile";

interface FloatingNode {
	icon: TechIconKey;
	top: string;
	left: string;
	size: string;
	iconSize: string;
	opacity: string;
	dur: string;
	delay: string;
	driftX: string;
	driftY: string;
	tiltZ: string;
	desktopOnly?: boolean;
}

const FLOATING_NODES: readonly FloatingNode[] = [
	{ icon: "springboot", top: "7%", left: "1.5%", size: "h-12 w-12", iconSize: "h-6 w-6", opacity: "opacity-[0.32]", dur: "26s", delay: "0s", driftX: "10px", driftY: "-18px", tiltZ: "-6deg" },
	{ icon: "kafka", top: "14%", left: "94.5%", size: "h-12 w-12", iconSize: "h-6 w-6", opacity: "opacity-[0.32]", dur: "30s", delay: "-4s", driftX: "-10px", driftY: "-16px", tiltZ: "8deg" },
	{ icon: "python", top: "24%", left: "3%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.28]", dur: "24s", delay: "-9s", driftX: "8px", driftY: "-14px", tiltZ: "5deg", desktopOnly: true },
	{ icon: "fastapi", top: "28%", left: "93.5%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.28]", dur: "32s", delay: "-13s", driftX: "-8px", driftY: "16px", tiltZ: "-7deg", desktopOnly: true },
	{ icon: "java", top: "36%", left: "26%", size: "h-10 w-10", iconSize: "h-5 w-5", opacity: "opacity-[0.16]", dur: "34s", delay: "-6s", driftX: "8px", driftY: "-12px", tiltZ: "4deg", desktopOnly: true },
	{ icon: "docker", top: "42%", left: "1.8%", size: "h-12 w-12", iconSize: "h-6 w-6", opacity: "opacity-[0.3]", dur: "28s", delay: "-2s", driftX: "10px", driftY: "-16px", tiltZ: "-5deg" },
	{ icon: "terraform", top: "46%", left: "95%", size: "h-12 w-12", iconSize: "h-6 w-6", opacity: "opacity-[0.3]", dur: "29s", delay: "-11s", driftX: "-10px", driftY: "-18px", tiltZ: "7deg" },
	{ icon: "ansible", top: "53%", left: "73%", size: "h-10 w-10", iconSize: "h-5 w-5", opacity: "opacity-[0.16]", dur: "36s", delay: "-17s", driftX: "-8px", driftY: "14px", tiltZ: "-4deg", desktopOnly: true },
	{ icon: "aws", top: "61%", left: "2.4%", size: "h-12 w-12", iconSize: "h-6 w-6", opacity: "opacity-[0.28]", dur: "27s", delay: "-15s", driftX: "8px", driftY: "-16px", tiltZ: "6deg", desktopOnly: true },
	{ icon: "postgresql", top: "66%", left: "94%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.28]", dur: "25s", delay: "-7s", driftX: "-10px", driftY: "14px", tiltZ: "-6deg" },
	{ icon: "redis", top: "73%", left: "34%", size: "h-10 w-10", iconSize: "h-5 w-5", opacity: "opacity-[0.15]", dur: "33s", delay: "-20s", driftX: "8px", driftY: "-12px", tiltZ: "8deg", desktopOnly: true },
	{ icon: "vault", top: "79%", left: "2%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.28]", dur: "31s", delay: "-5s", driftX: "10px", driftY: "-14px", tiltZ: "-8deg" },
	{ icon: "consul", top: "82%", left: "94.5%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.28]", dur: "23s", delay: "-12s", driftX: "-8px", driftY: "-16px", tiltZ: "5deg", desktopOnly: true },
	{ icon: "elasticsearch", top: "88%", left: "3.5%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.26]", dur: "28s", delay: "-8s", driftX: "8px", driftY: "12px", tiltZ: "6deg", desktopOnly: true },
	{ icon: "nextjs", top: "13%", left: "47%", size: "h-10 w-10", iconSize: "h-5 w-5", opacity: "opacity-[0.14]", dur: "35s", delay: "-14s", driftX: "-8px", driftY: "-14px", tiltZ: "-5deg", desktopOnly: true },
	{ icon: "githubactions", top: "91%", left: "93.5%", size: "h-11 w-11", iconSize: "h-5 w-5", opacity: "opacity-[0.28]", dur: "26s", delay: "-3s", driftX: "-10px", driftY: "-14px", tiltZ: "-7deg" },
];

export default function AmbientTechBackground() {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
		>
			<div className="bg-blueprint-dots absolute inset-0 opacity-90" />

			<div
				className="absolute left-[-8%] top-[-8%] h-[42vw] max-h-[560px] w-[42vw] max-w-[560px] rounded-full blur-3xl"
				style={{
					background:
						"radial-gradient(circle, var(--accent-soft-strong) 0%, transparent 70%)",
				}}
			/>
			<div
				className="absolute right-[-10%] top-[36%] h-[44vw] max-h-[600px] w-[44vw] max-w-[600px] rounded-full blur-3xl"
				style={{
					background:
						"radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)",
				}}
			/>
			<div
				className="absolute bottom-[-12%] left-[18%] h-[38vw] max-h-[520px] w-[38vw] max-w-[520px] rounded-full blur-3xl"
				style={{
					background:
						"radial-gradient(circle, var(--accent-soft-strong) 0%, transparent 72%)",
				}}
			/>

			<svg
				viewBox="0 0 1440 900"
				preserveAspectRatio="xMidYMid slice"
				fill="none"
				className="hidden h-full w-full opacity-[0.42] md:block"
			>
				<path
					d="M 40 0 L 40 240 L 120 320 L 120 620 L 60 680 L 60 900"
					stroke="var(--grid-line)"
					strokeWidth="1.5"
				/>
				<path
					d="M 40 0 L 40 240 L 120 320 L 120 620 L 60 680 L 60 900"
					stroke="var(--accent-primary)"
					strokeWidth="1.8"
					strokeOpacity="0.82"
					className="ambient-trace-pulse"
					style={{ "--trace-dur": "10s" } as CSSProperties}
				/>
				<path
					d="M 1400 0 L 1400 180 L 1320 260 L 1320 580 L 1380 640 L 1380 900"
					stroke="var(--grid-line)"
					strokeWidth="1.5"
				/>
				<path
					d="M 1400 0 L 1400 180 L 1320 260 L 1320 580 L 1380 640 L 1380 900"
					stroke="var(--accent-secondary)"
					strokeWidth="1.8"
					strokeOpacity="0.82"
					className="ambient-trace-pulse"
					style={{ "--trace-dur": "12s" } as CSSProperties}
				/>
			</svg>

			{FLOATING_NODES.map((node) => (
				<div
					key={`${node.icon}-${node.top}`}
					className={`ambient-tech-float absolute items-center justify-center rounded-2xl border border-[var(--border-card-hover)] bg-[var(--bg-surface)]/90 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)] backdrop-blur-[2px] ${node.size} ${node.opacity} ${node.desktopOnly ? "hidden md:flex" : "flex"}`}
					style={
						{
							top: node.top,
							left: node.left,
							"--float-dur": node.dur,
							"--float-delay": node.delay,
							"--drift-x": node.driftX,
							"--drift-y": node.driftY,
							"--tilt-z": node.tiltZ,
						} as CSSProperties
					}
				>
					<TechIcon icon={node.icon} className={node.iconSize} />
				</div>
			))}
		</div>
	);
}
