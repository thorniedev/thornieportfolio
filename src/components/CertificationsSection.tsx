"use client";

import { Eye, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { type CertificationItem, PROFILE } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";

export default function CertificationsSection() {
	const [inspectedCert, setInspectedCert] = useState<CertificationItem | null>(
		null,
	);

	useEffect(() => {
		if (!inspectedCert) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setInspectedCert(null);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [inspectedCert]);

	return (
		<section
			id="certifications"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<MotionReveal>
					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div>
							<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
								04 — VERIFIED CREDENTIALS
							</p>
							<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
								Certifications &amp; Programs
							</h2>
						</div>
						<p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
							Software engineering credentials supported by MPTC, CBRD Fund, and
							ISTAD Cambodia.
						</p>
					</div>

					<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
						{PROFILE.certifications.map((cert) => {
							const isVerified = cert.status === "VERIFIED";
							return (
								<MagicCard key={cert.id} className="p-6">
									<article className="flex h-full flex-col justify-between">
										<div>
											<div className="flex flex-wrap items-center justify-between gap-2">
												<span
													className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
														isVerified
															? "border-[var(--status-up-border)] bg-[var(--status-up-soft)] text-[var(--status-up)]"
															: "border-[var(--border-card)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
													}`}
												>
													<span
														className="h-1.5 w-1.5 rounded-full bg-current"
														aria-hidden="true"
													/>
													<span>{cert.status}</span>
												</span>

												<span className="font-mono text-xs text-[var(--text-muted)]">
													{cert.code}
												</span>
											</div>

											<div className="group relative mt-4 aspect-[10/7] w-full overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)]">
												<Image
													src={cert.imagePath}
													width={1200}
													height={840}
													alt={`${cert.title} certificate preview`}
													className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
												/>
												<div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
													<button
														type="button"
														onClick={() => setInspectedCert(cert)}
														className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-on-primary)] shadow-lg"
													>
														<Eye className="h-4 w-4" />
														<span>Inspect Certificate</span>
													</button>
												</div>
											</div>

											<div className="mt-4 flex items-center justify-between text-xs font-medium text-[var(--accent-primary)]">
												<span className="font-mono">{cert.date}</span>
												<button
													type="button"
													onClick={() => setInspectedCert(cert)}
													className="inline-flex items-center gap-1.5 hover:underline"
												>
													<Eye className="h-3.5 w-3.5" />
													<span>Inspect Certificate</span>
												</button>
											</div>

											<h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)]">
												{cert.title}
											</h3>
											<p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
												{cert.issuer}
											</p>
											<p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
												{cert.description}
											</p>
										</div>

										<div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
											<div className="flex flex-wrap gap-2">
												{cert.skills.map((skill) => (
													<span
														key={skill}
														className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
													>
														{skill}
													</span>
												))}
											</div>
										</div>
									</article>
								</MagicCard>
							);
						})}
					</div>
				</MotionReveal>
			</div>

			{inspectedCert && (
				<div
					role="dialog"
					aria-modal="true"
					aria-labelledby="cert-modal-title"
					onClick={() => setInspectedCert(null)}
					className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
				>
					<div
						onClick={(event) => event.stopPropagation()}
						className="control-card max-h-[92vh] w-full max-w-4xl overflow-y-auto p-5 sm:p-6"
					>
						<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
							<div>
								<p className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
									{inspectedCert.code} • {inspectedCert.date}
								</p>
								<h3
									id="cert-modal-title"
									className="mt-0.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl"
								>
									{inspectedCert.title}
								</h3>
							</div>

							<button
								type="button"
								aria-label="Close certificate preview modal"
								onClick={() => setInspectedCert(null)}
								className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-card-hover)]"
							>
								<span>ESC</span>
								<X className="h-4 w-4" />
							</button>
						</div>

						<div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)]">
							<Image
								src={inspectedCert.imagePath}
								width={1200}
								height={840}
								alt={`${inspectedCert.title} certificate`}
								className="h-auto w-full object-contain"
							/>
						</div>

						<div className="mt-4 flex flex-wrap items-center justify-between gap-3">
							<p className="text-xs text-[var(--text-muted)]">
								Issuer: {inspectedCert.issuer}
							</p>
							<div className="flex flex-wrap gap-1.5">
								{inspectedCert.skills.map((skill) => (
									<span
										key={skill}
										className="rounded-lg border border-[var(--border-card)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-primary)]"
									>
										{skill}
									</span>
								))}
							</div>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
