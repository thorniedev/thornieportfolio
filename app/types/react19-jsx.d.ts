import type * as React from "react";

declare global {
	namespace JSX {
		// eslint-disable-next-line @typescript-eslint/no-empty-object-type
		interface IntrinsicElements extends React.JSX.IntrinsicElements {}
	}
}

declare module "react" {
	interface DetailedHTMLFactory<
		P extends HTMLAttributes<T>,
		T extends HTMLElement,
	> {
		(
			props?: (ClassAttributes<T> & P) | null,
			...children: ReactNode[]
		): DetailedReactHTMLElement<P, T>;
	}

	type ReactHTML = {
		[K in keyof React.JSX.IntrinsicElements]: DetailedHTMLFactory<
			HTMLAttributes<HTMLElement>,
			HTMLElement
		>;
	};
}
