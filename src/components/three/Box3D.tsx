import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/src/lib/utils";

interface Box3DProps {
	width: string;
	depth: string;
	height: string;
	className?: string;
	style?: CSSProperties;
	topClassName?: string;
	sideClassName?: string;
	frontClassName?: string;
	dim?: boolean;
	children?: ReactNode;
}

const FACE = "absolute [backface-visibility:visible] transition-[opacity,background-color,border-color,box-shadow] duration-300";

export function Box3D({
	width,
	depth,
	height,
	className,
	style,
	topClassName,
	sideClassName,
	frontClassName,
	dim = false,
	children,
}: Box3DProps) {
	const dimClass = dim ? "face-dim" : "";
	const front = frontClassName ?? sideClassName;

	return (
		<div
			className={cn("absolute [transform-style:preserve-3d]", className)}
			style={{ width, height: depth, ...style }}
		>
			<div
				className={cn(FACE, "inset-0", topClassName, dimClass)}
				style={{ transform: `translateZ(${height})` }}
			/>
			<div
				className={cn(FACE, "top-full left-0 w-full origin-top", front, dimClass)}
				style={{ height, transform: "rotateX(90deg)" }}
			/>
			<div
				className={cn(FACE, "left-0 w-full origin-bottom", sideClassName, dimClass)}
				style={{ bottom: "100%", height, transform: "rotateX(-90deg)" }}
			/>
			<div
				className={cn(FACE, "top-0 left-full h-full origin-left", sideClassName, dimClass)}
				style={{ width: height, transform: "rotateY(-90deg)" }}
			/>
			<div
				className={cn(FACE, "top-0 h-full origin-right", front, dimClass)}
				style={{ right: "100%", width: height, transform: "rotateY(90deg)" }}
			/>
			{children && (
				<div
					className="absolute inset-0 [transform-style:preserve-3d]"
					style={{ transform: `translateZ(${height})` }}
				>
					{children}
				</div>
			)}
		</div>
	);
}
