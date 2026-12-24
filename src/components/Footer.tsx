"use client";

import { ArrowUp, Check, Copy, FileText, Mail, Send } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { useCvModal } from "@/src/context/CvModalContext";
import { PROFILE } from "@/src/data/profile";

const QUICK_LINKS = [
	{ label: "About", href: "#about" },
	{ label: "Education", href: "#education" },
	{ label: "Skills", href: "#skills" },
	{ label: "Certifications", href: "#certifications" },
	{ label: "Projects", href: "#projects" },
	{ label: "Open Source", href: "#contributions" },
	{ label: "Contact", href: "#contact" },
] as const;

const formatPhnomPenhTime = (): string => {
	try {
		return new Intl.DateTimeFormat("en-GB", {
			timeZone: "Asia/Phnom_Penh",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false,
		}).format(new Date());
	} catch {
		return "12:00:00";
	}
};

export default function Footer() {
	const { openCvModal } = useCvModal();
	const [copied, setCopied] = useState(false);
	const [ictTime, setIctTime] = useState<string>("--:--:--");

	useEffect(() => {
		const updateClock = () => setIctTime(formatPhnomPenhTime());
		const immediate = window.setTimeout(updateClock, 0);
		const timer = window.setInterval(updateClock, 1000);
		return () => {
			window.clearTimeout(immediate);
			window.clearInterval(timer);
		};
	}, []);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			return;
		}
	};

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<footer className="border-t border-[var(--border-card)] bg-[var(--bg-status-strip)] pt-14 pb-10">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-10 md:grid-cols-12">
					<div className="md:col-span-5">
						<div className="flex items-center gap-3.5">
							<div className="relative">
								<span
									aria-hidden="true"
									style={{ backgroundColor: "var(--accent-glow)" }}
									className="pointer-events-none absolute -inset-1 rounded-full blur-md opacity-80"
								/>
								<Image
									src={PROFILE.avatarPath}
									width={44}
									height={44}
									alt={PROFILE.fullName}
									className="relative h-11 w-11 rounded-full border-2 border-[var(--accent-primary)] object-cover"
								/>
							</div>

							<span className="font-mono text-lg font-bold tracking-tight text-[var(--text-primary)]">
								{PROFILE.brandName}
								<span className="text-[var(--accent-primary)]">
									{PROFILE.brandTld}
								</span>
							</span>
						</div>

						<p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
							{PROFILE.footerBio}
						</p>

						<div className="mt-5 flex flex-wrap items-center gap-2.5">
							<span className="inline-flex items-center gap-2 rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--status-up)]">
								<span
									className="h-2 w-2 rounded-full bg-[var(--status-up)]"
									aria-hidden="true"
								/>
								<span>Available for roles</span>
							</span>

							<span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono text-xs text-[var(--text-muted)]">
								<span>PNH</span>
								<span>·</span>
								<span className="text-[var(--text-secondary)]">{ictTime}</span>
								<span>ICT</span>
							</span>
						</div>
					</div>

					<div className="md:col-span-3">
						<h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
							QUICK LINKS
						</h3>

						<ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium text-[var(--text-secondary)]">
							{QUICK_LINKS.map((link) => (
								<li key={link.href}>
									<a
										href={link.href}
										className="transition-colors hover:text-[var(--accent-primary)]"
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</div>

					<div className="md:col-span-4">
						<h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
							CONNECT
						</h3>

						<div className="mt-4 flex items-center gap-2.5">
							<a
								href={`mailto:${PROFILE.email}`}
								aria-label="Send email"
								className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--accent-primary)]"
							>
								<Mail className="h-4 w-4" />
							</a>
							<a
								href={PROFILE.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="LinkedIn profile"
								className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--accent-primary)]"
							>
								<FaLinkedinIn className="h-4 w-4" />
							</a>
							<a
								href={PROFILE.github}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="GitHub profile"
								className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--accent-primary)]"
							>
								<FaGithub className="h-4 w-4" />
							</a>
							<a
								href={PROFILE.telegram}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Telegram contact"
								className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--accent-primary)]"
							>
								<Send className="h-4 w-4" />
							</a>
						</div>

						<div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-3.5 py-2.5">
							<span className="truncate font-mono text-xs text-[var(--text-secondary)] sm:text-sm">
								{PROFILE.email}
							</span>
							<button
								type="button"
								onClick={copyEmail}
								aria-label="Copy email address"
								title="Copy email address"
								className="shrink-0 rounded-lg p-1 text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-soft)]"
							>
								{copied ? (
									<Check className="h-4 w-4 text-[var(--status-up)]" />
								) : (
									<Copy className="h-4 w-4" />
								)}
							</button>
						</div>

						<div className="mt-3 grid grid-cols-2 gap-2.5">
							<button
								type="button"
								onClick={openCvModal}
								className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--accent-soft)]"
							>
								<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
								<span>Resume / CV</span>
							</button>

							<button
								type="button"
								onClick={scrollToTop}
								className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--accent-soft)]"
							>
								<Image
									src={PROFILE.brandLogoPath}
									width={16}
									height={16}
									alt=""
									className="h-4 w-4 object-contain"
								/>
								<span>Launch</span>
							</button>
						</div>
					</div>
				</div>

				<div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
					<p>© 2026 {PROFILE.fullName}. All rights reserved.</p>

					<div className="flex flex-wrap items-center gap-4">
						<span className="inline-flex items-center gap-1.5 text-[var(--status-up)]">
							<span
								className="h-2 w-2 rounded-full bg-[var(--status-up)]"
								aria-hidden="true"
							/>
							<span>UPTIME 99.98%</span>
						</span>
						<span>Built with Next.js · TypeScript · Tailwind CSS</span>
						<button
							type="button"
							onClick={scrollToTop}
							className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-80"
						>
							<ArrowUp className="h-3.5 w-3.5" />
							<span>Top</span>
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
