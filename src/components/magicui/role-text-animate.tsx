"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/src/lib/utils";

interface RoleTextAnimateProps {
	roles: readonly string[];
	className?: string;
}

export function RoleTextAnimate({ roles, className }: RoleTextAnimateProps) {
	const reduceMotion = useReducedMotion();
	const [roleIdx, setRoleIdx] = useState(0);
	const [text, setText] = useState("");
	const [deleting, setDeleting] = useState(false);

	const currentRole = roles[roleIdx] ?? "";
	const displayText = reduceMotion ? roles[0] ?? "" : text;
	const isPaused = !reduceMotion && text === currentRole && !deleting;

	useEffect(() => {
		if (reduceMotion || roles.length === 0) return;

		let delay = 52;
		if (!deleting && text.length === currentRole.length) {
			delay = 1750;
		} else if (deleting && text.length === 0) {
			delay = 220;
		} else if (deleting) {
			delay = 28;
		}

		const timer = window.setTimeout(() => {
			if (!deleting) {
				if (text.length < currentRole.length) {
					setText(currentRole.slice(0, text.length + 1));
				} else {
					setDeleting(true);
				}
			} else if (text.length > 0) {
				setText(currentRole.slice(0, text.length - 1));
			} else {
				setDeleting(false);
				setRoleIdx((idx) => (idx + 1) % roles.length);
			}
		}, delay);

		return () => window.clearTimeout(timer);
	}, [currentRole, deleting, reduceMotion, roles.length, text]);

	return (
		<div
			className={cn(
				"role-box-3d inline-flex min-h-[46px] w-full max-w-[360px] items-center gap-3 px-4 py-2 sm:w-auto sm:min-w-[356px]",
				className,
			)}
		>
			<span className="sr-only">{roles.join(", ")}</span>
			<span
				aria-hidden="true"
				className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[var(--accent-primary)]"
			/>
			<span
				aria-hidden="true"
				className="truncate font-mono text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-[0.95rem]"
			>
				{displayText}
				<span
					className={cn(
						"ml-1 inline-block h-[1.1em] w-2.5 translate-y-[2px] rounded-[1px] bg-[var(--role-box-cursor)]",
						isPaused && "role-cursor-blink",
					)}
				/>
			</span>
		</div>
	);
}
