"use client";

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useState,
	useSyncExternalStore,
} from "react";

export type ThemeMode = "spring" | "blueprint" | "light";
export type DarkThemeFlavor = "spring" | "blueprint";

export const THEME_STORAGE_KEY = "chanthorndev-theme-v3";
export const DARK_FLAVOR_STORAGE_KEY = "chanthorndev-dark-flavor-v3";
const THEME_CHANGE_EVENT = "chanthorndev-theme-v3-change";

export const isThemeMode = (value: string | null): value is ThemeMode =>
	value === "spring" || value === "blueprint" || value === "light";

const subscribeThemeStore = (onStoreChange: () => void) => {
	window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
	window.addEventListener("storage", onStoreChange);
	return () => {
		window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
		window.removeEventListener("storage", onStoreChange);
	};
};

const getClientThemeSnapshot = (): ThemeMode => {
	if (typeof document === "undefined") return "spring";
	const current = document.documentElement.getAttribute("data-theme");
	return isThemeMode(current) ? current : "spring";
};

const getServerThemeSnapshot = (): ThemeMode => "spring";

const persistAndApplyTheme = (nextTheme: ThemeMode) => {
	document.documentElement.setAttribute("data-theme", nextTheme);
	document.documentElement.classList.toggle("dark", nextTheme !== "light");
	try {
		localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
		if (nextTheme === "spring" || nextTheme === "blueprint") {
			localStorage.setItem(DARK_FLAVOR_STORAGE_KEY, nextTheme);
		}
	} catch {
		return;
	}
	window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
};

const readStoredDarkFlavor = (): DarkThemeFlavor => {
	if (typeof window === "undefined") return "spring";
	try {
		const saved = localStorage.getItem(DARK_FLAVOR_STORAGE_KEY);
		return saved === "blueprint" ? "blueprint" : "spring";
	} catch {
		return "spring";
	}
};

interface ThemeContextValue {
	theme: ThemeMode;
	darkFlavor: DarkThemeFlavor;
	setTheme: (next: ThemeMode) => void;
	toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
	theme: "spring",
	darkFlavor: "spring",
	setTheme: () => undefined,
	toggleColorMode: () => undefined,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
	const theme = useSyncExternalStore(
		subscribeThemeStore,
		getClientThemeSnapshot,
		getServerThemeSnapshot,
	);

	const [lastDarkFlavor, setLastDarkFlavor] =
		useState<DarkThemeFlavor>("spring");

	const darkFlavor: DarkThemeFlavor =
		theme === "spring" || theme === "blueprint" ? theme : lastDarkFlavor;

	const setTheme = useCallback((nextTheme: ThemeMode) => {
		if (nextTheme === "spring" || nextTheme === "blueprint") {
			setLastDarkFlavor(nextTheme);
		}
		persistAndApplyTheme(nextTheme);
	}, []);

	const toggleColorMode = useCallback(() => {
		const current = getClientThemeSnapshot();
		if (current === "light") {
			const targetDark = readStoredDarkFlavor();
			setLastDarkFlavor(targetDark);
			persistAndApplyTheme(targetDark);
		} else {
			setLastDarkFlavor(current);
			persistAndApplyTheme("light");
		}
	}, []);

	return (
		<ThemeContext.Provider
			value={{ theme, darkFlavor, setTheme, toggleColorMode }}
		>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	return useContext(ThemeContext);
}
