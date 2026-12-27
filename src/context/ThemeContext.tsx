"use client";

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useSyncExternalStore,
} from "react";

export type ThemePreset = "spring" | "catppuccin" | "nord" | "classic";
export type ColorMode = "dark" | "light";

export interface ThemePresetMeta {
	id: ThemePreset;
	label: string;
	fontLabel: string;
	darkSwatch: string;
	lightSwatch: string;
}

export const THEME_PRESETS: readonly ThemePresetMeta[] = [
	{
		id: "spring",
		label: "Spring",
		fontLabel: "Plus Jakarta + JetBrains",
		darkSwatch: "#6db33f",
		lightSwatch: "#15803d",
	},
	{
		id: "catppuccin",
		label: "Catppuccin",
		fontLabel: "Space Grotesk + Fira Code",
		darkSwatch: "#cba6f7",
		lightSwatch: "#7c3aed",
	},
	{
		id: "nord",
		label: "Nord",
		fontLabel: "DM Sans + Source Code",
		darkSwatch: "#88c0d0",
		lightSwatch: "#1d5fa7",
	},
	{
		id: "classic",
		label: "Classic",
		fontLabel: "Newsreader + Inter",
		darkSwatch: "#eab308",
		lightSwatch: "#9a3412",
	},
];

export const THEME_PRESET_STORAGE_KEY = "chanthorndev-theme-preset-v4";
export const COLOR_MODE_STORAGE_KEY = "chanthorndev-color-mode-v4";
const THEME_CHANGE_EVENT = "chanthorndev-theme-v4-change";

export const isThemePreset = (value: string | null): value is ThemePreset =>
	value === "spring" ||
	value === "catppuccin" ||
	value === "nord" ||
	value === "classic";

export const isColorMode = (value: string | null): value is ColorMode =>
	value === "dark" || value === "light";

const subscribeThemeStore = (onStoreChange: () => void) => {
	window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
	window.addEventListener("storage", onStoreChange);
	return () => {
		window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
		window.removeEventListener("storage", onStoreChange);
	};
};

const getClientPresetSnapshot = (): ThemePreset => {
	if (typeof document === "undefined") return "spring";
	const current = document.documentElement.getAttribute("data-theme");
	return isThemePreset(current) ? current : "spring";
};

const getClientModeSnapshot = (): ColorMode => {
	if (typeof document === "undefined") return "dark";
	const current = document.documentElement.getAttribute("data-mode");
	return isColorMode(current) ? current : "dark";
};

const getServerPresetSnapshot = (): ThemePreset => "spring";
const getServerModeSnapshot = (): ColorMode => "dark";

const persistAndApply = (preset: ThemePreset, mode: ColorMode) => {
	document.documentElement.setAttribute("data-theme", preset);
	document.documentElement.setAttribute("data-mode", mode);
	document.documentElement.classList.toggle("dark", mode === "dark");
	try {
		localStorage.setItem(THEME_PRESET_STORAGE_KEY, preset);
		localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode);
	} catch {
		return;
	}
	window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
};

interface ThemeContextValue {
	preset: ThemePreset;
	mode: ColorMode;
	setPreset: (next: ThemePreset) => void;
	setMode: (next: ColorMode) => void;
	toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
	preset: "spring",
	mode: "dark",
	setPreset: () => undefined,
	setMode: () => undefined,
	toggleColorMode: () => undefined,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
	const preset = useSyncExternalStore(
		subscribeThemeStore,
		getClientPresetSnapshot,
		getServerPresetSnapshot,
	);

	const mode = useSyncExternalStore(
		subscribeThemeStore,
		getClientModeSnapshot,
		getServerModeSnapshot,
	);

	const setPreset = useCallback((nextPreset: ThemePreset) => {
		persistAndApply(nextPreset, getClientModeSnapshot());
	}, []);

	const setMode = useCallback((nextMode: ColorMode) => {
		persistAndApply(getClientPresetSnapshot(), nextMode);
	}, []);

	const toggleColorMode = useCallback(() => {
		const nextMode: ColorMode =
			getClientModeSnapshot() === "dark" ? "light" : "dark";
		persistAndApply(getClientPresetSnapshot(), nextMode);
	}, []);

	return (
		<ThemeContext.Provider
			value={{ preset, mode, setPreset, setMode, toggleColorMode }}
		>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	return useContext(ThemeContext);
}
