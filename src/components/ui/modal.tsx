"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
	type ReactNode,
	type RefObject,
	useEffect,
	useRef,
	useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { DURATION, EASE_OUT } from "@/src/lib/motion";
import { cn } from "@/src/lib/utils";

const FOCUSABLE_SELECTOR =
	'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

const subscribeNoop = () => () => undefined;

export function useIsClient() {
	return useSyncExternalStore(
		subscribeNoop,
		() => true,
		() => false,
	);
}

export function useFocusTrap(
	containerRef: RefObject<HTMLElement | null>,
	active: boolean,
	onEscape: () => void,
) {
	const escapeRef = useRef(onEscape);

	useEffect(() => {
		escapeRef.current = onEscape;
	});

	useEffect(() => {
		if (!active) return;
		const previous =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;

		const getItems = () => {
			const container = containerRef.current;
			if (!container) return [];
			return Array.from(
				container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
			).filter((el) => el.getClientRects().length > 0);
		};

		const frame = window.requestAnimationFrame(() => {
			const container = containerRef.current;
			if (!container) return;
			const preferred = container.querySelector<HTMLElement>(
				"[data-autofocus]",
			);
			(preferred ?? getItems()[0] ?? container).focus({ preventScroll: true });
		});

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				escapeRef.current();
				return;
			}
			if (event.key !== "Tab") return;
			const container = containerRef.current;
			if (!container) return;
			const items = getItems();
			if (items.length === 0) {
				event.preventDefault();
				container.focus();
				return;
			}
			const first = items[0];
			const last = items[items.length - 1];
			const current = document.activeElement;
			const outside = !container.contains(current);
			if (event.shiftKey && (current === first || outside)) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && (current === last || outside)) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", onKeyDown);
		return () => {
			window.cancelAnimationFrame(frame);
			document.removeEventListener("keydown", onKeyDown);
			previous?.focus({ preventScroll: true });
		};
	}, [active, containerRef]);
}

interface ModalProps {
	open: boolean;
	onClose: () => void;
	labelledBy: string;
	children: ReactNode;
	className?: string;
}

export function Modal({
	open,
	onClose,
	labelledBy,
	children,
	className,
}: ModalProps) {
	const isClient = useIsClient();
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;
		const root = document.getElementById("page-root");
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		root?.setAttribute("inert", "");
		return () => {
			document.body.style.overflow = prevOverflow;
			root?.removeAttribute("inert");
		};
	}, [open]);

	useFocusTrap(panelRef, open, onClose);

	if (!isClient) return null;

	return createPortal(
		<AnimatePresence>
			{open && (
				<motion.div
					key="modal-backdrop"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: DURATION.ui, ease: EASE_OUT }}
					onClick={onClose}
					className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
				>
					<motion.div
						ref={panelRef}
						role="dialog"
						aria-modal="true"
						aria-labelledby={labelledBy}
						tabIndex={-1}
						onClick={(event) => event.stopPropagation()}
						initial={{ opacity: 0, scale: 0.96, y: 10 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.97, y: 6 }}
						transition={{ duration: DURATION.overlay, ease: EASE_OUT }}
						className={cn(
							"control-card flex max-h-[92vh] w-full flex-col overflow-hidden focus:outline-none",
							className,
						)}
					>
						{children}
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>,
		document.body,
	);
}
