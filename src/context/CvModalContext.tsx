"use client";

import { Download, ExternalLink, FileText, X } from "lucide-react";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useState,
} from "react";
import { PROFILE } from "@/src/data/profile";

interface CvModalContextValue {
	openCvModal: () => void;
	closeCvModal: () => void;
}

const CvModalContext = createContext<CvModalContextValue>({
	openCvModal: () => undefined,
	closeCvModal: () => undefined,
});

export function CvModalProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(false);

	const openCvModal = useCallback(() => setIsOpen(true), []);
	const closeCvModal = useCallback(() => setIsOpen(false), []);

	useEffect(() => {
		if (!isOpen) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsOpen(false);
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen]);

	return (
		<CvModalContext.Provider value={{ openCvModal, closeCvModal }}>
			{children}

			{isOpen && (
				<div
					role="dialog"
					aria-modal="true"
					aria-labelledby="cv-preview-modal-title"
					onClick={closeCvModal}
					className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
				>
					<div
						onClick={(event) => event.stopPropagation()}
						className="control-card flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden p-4 sm:p-6"
					>
						<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
							<div className="flex items-center gap-3">
								<span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
									<FileText className="h-5 w-5" />
								</span>
								<div>
									<p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
										CURRICULUM VITAE • PDF PREVIEW
									</p>
									<h3
										id="cv-preview-modal-title"
										className="text-lg font-bold text-[var(--text-primary)] sm:text-xl"
									>
										{PROFILE.fullName} — Resume
									</h3>
								</div>
							</div>

							<div className="flex flex-wrap items-center gap-2">
								<a
									href={PROFILE.cvPath}
									download
									className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-on-primary)] transition-opacity hover:opacity-90"
								>
									<Download className="h-4 w-4" />
									<span>Download PDF</span>
								</a>
								<a
									href={PROFILE.cvPath}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-card-hover)]"
								>
									<ExternalLink className="h-3.5 w-3.5" />
									<span className="hidden sm:inline">Open Tab</span>
								</a>
								<button
									type="button"
									onClick={closeCvModal}
									aria-label="Close CV preview modal"
									className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]"
								>
									<span>ESC</span>
									<X className="h-4 w-4" />
								</button>
							</div>
						</div>

						<div className="mt-4 flex-1 overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-recessed)]">
							<iframe
								src={`${PROFILE.cvPath}#view=FitH`}
								title={`${PROFILE.fullName} Curriculum Vitae`}
								className="h-[74vh] w-full"
							/>
						</div>
					</div>
				</div>
			)}
		</CvModalContext.Provider>
	);
}

export function useCvModal() {
	return useContext(CvModalContext);
}
