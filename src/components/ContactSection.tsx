"use client";

import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { useState } from "react";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { ShimmerButton } from "@/src/components/magicui/shimmer-button";
import { PROFILE } from "@/src/data/profile";
import { MotionReveal } from "./MotionPrimitives";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export default function ContactSection() {
	const [form, setForm] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});
	const [submitting, setSubmitting] = useState(false);
	const [feedback, setFeedback] = useState<{
		type: "success" | "error";
		text: string;
	} | null>(null);

	const handleChange = (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = event.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setFeedback(null);

		const name = form.name.trim();
		const email = form.email.trim();
		const subject =
			form.subject.trim() || `Portfolio Inquiry from ${name || "Visitor"}`;
		const message = form.message.trim();

		if (!name || !email || !message) {
			setFeedback({
				type: "error",
				text: "Please enter your name, email, and message.",
			});
			return;
		}

		if (WEB3FORMS_ACCESS_KEY) {
			setSubmitting(true);
			try {
				const response = await fetch("https://api.web3forms.com/submit", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
					},
					body: JSON.stringify({
						access_key: WEB3FORMS_ACCESS_KEY,
						name,
						email,
						subject,
						message,
						from_name: PROFILE.brandDomain,
					}),
				});
				const result = (await response.json()) as { success?: boolean };
				if (response.ok && result.success) {
					setFeedback({
						type: "success",
						text: "Message sent. Thank you for reaching out.",
					});
					setForm({ name: "", email: "", subject: "", message: "" });
				} else {
					throw new Error("Submission failed");
				}
			} catch {
				setFeedback({
					type: "error",
					text: `Could not send message right now. Please email ${PROFILE.email} directly.`,
				});
			} finally {
				setSubmitting(false);
			}
			return;
		}

		if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
			setSubmitting(true);
			try {
				await emailjs.send(
					EMAILJS_SERVICE_ID,
					EMAILJS_TEMPLATE_ID,
					{
						from_name: name,
						to_name: PROFILE.fullName,
						from_email: email,
						to_email: PROFILE.email,
						message: `[${subject}]\n\n${message}`,
					},
					EMAILJS_PUBLIC_KEY,
				);
				setFeedback({
					type: "success",
					text: "Message sent. Thank you for reaching out.",
				});
				setForm({ name: "", email: "", subject: "", message: "" });
			} catch {
				setFeedback({
					type: "error",
					text: `Could not send message right now. Please email ${PROFILE.email} directly.`,
				});
			} finally {
				setSubmitting(false);
			}
			return;
		}

		const encodedSubject = encodeURIComponent(subject);
		const encodedBody = encodeURIComponent(
			`Name: ${name}\nEmail: ${email}\n\n${message}`,
		);
		window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
		setFeedback({
			type: "success",
			text: `Opening your email client addressed to ${PROFILE.email}.`,
		});
	};

	return (
		<section id="contact" className="py-20 sm:py-24">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<MotionReveal>
					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div>
							<p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
								06 — CONTACT
							</p>
							<h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
								Get in Touch
							</h2>
						</div>
						<p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
							Open to Software Engineering, Spring Microservices, and Full-Stack
							opportunities in Phnom Penh or remote teams.
						</p>
					</div>

					<div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
						<div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
							{PROFILE.socials.map((social) => {
								const isExternal = social.href.startsWith("http");
								return (
									<a
										key={social.id}
										href={social.href}
										target={isExternal ? "_blank" : undefined}
										rel={isExternal ? "noopener noreferrer" : undefined}
										className="block"
									>
										<MagicCard className="p-4">
											<div className="flex items-center justify-between">
												<div>
													<p className="text-xs font-medium text-[var(--text-muted)]">
														{social.label}
													</p>
													<p className="mt-1 font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
														{social.handle}
													</p>
												</div>
												<span
													className="font-mono text-sm text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5"
													aria-hidden="true"
												>
													↗
												</span>
											</div>
										</MagicCard>
									</a>
								);
							})}

							<MagicCard className="p-4">
								<p className="text-xs font-medium text-[var(--text-muted)]">
									Location
								</p>
								<p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
									{PROFILE.location}
								</p>
								<p className="mt-0.5 font-mono text-xs text-[var(--accent-primary)]">
									{PROFILE.coordinates}
								</p>
							</MagicCard>
						</div>

						<MagicCard className="lg:col-span-7 overflow-hidden">
							<div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3.5">
								<div className="flex items-center gap-1.5" aria-hidden="true">
									<span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
									<span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
									<span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
								</div>
								<span className="font-mono text-xs text-[var(--text-secondary)]">
									contact@chanthorndev.site
								</span>
								<span className="font-mono text-xs font-medium text-[var(--status-up)]">
									ONLINE
								</span>
							</div>

							<form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<label className="block">
										<span className="text-xs font-semibold text-[var(--text-secondary)]">
											Name *
										</span>
										<input
											type="text"
											name="name"
											required
											value={form.name}
											onChange={handleChange}
											placeholder="Your name"
											className="mt-1.5 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
										/>
									</label>

									<label className="block">
										<span className="text-xs font-semibold text-[var(--text-secondary)]">
											Email *
										</span>
										<input
											type="email"
											name="email"
											required
											value={form.email}
											onChange={handleChange}
											placeholder="you@example.com"
											className="mt-1.5 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
										/>
									</label>
								</div>

								<label className="block">
									<span className="text-xs font-semibold text-[var(--text-secondary)]">
										Subject
									</span>
									<input
										type="text"
										name="subject"
										value={form.subject}
										onChange={handleChange}
										placeholder="Role or project inquiry"
										className="mt-1.5 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
									/>
								</label>

								<label className="block">
									<span className="text-xs font-semibold text-[var(--text-secondary)]">
										Message *
									</span>
									<textarea
										rows={5}
										name="message"
										required
										value={form.message}
										onChange={handleChange}
										placeholder="Tell me about your team or project..."
										className="mt-1.5 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
									/>
								</label>

								{feedback && (
									<p
										role="status"
										className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
											feedback.type === "success"
												? "border-[var(--status-up-border)] bg-[var(--status-up-soft)] text-[var(--status-up)]"
												: "border-rose-500/40 bg-rose-500/10 text-rose-400"
										}`}
									>
										{feedback.text}
									</p>
								)}

								<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
									<span className="text-xs text-[var(--text-muted)]">
										Email:{" "}
										<a
											href={`mailto:${PROFILE.email}`}
											className="font-mono text-[var(--accent-primary)] hover:underline"
										>
											{PROFILE.email}
										</a>
									</span>

									<ShimmerButton type="submit" disabled={submitting}>
										<Send className="h-4 w-4" />
										<span>{submitting ? "Sending..." : "Send Message"}</span>
									</ShimmerButton>
								</div>
							</form>
						</MagicCard>
					</div>
				</MotionReveal>
			</div>
		</section>
	);
}
