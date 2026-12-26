"use client";

import { ArrowUp, Check, Copy, FileText, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaTelegram } from "react-icons/fa6";
import { Button, ButtonLink } from "@/src/components/ui/button";
import { useCvModal } from "@/src/context/CvModalContext";
import { PROFILE } from "@/src/data/profile";

const QUICK_LINKS = [
	{ label: "About", href: "#about" },
	{ label: "Education", href: "#education" },
	{ label: "Skills", href: "#skills" },
	{ label: "Certifications", href: "#certifications" },
	{ label: "Projects", href: "#projects" },
	{ label: "Open source", href: "#contributions" },
	{ label: "Contact", href: "#contact" },
] as const;

const SOCIALS = [
	{ label: "Email", href: `mailto:${PROFILE.email}`, icon: Mail, external: false },
	{ label: "LinkedIn", href: PROFILE.linkedin, icon: FaLinkedinIn, external: true },
	{ label: "GitHub", href: PROFILE.github, icon: FaGithub, external: true },
	{ label: "Telegram", href: PROFILE.telegram, icon: FaTelegram, external: true },
] as const;

const formatPhnomPenhTime = () => {
	try {
		return new Intl.DateTimeFormat("en-GB", {
			timeZone: "Asia/Phnom_Penh",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		}).format(new Date());
	} catch {
		return "--:--";
	}
};

export default function Footer() {
	const { openCvModal } = useCvModal();
	const [copied, setCopied] = useState(false);
	const [localTime, setLocalTime] = useState("--:--");

	useEffect(() => {
		const update = () => setLocalTime(formatPhnomPenhTime());
		const immediate = window.setTimeout(update, 0);
		const timer = window.setInterval(update, 30_000);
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

	return (
		<footer className="border-t border-[var(--border-card)] bg-[var(--bg-status-strip)] pt-14 pb-10">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-10 md:grid-cols-12">
					<div className="md:col-span-5">
						<div className="flex items-center gap-3">
							<Image
								src={PROFILE.avatarPath}
								width={88}
								height={88}
								alt=""
								className="h-11 w-11 rounded-full border-2 border-[var(--accent-primary)] object-cover"
							/>
							<span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
								{PROFILE.brandName}
								<span className="text-[var(--accent-primary)]">
									{PROFILE.brandTld}
								</span>
							</span>
						</div>
						<p className="mt-4 max-w-md text-body text-[var(--text-secondary)]">
							{PROFILE.footerBio}
						</p>
						<div className="mt-5 flex flex-wrap items-center gap-2.5">
							<span className="inline-flex items-center gap-2 rounded-full border border-[var(--status-up-border)] bg-[var(--status-up-soft)] px-3 py-1 text-caption font-medium text-[var(--status-up)]">
								<span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
								Available for roles
							</span>
							<span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-surface)] px-3 py-1 text-caption text-[var(--text-muted)]">
								Phnom Penh
								<span className="font-medium tabular-nums text-[var(--text-secondary)]">
									{localTime}
								</span>
								ICT
							</span>
						</div>
					</div>

					<nav aria-label="Footer" className="md:col-span-3">
						<h2 className="text-label font-semibold text-[var(--text-primary)]">
							Quick links
						</h2>
						<ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
							{QUICK_LINKS.map((link) => (
								<li key={link.href}>
									<a
										href={link.href}
										className="inline-flex min-h-[36px] items-center text-label text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div className="md:col-span-4">
						<h2 className="text-label font-semibold text-[var(--text-primary)]">
							Connect
						</h2>
						<div className="mt-4 flex items-center gap-2">
							{SOCIALS.map(({ label, href, icon: Icon, external }) => (
								<ButtonLink
									key={label}
									href={href}
									target={external ? "_blank" : undefined}
									rel={external ? "noopener noreferrer" : undefined}
									aria-label={label}
									variant="secondary"
									size="icon"
									className="h-11 w-11"
								>
									<Icon className="h-4 w-4" />
								</ButtonLink>
							))}
						</div>

						<div className="mt-4 flex items-center justify-between gap-2 rounded-control border border-[var(--border-card)] bg-[var(--bg-surface)] py-1 pr-1 pl-4">
							<span className="truncate text-label text-[var(--text-secondary)]">
								{PROFILE.email}
							</span>
							<Button
								variant="ghost"
								size="icon"
								onClick={copyEmail}
								aria-label={copied ? "Email copied" : "Copy email address"}
							>
								{copied ? (
									<Check className="h-4 w-4 text-[var(--status-up)]" />
								) : (
									<Copy className="h-4 w-4" />
								)}
							</Button>
						</div>

						<Button
							variant="secondary"
							onClick={openCvModal}
							className="mt-3 w-full"
						>
							<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
							Resume / CV
						</Button>
					</div>
				</div>

				<div className="mt-12 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-caption text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
					<p>© 2026 {PROFILE.fullName}. All rights reserved.</p>
					<div className="flex items-center gap-4">
						<p>Built with Next.js, TypeScript and Tailwind CSS</p>
						<button
							type="button"
							onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
							className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-80"
						>
							<ArrowUp className="h-3.5 w-3.5" />
							Back to top
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
