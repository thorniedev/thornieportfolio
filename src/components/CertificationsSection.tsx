"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Modal } from "@/src/components/ui/modal";
import { SectionHeader } from "@/src/components/ui/section-header";
import { type CertificationItem, PROFILE } from "@/src/data/profile";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";

export default function CertificationsSection() {
	const [inspected, setInspected] = useState<CertificationItem | null>(null);

	return (
		<section
			id="certifications"
			className="border-b border-[var(--border-card)] py-20 sm:py-24"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<SectionHeader
					index="04"
					eyebrow="Credentials"
					title="Certifications & programs"
					description="Software engineering credentials supported by MPTC, the CBRD Fund, and ISTAD Cambodia."
				/>

				<RevealGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
					{PROFILE.certifications.map((cert) => {
						const isVerified = cert.status === "VERIFIED";
						return (
							<RevealItem key={cert.id}>
								<TiltCard className="h-full" max={4}>
								<MagicCard className="h-full p-5 sm:p-6">
									<article className="flex h-full flex-col">
										<button
											type="button"
											onClick={() => setInspected(cert)}
											aria-label={`Inspect ${cert.title} certificate`}
											className="group/cert relative block aspect-[10/7] w-full overflow-hidden rounded-control border border-[var(--border-subtle)] bg-[var(--bg-recessed)]"
										>
											<Image
												src={cert.imagePath}
												width={1200}
												height={840}
												alt=""
												className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/cert:scale-[1.03]"
											/>
											<span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 group-hover/cert:opacity-100 group-focus-visible/cert:opacity-100">
												<span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface)] px-4 py-2 text-label font-semibold text-[var(--text-primary)] shadow-lg">
													<Maximize2 className="h-4 w-4 text-[var(--accent-primary)]" />
													Inspect certificate
												</span>
											</span>
										</button>

										<div className="mt-5 flex flex-wrap items-center justify-between gap-2">
											<Badge tone={isVerified ? "success" : "accent"} dot>
												{isVerified ? "Verified" : "In progress"}
											</Badge>
											<span className="text-caption text-[var(--text-muted)]">
												{cert.date}
											</span>
										</div>

										<h3 className="mt-3 text-h3 font-bold text-[var(--text-primary)]">
											{cert.title}
										</h3>
										<p className="mt-1 text-label text-[var(--text-muted)]">
											{cert.issuer}
										</p>
										<p className="mt-3 mb-5 text-body text-[var(--text-secondary)]">
											{cert.description}
										</p>

										<div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
											{cert.skills.map((skill) => (
												<Badge key={skill}>{skill}</Badge>
											))}
										</div>
									</article>
								</MagicCard>
								</TiltCard>
							</RevealItem>
						);
					})}
				</RevealGroup>
			</div>

			<Modal
				open={inspected !== null}
				onClose={() => setInspected(null)}
				labelledBy="cert-modal-title"
				className="max-w-4xl p-4 sm:p-6"
			>
				{inspected && (
					<div className="flex min-h-0 flex-col overflow-y-auto">
						<div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
							<div className="min-w-0">
								<p className="font-mono text-caption text-[var(--text-muted)]">
									{inspected.code}
								</p>
								<h2
									id="cert-modal-title"
									className="mt-1 text-h3 font-bold text-[var(--text-primary)]"
								>
									{inspected.title}
								</h2>
							</div>
							<Button
								variant="ghost"
								size="icon"
								onClick={() => setInspected(null)}
								aria-label="Close certificate preview"
								data-autofocus
							>
								<X className="h-5 w-5" />
							</Button>
						</div>

						<div className="mt-4 overflow-hidden rounded-control border border-[var(--border-subtle)] bg-[var(--bg-recessed)]">
							<Image
								src={inspected.imagePath}
								width={1200}
								height={840}
								alt={`${inspected.title} certificate`}
								className="h-auto w-full object-contain"
							/>
						</div>

						<div className="mt-4 flex flex-wrap items-center justify-between gap-3">
							<p className="text-label text-[var(--text-secondary)]">
								{inspected.issuer} · {inspected.date}
							</p>
							<div className="flex flex-wrap gap-2">
								{inspected.skills.map((skill) => (
									<Badge key={skill} tone="accent">
										{skill}
									</Badge>
								))}
							</div>
						</div>
					</div>
				)}
			</Modal>
		</section>
	);
}
