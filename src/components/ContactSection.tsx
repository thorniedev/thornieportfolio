"use client";

import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { type ReactNode, useState } from "react";
import { FaGithub, FaLinkedinIn, FaTelegram } from "react-icons/fa6";
import { MagicCard } from "@/src/components/magicui/magic-card";
import { Button } from "@/src/components/ui/button";
import { SectionHeader } from "@/src/components/ui/section-header";
import { PROFILE, type SocialLink } from "@/src/data/profile";
import { DURATION, EASE_OUT } from "@/src/lib/motion";
import { RevealGroup, RevealItem, TiltCard } from "./MotionPrimitives";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const SOCIAL_ICONS: Record<SocialLink["id"], ReactNode> = {
	github: <FaGithub className="h-5 w-5" />,
	linkedin: <FaLinkedinIn className="h-5 w-5" />,
	telegram: <FaTelegram className="h-5 w-5" />,
	email: <Mail className="h-5 w-5" />,
};

const INPUT_CLASSES =
	"mt-2 h-11 w-full rounded-control border border-[var(--border-card)] bg-[var(--bg-recessed)] px-4 text-body text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft-strong)]";

type Feedback = { type: "success" | "error"; text: string } | null;

export default function ContactSection() {
	const [form, setForm] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});
	const [submitting, setSubmitting] = useState(false);
	const [feedback, setFeedback] = useState<Feedback>(null);

	const handleChange = (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = event.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const resetWithSuccess = () => {
		setFeedback({
			type: "success",
			text: "Message sent. Thank you for reaching out.",
		});
		setForm({ name: "", email: "", subject: "", message: "" });
	};

	const failWithFallback = () => {
		setFeedback({
			type: "error",
			text: `Could not send right now. Please email ${PROFILE.email} directly.`,
		});
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setFeedback(null);

		const name = form.name.trim();
		const email = form.email.trim();
		const subject =
			form.subject.trim() || `Portfolio inquiry from ${name || "a visitor"}`;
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
				if (!response.ok || !result.success) throw new Error("failed");
				resetWithSuccess();
			} catch {
				failWithFallback();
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
				resetWithSuccess();
			} catch {
				failWithFallback();
			} finally {
				setSubmitting(false);
			}
			return;
		}

		const body = encodeURIComponent(
			`Name: ${name}\nEmail: ${email}\n\n${message}`,
		);
		window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
		setFeedback({
			type: "success",
			text: `Opening your email app, addressed to ${PROFILE.email}.`,
		});
	};

	return (
		<section id="contact" className="pt-20 pb-28 sm:py-24">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<SectionHeader
					index="07"
					eyebrow="Contact"
					title="Get in touch"
					description="Open to software engineering, Spring microservices, and full-stack roles in Phnom Penh or with remote teams."
				/>

				<div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
					<RevealGroup className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1 lg:content-start">
						{PROFILE.socials.map((social) => {
							const isExternal = social.href.startsWith("http");
							return (
								<RevealItem key={social.id}>
									<TiltCard className="h-full" max={5}>
										<MagicCard className="h-full p-4">
											<a
												href={social.href}
												target={isExternal ? "_blank" : undefined}
												rel={isExternal ? "noopener noreferrer" : undefined}
												className="group flex h-full items-center gap-3"
											>
												<span className="icon-plate-3d flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-[var(--accent-primary)] group-hover:-translate-y-0.5">
													{SOCIAL_ICONS[social.id]}
												</span>
												<span className="min-w-0">
													<span className="block text-caption text-[var(--text-muted)]">
														{social.label}
													</span>
													<span className="block truncate text-label font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
														{social.handle}
													</span>
												</span>
											</a>
										</MagicCard>
									</TiltCard>
								</RevealItem>
							);
						})}
						<RevealItem className="col-span-2 lg:col-span-1">
							<TiltCard max={5}>
								<MagicCard className="p-4">
									<div className="flex items-center gap-3">
										<span className="icon-plate-3d flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-[var(--accent-primary)]">
											<MapPin className="h-5 w-5" />
										</span>
										<span>
											<span className="block text-caption text-[var(--text-muted)]">
												Location
											</span>
											<span className="block text-label font-semibold text-[var(--text-primary)]">
												{PROFILE.location} · ICT (UTC+7)
											</span>
										</span>
									</div>
								</MagicCard>
							</TiltCard>
						</RevealItem>
					</RevealGroup>

					<RevealGroup className="lg:col-span-7">
						<RevealItem>
							<TiltCard max={2}>
								<MagicCard className="p-5 sm:p-7">
								<h3 className="text-h3 font-bold text-[var(--text-primary)]">
									Send a message
								</h3>
								<p className="mt-1 text-label text-[var(--text-secondary)]">
									Goes straight to{" "}
									<a
										href={`mailto:${PROFILE.email}`}
										className="font-medium text-[var(--accent-primary)] hover:underline"
									>
										{PROFILE.email}
									</a>
								</p>

								<form onSubmit={handleSubmit} className="mt-6 space-y-5">
									<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
										<label className="block">
											<span className="text-label font-medium text-[var(--text-primary)]">
												Name
											</span>
											<input
												type="text"
												name="name"
												required
												autoComplete="name"
												value={form.name}
												onChange={handleChange}
												placeholder="Your name"
												className={INPUT_CLASSES}
											/>
										</label>
										<label className="block">
											<span className="text-label font-medium text-[var(--text-primary)]">
												Email
											</span>
											<input
												type="email"
												name="email"
												required
												autoComplete="email"
												value={form.email}
												onChange={handleChange}
												placeholder="you@company.com"
												className={INPUT_CLASSES}
											/>
										</label>
									</div>

									<label className="block">
										<span className="text-label font-medium text-[var(--text-primary)]">
											Subject{" "}
											<span className="font-normal text-[var(--text-muted)]">
												(optional)
											</span>
										</span>
										<input
											type="text"
											name="subject"
											value={form.subject}
											onChange={handleChange}
											placeholder="Role or project"
											className={INPUT_CLASSES}
										/>
									</label>

									<label className="block">
										<span className="text-label font-medium text-[var(--text-primary)]">
											Message
										</span>
										<textarea
											rows={5}
											name="message"
											required
											value={form.message}
											onChange={handleChange}
											placeholder="Tell me about your team or project"
											className={`${INPUT_CLASSES} h-auto resize-y py-3`}
										/>
									</label>

									<AnimatePresence initial={false}>
										{feedback && (
											<motion.p
												key={feedback.text}
												role="status"
												initial={{ opacity: 0, y: -4 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: -4 }}
												transition={{ duration: DURATION.ui, ease: EASE_OUT }}
												className={`rounded-control border px-4 py-3 text-label font-medium ${
													feedback.type === "success"
														? "border-[var(--status-up-border)] bg-[var(--status-up-soft)] text-[var(--status-up)]"
														: "border-rose-500/40 bg-rose-500/10 text-rose-400"
												}`}
											>
												{feedback.text}
											</motion.p>
										)}
									</AnimatePresence>

									<Button
										type="submit"
										size="lg"
										disabled={submitting}
										className="w-full sm:w-auto"
									>
										<Send className="h-4 w-4" />
										{submitting ? "Sending…" : "Send message"}
									</Button>
								</form>
								</MagicCard>
							</TiltCard>
						</RevealItem>
					</RevealGroup>
				</div>
			</div>
		</section>
	);
}
