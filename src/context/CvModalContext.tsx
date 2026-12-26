"use client";

import { Download, ExternalLink, FileText, X } from "lucide-react";
import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useState,
} from "react";
import { Button, ButtonLink } from "@/src/components/ui/button";
import { Modal } from "@/src/components/ui/modal";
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

	return (
		<CvModalContext.Provider value={{ openCvModal, closeCvModal }}>
			{children}

			<Modal
				open={isOpen}
				onClose={closeCvModal}
				labelledBy="cv-preview-title"
				className="max-w-5xl p-4 sm:p-6"
			>
				<div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
					<div className="flex min-w-0 items-center gap-3">
						<span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-control bg-[var(--accent-soft)] text-[var(--accent-primary)] sm:flex">
							<FileText className="h-5 w-5" />
						</span>
						<div className="min-w-0">
							<p className="text-caption font-medium text-[var(--text-muted)]">
								Resume · PDF
							</p>
							<h2
								id="cv-preview-title"
								className="truncate text-h3 font-bold text-[var(--text-primary)]"
							>
								{PROFILE.fullName}
							</h2>
						</div>
					</div>

					<div className="flex shrink-0 items-center gap-2">
						<ButtonLink href={PROFILE.cvPath} download size="sm">
							<Download className="h-4 w-4" />
							<span className="hidden xs:inline">Download</span>
						</ButtonLink>
						<ButtonLink
							href={PROFILE.cvPath}
							target="_blank"
							rel="noopener noreferrer"
							variant="secondary"
							size="sm"
							aria-label="Open resume in a new tab"
							className="hidden sm:inline-flex"
						>
							<ExternalLink className="h-4 w-4" />
							Open in tab
						</ButtonLink>
						<Button
							variant="ghost"
							size="icon"
							onClick={closeCvModal}
							aria-label="Close resume preview"
							data-autofocus
						>
							<X className="h-5 w-5" />
						</Button>
					</div>
				</div>

				<div className="mt-4 min-h-0 flex-1 overflow-hidden rounded-control border border-[var(--border-subtle)] bg-[var(--bg-recessed)]">
					<iframe
						src={`${PROFILE.cvPath}#view=FitH`}
						title={`${PROFILE.fullName} resume`}
						className="h-[70vh] w-full"
					/>
				</div>
			</Modal>
		</CvModalContext.Provider>
	);
}

export function useCvModal() {
	return useContext(CvModalContext);
}
