"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
	AnimatedThemeToggler,
	ThemePresetSelector,
} from "@/src/components/magicui/animated-theme-toggler";
import { Button, ButtonLink } from "@/src/components/ui/button";
import { useFocusTrap } from "@/src/components/ui/modal";
import { useCvModal } from "@/src/context/CvModalContext";
import { PROFILE } from "@/src/data/profile";
import { DURATION, EASE_OUT } from "@/src/lib/motion";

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
	const menuRef = useRef<HTMLDivElement>(null);
	const closeMenu = useCallback(() => setMobileOpen(false), []);

	useFocusTrap(menuRef, mobileOpen, closeMenu);

	useEffect(() => {
		if (!mobileOpen) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onResize = () => {
			if (window.innerWidth >= 1280) setMobileOpen(false);
		};
		window.addEventListener("resize", onResize);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("resize", onResize);
		};
	}, [mobileOpen]);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-[var(--border-card)] bg-[var(--bg-glass)] backdrop-blur-xl">
			<nav
				aria-label="Primary"
				className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
			>
				<Link
					href="/"
					onClick={closeMenu}
					aria-label={`${PROFILE.fullName} — Home`}
					className="group flex shrink-0 items-center gap-2.5"
				>
					<span className="flex h-8 w-8 items-center justify-center transition-transform duration-200 group-hover:scale-105">
						<Image
							src={PROFILE.brandLogoPath}
							width={32}
							height={32}
							alt=""
							className="h-8 w-8 object-contain"
						/>
					</span>
					<span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
						{PROFILE.brandName}
						<span className="text-[var(--accent-primary)]">
							{PROFILE.brandTld}
						</span>
					</span>
				</Link>

				<ul className="hidden items-center gap-6 xl:flex 2xl:gap-7">
					{NAV_ITEMS.map((item) => (
						<li key={item.id}>
							<a
								href={`#${item.id}`}
								className="whitespace-nowrap text-label font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
							>
								{item.label}
							</a>
						</li>
					))}
				</ul>

				<div className="flex shrink-0 items-center gap-2">
					<div className="hidden items-center gap-2 md:flex">
						<ThemePresetSelector variant="dropdown" />
						<AnimatedThemeToggler />
						<Button variant="secondary" size="sm" onClick={openCvModal}>
							<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
							CV
						</Button>
						<ButtonLink href="#contact" size="sm">
							Let&apos;s talk
						</ButtonLink>
					</div>

					<AnimatedThemeToggler className="h-10 w-10 md:hidden" />

					<Button
						variant="secondary"
						size="icon"
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
						aria-expanded={mobileOpen}
						aria-controls="mobile-menu"
						onClick={() => setMobileOpen((prev) => !prev)}
						className="xl:hidden"
					>
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={mobileOpen ? "close" : "open"}
								initial={{ opacity: 0, rotate: -45 }}
								animate={{ opacity: 1, rotate: 0 }}
								exit={{ opacity: 0, rotate: 45 }}
								transition={{ duration: DURATION.ui, ease: EASE_OUT }}
								className="flex"
							>
								{mobileOpen ? (
									<X className="h-5 w-5" />
								) : (
									<Menu className="h-5 w-5" />
								)}
							</motion.span>
						</AnimatePresence>
					</Button>
				</div>
			</nav>

			<AnimatePresence>
				{mobileOpen && (
					<>
						<motion.div
							key="menu-backdrop"
							aria-hidden="true"
							onClick={closeMenu}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: DURATION.ui }}
							className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/50 backdrop-blur-sm xl:hidden"
						/>
						<motion.div
							key="menu-panel"
							id="mobile-menu"
							ref={menuRef}
							initial={{ opacity: 0, y: -8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
							className="absolute inset-x-0 top-16 z-50 border-b border-[var(--border-card)] bg-[var(--bg-canvas)] px-4 pt-4 pb-5 shadow-2xl xl:hidden"
						>
							<ul className="grid grid-cols-2 gap-2">
								{NAV_ITEMS.map((item, index) => (
									<motion.li
										key={item.id}
										initial={{ opacity: 0, y: -6 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{
											duration: DURATION.ui,
											ease: EASE_OUT,
											delay: 0.03 * index,
										}}
									>
										<a
											href={`#${item.id}`}
											onClick={closeMenu}
											className="flex h-12 items-center rounded-control border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-label font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
										>
											{item.label}
										</a>
									</motion.li>
								))}
							</ul>

							<div className="mt-4 rounded-control border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 md:hidden">
								<span className="mb-2.5 block text-caption font-semibold text-[var(--text-secondary)]">
									Theme &amp; Typography
								</span>
								<ThemePresetSelector variant="grid" />
							</div>

							<div className="mt-4 grid grid-cols-2 gap-2 md:hidden">
								<Button
									variant="secondary"
									onClick={() => {
										closeMenu();
										openCvModal();
									}}
								>
									<FileText className="h-4 w-4 text-[var(--accent-primary)]" />
									Preview CV
								</Button>
								<ButtonLink href="#contact" onClick={closeMenu}>
									Let&apos;s talk
								</ButtonLink>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</header>
	);
}
