"use client";

import { FileText, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
	AnimatedThemeToggler,
	SpringThemeSelector,
} from "@/src/components/magicui/animated-theme-toggler";
import { useCvModal } from "@/src/context/CvModalContext";
import { PROFILE } from "@/src/data/profile";

const NAV_ITEMS = [
	{ id: "about", label: "About" },
	{ id: "education", label: "Education" },
	{ id: "skills", label: "Skills" },
	{ id: "certifications", label: "Certifications" },
	{ id: "projects", label: "Projects" },
	{ id: "contact", label: "Contact" },
] as const;

export default function Navbar() {
	const { openCvModal } = useCvModal();
	const [mobileOpen, setMobileOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-[var(--border-card)] bg-[var(--bg-glass)] backdrop-blur-xl">
			<nav
				aria-label="Primary navigation"
				className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
			>
				<Link
					href="/"
					onClick={() => setMobileOpen(false)}
					className="group flex items-center gap-2.5 shrink-0"
				>
					<span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] p-1.5 transition-transform duration-200 group-hover:scale-105">
						<Image
							src={PROFILE.brandLogoPath}
							width={28}
							height={28}
							alt={`${PROFILE.brandPrimary} microservices logo`}
							className="h-6 w-6 object-contain brightness-125"
						/>
					</span>
					<span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
						{PROFILE.brandName}
						<span className="text-[var(--accent-primary)]">
							{PROFILE.brandTld}
						</span>
					</span>
				</Link>

				<ul className="hidden items-center gap-6 xl:gap-7 lg:flex">
					{NAV_ITEMS.map((item) => (
						<li key={item.id}>
							<a
								href={`#${item.id}`}
								className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
							>
								{item.label}
							</a>
						</li>
					))}
				</ul>

				<div className="hidden items-center gap-2 md:flex">
					<SpringThemeSelector />
					<AnimatedThemeToggler />

					<button
						type="button"
						onClick={openCvModal}
						className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)] hover:bg-[var(--bg-elevated)]"
					>
						<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
						<span>CV</span>
					</button>

					<a
						href="#contact"
						className="inline-flex h-9 items-center justify-center rounded-xl bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--accent-on-primary)] transition-opacity hover:opacity-90"
					>
						Let&apos;s Talk
					</a>
				</div>

				<div className="flex items-center gap-2 md:hidden">
					<AnimatedThemeToggler />

					<button
						type="button"
						aria-label={
							mobileOpen ? "Close navigation menu" : "Open navigation menu"
						}
						aria-expanded={mobileOpen}
						aria-controls="mobile-control-menu"
						onClick={() => setMobileOpen((prev) => !prev)}
						className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
					>
						{mobileOpen ? (
							<X className="h-4 w-4" />
						) : (
							<Menu className="h-4 w-4" />
						)}
					</button>
				</div>
			</nav>

			{mobileOpen && (
				<div
					id="mobile-control-menu"
					className="border-t border-[var(--border-card)] bg-[var(--bg-canvas)] px-4 py-4 md:hidden"
				>
					<div className="mb-3 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
						<span className="text-xs font-semibold text-[var(--text-secondary)]">
							Theme Palette
						</span>
						<SpringThemeSelector />
					</div>

					<ul className="grid grid-cols-2 gap-2">
						{NAV_ITEMS.map((item) => (
							<li key={item.id}>
								<a
									href={`#${item.id}`}
									onClick={() => setMobileOpen(false)}
									className="block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
								>
									{item.label}
								</a>
							</li>
						))}
					</ul>
					<div className="mt-3 flex items-center gap-2.5 border-t border-[var(--border-subtle)] pt-3">
						<button
							type="button"
							onClick={() => {
								setMobileOpen(false);
								openCvModal();
							}}
							className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-surface)] py-2.5 text-sm font-medium text-[var(--text-primary)]"
						>
							<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
							<span>Preview CV</span>
						</button>
						<a
							href="#contact"
							onClick={() => setMobileOpen(false)}
							className="inline-flex flex-1 items-center justify-center rounded-xl bg-[var(--accent-primary)] py-2.5 text-sm font-semibold text-[var(--accent-on-primary)]"
						>
							Let&apos;s Talk
						</a>
					</div>
				</div>
			)}
		</header>
	);
}
