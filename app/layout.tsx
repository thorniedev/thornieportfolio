import type { Metadata } from "next";
import {
	DM_Sans,
	Fira_Code,
	IBM_Plex_Mono,
	Inter,
	JetBrains_Mono,
	Newsreader,
	Plus_Jakarta_Sans,
	Source_Code_Pro,
	Space_Grotesk,
} from "next/font/google";
import BootLoader from "@/src/components/three/BootLoader";
import { CvModalProvider } from "@/src/context/CvModalContext";
import { ThemeProvider } from "@/src/context/ThemeContext";
import { PROFILE } from "@/src/data/profile";
import "@/src/styles/themes.css";

const plusJakarta = Plus_Jakarta_Sans({
	subsets: ["latin"],
	display: "swap",
	preload: true,
	variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	display: "swap",
	preload: true,
	variable: "--font-jetbrains",
});

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	preload: false,
	variable: "--font-space",
});

const firaCode = Fira_Code({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	preload: false,
	variable: "--font-fira",
});

const dmSans = DM_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	preload: false,
	variable: "--font-dm",
});

const sourceCodePro = Source_Code_Pro({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	preload: false,
	variable: "--font-source",
});

const newsreader = Newsreader({
	subsets: ["latin"],
	weight: ["500", "600", "700", "800"],
	display: "swap",
	preload: false,
	variable: "--font-newsreader",
});

const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	preload: false,
	variable: "--font-inter",
});

const ibmPlexMono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500", "600"],
	display: "swap",
	preload: false,
	variable: "--font-ibm",
});

const pageTitle = `${PROFILE.fullName} | Software Engineer`;

const themeBootstrapScript = `(function(){try{var p=localStorage.getItem("chanthorndev-theme-preset-v4");var preset=(p==="spring"||p==="catppuccin"||p==="nord"||p==="classic")?p:"spring";var m=localStorage.getItem("chanthorndev-color-mode-v4");var mode=(m==="dark"||m==="light")?m:(localStorage.getItem("chanthorndev-theme-v3")==="light"?"light":"dark");document.documentElement.setAttribute("data-theme",preset);document.documentElement.setAttribute("data-mode",mode);document.documentElement.classList.toggle("dark",mode==="dark");}catch(e){document.documentElement.setAttribute("data-theme","spring");document.documentElement.setAttribute("data-mode","dark");document.documentElement.classList.add("dark");}})();`;

export const metadata: Metadata = {
	metadataBase: new URL(PROFILE.domain),
	title: pageTitle,
	description: PROFILE.seoDescription,
	icons: {
		icon: [
			{ url: "/icon-48.png", sizes: "48x48", type: "image/png" },
			{ url: "/icon-192.png", sizes: "192x192", type: "image/png" },
			{ url: "/microservices-logo.png", sizes: "512x512", type: "image/png" },
		],
		shortcut: "/icon-48.png",
		apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
	},
	alternates: {
		canonical: "/",
	},
	keywords: [
		PROFILE.fullName,
		PROFILE.displayName,
		PROFILE.handle,
		"Software Engineer",
		"Spring Microservices",
		"Java 25",
		"Spring Boot 4",
		"Hexagonal Architecture",
		"Domain-Driven Design",
		"Apache Kafka",
		"Debezium CDC",
		"gRPC",
		"Next.js 16",
		PROFILE.location,
	],
	openGraph: {
		title: pageTitle,
		description: PROFILE.socialDescription,
		url: PROFILE.domain,
		siteName: PROFILE.brandDomain,
		type: "website",
		images: [
			{
				url: PROFILE.ogImagePath,
				type: "image/jpeg",
				width: 1200,
				height: 630,
				alt: `${PROFILE.fullName} - ${PROFILE.role}`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: pageTitle,
		description: PROFILE.socialDescription,
		images: [PROFILE.ogImagePath],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const alumniInstitutions = PROFILE.education.map((node) => ({
		"@type": "EducationalOrganization",
		name: node.institution,
	}));

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Person",
				name: PROFILE.fullName,
				alternateName: [PROFILE.displayName, PROFILE.handle],
				identifier: PROFILE.passId,
				url: PROFILE.domain,
				image: `${PROFILE.domain}${PROFILE.avatarPath}`,
				email: `mailto:${PROFILE.email}`,
				jobTitle: PROFILE.role,
				description: PROFILE.seoDescription,
				address: {
					"@type": "PostalAddress",
					addressLocality: "Phnom Penh",
					addressCountry: "KH",
				},
				sameAs: [
					PROFILE.github,
					PROFILE.linkedin,
					PROFILE.telegram,
					PROFILE.domain,
				],
				alumniOf: alumniInstitutions,
				knowsAbout: [
					"Java 25",
					"Spring Boot 4",
					"Spring Microservices",
					"Hexagonal Architecture",
					"Domain-Driven Design",
					"Apache Kafka",
					"Debezium CDC",
					"gRPC",
					"FastAPI",
					"Next.js 16",
				],
			},
			{
				"@type": "WebSite",
				name: `${PROFILE.fullName} (${PROFILE.brandPrimary})`,
				url: PROFILE.domain,
				description: PROFILE.seoDescription,
			},
		],
	};

	return (
		<html
			lang="en"
			data-theme="spring"
			data-mode="dark"
			suppressHydrationWarning
			className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${firaCode.variable} ${dmSans.variable} ${sourceCodePro.variable} ${newsreader.variable} ${inter.variable} ${ibmPlexMono.variable}`}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
			</head>
			<body
				suppressHydrationWarning
				className="bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-soft-strong)] selection:text-[var(--text-primary)]"
			>
				<BootLoader />
				<a
					href="#main-content"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]"
				>
					Skip to main content
				</a>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<ThemeProvider>
					<CvModalProvider>{children}</CvModalProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
