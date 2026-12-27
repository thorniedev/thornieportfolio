import { type CSSProperties, useId } from "react";
import { FaAws, FaJava } from "react-icons/fa6";
import {
	SiAnsible,
	SiApachekafka,
	SiApachespark,
	SiCloudflare,
	SiConsul,
	SiDocker,
	SiElasticsearch,
	SiFastapi,
	SiFlutter,
	SiGit,
	SiGithub,
	SiGithubactions,
	SiGooglecloud,
	SiJenkins,
	SiKeycloak,
	SiMeilisearch,
	SiMinio,
	SiMongodb,
	SiNextdotjs,
	SiNginx,
	SiPostgresql,
	SiPython,
	SiReact,
	SiRedis,
	SiSonatype,
	SiSpring,
	SiSpringboot,
	SiSpringsecurity,
	SiStripe,
	SiTailwindcss,
	SiTanstack,
	SiTerraform,
	SiTraefikproxy,
	SiTurborepo,
	SiTypescript,
	SiVault,
} from "react-icons/si";
import type { TechIconKey } from "@/src/data/profile";

interface TechIconProps {
	icon: TechIconKey;
	className?: string;
	colored?: boolean;
}

const BRAND_COLORS: Record<TechIconKey, string> = {
	java: "#F89820",
	springboot: "#6DB33F",
	spring: "#6DB33F",
	springcloud: "#5FB832",
	springsecurity: "#6DB33F",
	python: "#3776AB",
	fastapi: "#009688",
	grpc: "#244C5A",
	cleanarch: "#34D399",
	hexagonal: "#6DB33F",
	ddd: "#38BDF8",
	microservices: "#22D3EE",
	eda: "#A78BFA",
	cqrs: "#F59E0B",
	kafka: "#0EA5E9",
	debezium: "#48B5E5",
	postgresql: "#4169E1",
	mongodb: "#47A248",
	oracle: "#F80000",
	redis: "#DC382D",
	elasticsearch: "#00BFB3",
	meilisearch: "#FF5CAA",
	minio: "#C72E49",
	spark: "#E25A1C",
	typescript: "#3178C6",
	react: "#61DAFB",
	nextjs: "currentColor",
	tailwindcss: "#06B6D4",
	turborepo: "#EF4444",
	tanstack: "#FF4154",
	flutter: "#02569B",
	aws: "#FF9900",
	gcp: "#4285F4",
	docker: "#2496ED",
	vault: "#FFEC6E",
	consul: "#E03875",
	traefik: "#24A1C1",
	nginx: "#009639",
	jenkins: "#D24939",
	githubactions: "#2088FF",
	nexus: "#1B80C4",
	cloudflare: "#F38020",
	keycloak: "#00B8E3",
	stripe: "#635BFF",
	git: "#F05032",
	github: "currentColor",
	ansible: "#EE0000",
	terraform: "#844FBA",
};

export default function TechIcon({
	icon,
	className = "h-4 w-4",
	colored = true,
}: TechIconProps) {
	const gradId = useId();
	const style: CSSProperties | undefined =
		colored && BRAND_COLORS[icon] !== "currentColor"
			? { color: BRAND_COLORS[icon] }
			: undefined;

	switch (icon) {
		case "java":
			return <FaJava className={className} style={style} aria-hidden="true" />;
		case "springboot":
			return (
				<SiSpringboot className={className} style={style} aria-hidden="true" />
			);
		case "spring":
			return <SiSpring className={className} style={style} aria-hidden="true" />;
		case "springsecurity":
			return (
				<SiSpringsecurity
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "springcloud":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<path d="M17.5 19H7a4.5 4.5 0 0 1-.7-8.94A6 6 0 0 1 18 11a3.5 3.5 0 0 1-.5 8Z" />
					<path d="M10 15.5c1.5-2.5 3.5-3 5-3-.5 2-1.5 3.5-5 3Z" />
				</svg>
			);
		case "python":
			return <SiPython className={className} style={style} aria-hidden="true" />;
		case "fastapi":
			return (
				<SiFastapi className={className} style={style} aria-hidden="true" />
			);
		case "grpc":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.9"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={className}
					style={colored ? { color: "#2DD4BF" } : undefined}
					aria-hidden="true"
				>
					<rect x="2.5" y="4.5" width="7" height="6" rx="1.5" />
					<rect x="14.5" y="13.5" width="7" height="6" rx="1.5" />
					<path d="M9.5 7.5h7l-2-2" />
					<path d="M14.5 16.5h-7l2 2" />
				</svg>
			);
		case "cleanarch":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="9.5" />
					<circle cx="12" cy="12" r="6" />
					<circle cx="12" cy="12" r="2.4" fill="currentColor" />
				</svg>
			);
		case "hexagonal":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.9"
					strokeLinejoin="round"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<polygon points="12 2.2 20.5 7.1 20.5 16.9 12 21.8 3.5 16.9 3.5 7.1" />
					<polygon points="12 7 16.5 9.6 16.5 14.4 12 17 7.5 14.4 7.5 9.6" />
				</svg>
			);
		case "ddd":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<rect x="2.5" y="3" width="8" height="7" rx="1.5" />
					<rect x="13.5" y="3" width="8" height="7" rx="1.5" />
					<rect x="8" y="14" width="8" height="7" rx="1.5" />
					<path d="M10.5 6.5h3M6.5 10v2.5L12 14M17.5 10v2.5L12 14" />
				</svg>
			);
		case "microservices":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<circle cx="12" cy="5" r="2.5" />
					<circle cx="5.5" cy="17" r="2.5" />
					<circle cx="18.5" cy="17" r="2.5" />
					<circle cx="12" cy="13" r="2" fill="currentColor" />
					<path d="M12 7.5V11M7.7 15.8l2.6-1.8M16.3 15.8l-2.6-1.8" />
				</svg>
			);
		case "eda":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.9"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<path d="M3 12h4l2.5-6 5 12 2.5-6H21" />
				</svg>
			);
		case "cqrs":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.9"
					strokeLinecap="round"
					strokeLinejoin="round"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<path d="M4 12h6l4-5h6" />
					<path d="M10 12l4 5h6" />
					<polyline points="17 4 20 7 17 10" />
					<polyline points="17 14 20 17 17 20" />
				</svg>
			);
		case "kafka":
			return (
				<SiApachekafka
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "debezium":
			return (
				<svg
					viewBox="0 0 96 96"
					fill="none"
					className={className}
					aria-hidden="true"
				>
					<defs>
						<linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
							<stop offset="0%" stopColor="#8FD033" />
							<stop offset="50%" stopColor="#4EC296" />
							<stop offset="100%" stopColor="#3BB4E5" />
						</linearGradient>
					</defs>
					<g fill={colored ? `url(#${gradId})` : "currentColor"}>
						<path d="M 66.5 2.5 H 80 A 13.5 13.5 0 0 1 93.5 16 V 29.5 H 80 A 13.5 13.5 0 0 1 66.5 16 Z" />
						<path d="M 2.5 66.5 H 16 A 13.5 13.5 0 0 1 29.5 80 V 93.5 H 16 A 13.5 13.5 0 0 1 2.5 80 Z" />
						<path d="M 34.5 2.5 H 48 A 13.5 13.5 0 0 1 61.5 16 A 18.5 18.5 0 0 0 80 34.5 A 13.5 13.5 0 0 1 93.5 48 V 61.5 H 80 A 13.5 13.5 0 0 1 66.5 48 A 18.5 18.5 0 0 0 48 29.5 A 13.5 13.5 0 0 1 34.5 16 Z" />
						<path d="M 2.5 34.5 H 16 A 13.5 13.5 0 0 1 29.5 48 A 18.5 18.5 0 0 0 48 66.5 A 13.5 13.5 0 0 1 61.5 80 V 93.5 H 48 A 13.5 13.5 0 0 1 34.5 80 A 18.5 18.5 0 0 0 16 61.5 A 13.5 13.5 0 0 1 2.5 48 Z" />
						<path d="M 2.5 2.5 H 16 A 13.5 13.5 0 0 1 29.5 16 A 18.5 18.5 0 0 0 48 34.5 A 13.5 13.5 0 0 1 61.5 48 A 18.5 18.5 0 0 0 80 66.5 A 13.5 13.5 0 0 1 93.5 80 V 93.5 H 80 A 13.5 13.5 0 0 1 66.5 80 A 18.5 18.5 0 0 0 48 61.5 A 13.5 13.5 0 0 1 34.5 48 A 18.5 18.5 0 0 0 16 29.5 A 13.5 13.5 0 0 1 2.5 16 Z" />
					</g>
				</svg>
			);
		case "postgresql":
			return (
				<SiPostgresql className={className} style={style} aria-hidden="true" />
			);
		case "mongodb":
			return (
				<SiMongodb className={className} style={style} aria-hidden="true" />
			);
		case "oracle":
			return (
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.6"
					className={className}
					style={style}
					aria-hidden="true"
				>
					<rect x="2.5" y="7" width="19" height="10" rx="5" />
				</svg>
			);
		case "redis":
			return <SiRedis className={className} style={style} aria-hidden="true" />;
		case "elasticsearch":
			return (
				<SiElasticsearch
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "meilisearch":
			return (
				<SiMeilisearch
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "minio":
			return <SiMinio className={className} style={style} aria-hidden="true" />;
		case "spark":
			return (
				<SiApachespark
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "typescript":
			return (
				<SiTypescript className={className} style={style} aria-hidden="true" />
			);
		case "react":
			return <SiReact className={className} style={style} aria-hidden="true" />;
		case "nextjs":
			return <SiNextdotjs className={className} aria-hidden="true" />;
		case "tailwindcss":
			return (
				<SiTailwindcss
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "turborepo":
			return (
				<SiTurborepo className={className} style={style} aria-hidden="true" />
			);
		case "tanstack":
			return (
				<SiTanstack className={className} style={style} aria-hidden="true" />
			);
		case "flutter":
			return (
				<SiFlutter className={className} style={style} aria-hidden="true" />
			);
		case "aws":
			return <FaAws className={className} style={style} aria-hidden="true" />;
		case "gcp":
			return (
				<SiGooglecloud
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "docker":
			return (
				<SiDocker className={className} style={style} aria-hidden="true" />
			);
		case "vault":
			return <SiVault className={className} style={style} aria-hidden="true" />;
		case "consul":
			return (
				<SiConsul className={className} style={style} aria-hidden="true" />
			);
		case "traefik":
			return (
				<SiTraefikproxy
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "nginx":
			return <SiNginx className={className} style={style} aria-hidden="true" />;
		case "jenkins":
			return (
				<SiJenkins className={className} style={style} aria-hidden="true" />
			);
		case "githubactions":
			return (
				<SiGithubactions
					className={className}
					style={style}
					aria-hidden="true"
				/>
			);
		case "nexus":
			return (
				<SiSonatype className={className} style={style} aria-hidden="true" />
			);
		case "cloudflare":
			return (
				<SiCloudflare className={className} style={style} aria-hidden="true" />
			);
		case "keycloak":
			return (
				<SiKeycloak className={className} style={style} aria-hidden="true" />
			);
		case "stripe":
			return (
				<SiStripe className={className} style={style} aria-hidden="true" />
			);
		case "git":
			return <SiGit className={className} style={style} aria-hidden="true" />;
		case "github":
			return <SiGithub className={className} aria-hidden="true" />;
		case "ansible":
			return <SiAnsible className={className} style={style} aria-hidden="true" />;
		case "terraform":
			return (
				<SiTerraform className={className} style={style} aria-hidden="true" />
			);
	}
}
