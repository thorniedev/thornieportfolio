export type TechIconKey =
	| "java"
	| "springboot"
	| "spring"
	| "springcloud"
	| "springsecurity"
	| "python"
	| "fastapi"
	| "grpc"
	| "cleanarch"
	| "hexagonal"
	| "ddd"
	| "microservices"
	| "eda"
	| "cqrs"
	| "kafka"
	| "debezium"
	| "postgresql"
	| "mongodb"
	| "oracle"
	| "redis"
	| "elasticsearch"
	| "meilisearch"
	| "minio"
	| "spark"
	| "typescript"
	| "react"
	| "nextjs"
	| "tailwindcss"
	| "turborepo"
	| "tanstack"
	| "flutter"
	| "aws"
	| "gcp"
	| "docker"
	| "vault"
	| "consul"
	| "traefik"
	| "nginx"
	| "jenkins"
	| "githubactions"
	| "nexus"
	| "cloudflare"
	| "keycloak"
	| "stripe";

export type ProficiencyLevel = "CORE" | "PRODUCTION" | "ADVANCED";

export interface TechStackItem {
	name: string;
	icon: TechIconKey;
	level: ProficiencyLevel;
	segments: 3 | 4 | 5;
	roleNote: string;
}

export interface TechStackCategory {
	id: string;
	slug: string;
	label: string;
	summary: string;
	items: TechStackItem[];
}

export interface OrbitalTechNode {
	name: string;
	icon: TechIconKey;
	ring: 1 | 2;
	architectureRole: string;
}

export interface EngineeringPillar {
	id: string;
	title: string;
	subtitle: string;
	metric: string;
}

export interface EducationProgram {
	id: string;
	title: string;
	badge: string;
	filterStatus: "active" | "completed";
}

export interface EducationInstitutionNode {
	nodeNumber: "01" | "02";
	categoryLabel: string;
	institution: string;
	shortName: string;
	logoPath: string;
	websiteLabel: string;
	websiteUrl: string;
	period: string;
	statusBadge: string;
	location: string;
	summary: string;
	programs: EducationProgram[];
}

export interface CertificationItem {
	id: string;
	code: string;
	status: "VERIFIED" | "IN PROGRESS";
	date: string;
	title: string;
	issuer: string;
	description: string;
	imagePath: string;
	isPlaceholderScan: boolean;
	skills: string[];
}

export interface ProjectTechPill {
	name: string;
	icon: TechIconKey;
}

export interface ProjectRepoLink {
	label: string;
	url: string;
}

export interface ProjectShowcaseItem {
	id: string;
	index: string;
	title: string;
	tagline: string;
	description: string;
	period: string;
	statusBadge: string;
	featured: boolean;
	liveUrl?: string;
	liveDomainLabel: string;
	githubUrl?: string;
	previewImage?: string;
	architectureLayers: {
		layer: string;
		components: string;
		protocol: string;
	}[];
	highlights: string[];
	techPills: ProjectTechPill[];
	repos: ProjectRepoLink[];
}

export interface SocialLink {
	id: "github" | "linkedin" | "telegram" | "email";
	label: string;
	href: string;
	handle: string;
}

export interface GitActivityCommit {
	sha: string;
	date: string;
	message: string;
	url: string;
}

export interface GitRepoItem {
	name: string;
	language: string;
	updatedAt: string;
	description: string;
	url: string;
}

export interface GitHubTelemetry {
	username: string;
	profileUrl: string;
	yearlyContributions: number;
	publicRepos: number;
	activeDays: number;
	rangeLabel: string;
	startDate: string;
	contributionLevels: string;
	recentRepo: {
		name: string;
		url: string;
		branch: string;
		commits: GitActivityCommit[];
	};
	activeRepos: GitRepoItem[];
}

export interface HeroDomainPill {
	id: string;
	label: string;
	detail: string;
}

export const PROFILE = {
	fullName: "Kim Chanthorn",
	displayName: "Thornie",
	brandName: "thornie",
	brandTld: ".dev",
	brandPrimary: "thornie.dev",
	brandDomain: "chanthorndev.site",
	brandLogoPath: "/microservices-logo.png",
	handle: "thorniedev",
	passId: "KC-2026-001",
	passRole: "Software Engineer • Spring Microservices",
	role: "Software Engineer & Distributed Systems Developer",
	location: "Phnom Penh, Cambodia",
	coordinates: "Phnom Penh, KH (11.55°N, 104.92°E)",
	domain: "https://chanthorndev.site",
	email: "kimchanthon46@gmail.com",
	github: "https://github.com/thorniedev",
	linkedin: "https://www.linkedin.com/in/kim-chanthorn",
	telegram: "https://t.me/Thornkim_21",
	cvPath: "/resume/Resume.pdf",
	avatarPath: "/logo.jpg",

	seoDescription:
		"Kim Chanthorn (Thornie) is a Software Engineer based in Cambodia specializing in Java 25, Spring Boot 4 Microservices, Clean & Hexagonal Architecture, Apache Kafka, Debezium CDC, and Next.js 16 applications.",

	footerBio:
		"Full-Stack Software Engineer & Spring Microservices Developer based in Cambodia. Building scalable, event-driven systems from code to production.",

	serviceMeshTelemetry: {
		title: "Service Mesh",
		locationPin: "Phnom Penh, KH • 11.55°N, 104.92°E",
		metrics: [
			{ label: "JVM Heap (ZGC)", value: "42%", percent: 68 },
			{ label: "Kafka CDC Stream", value: "12.4k/s", percent: 86 },
			{ label: "Service Uptime", value: "99.98%", percent: 99 },
		],
		footer: [
			{ key: "Latency", value: "18ms" },
			{ key: "Region", value: "AP-SE-1" },
			{ key: "Consul", value: "Synced" },
		],
	},

	terminalBootLines: [
		{
			prompt: "$ ./gradlew :gateway:bootRun",
			output: "Compiling Java 25 LTS modules... UP-TO-DATE",
			tone: "command" as const,
		},
		{
			prompt: "[netty] PlatformApplication",
			output: "Started in 1.41s (Spring Boot 4.1.0)",
			tone: "info" as const,
		},
		{
			prompt: "[consul] Service Registry",
			output: "Synced 9 microservices • Vault PKI active",
			tone: "accent" as const,
		},
		{
			prompt: "$ curl -s /actuator/health",
			output: '{"status":"UP","mesh":"HEALTHY"}',
			tone: "health" as const,
		},
	],

	heroCompactMetrics: [
		{
			label: "Microservices",
			value: "Spring Cloud + gRPC",
			meta: "OAuth2 PKCE • Kafka CDC",
		},
		{
			label: "Architecture",
			value: "Hexagonal & DDD",
			meta: "Clean Ports & Adapters",
		},
	],

	heroBanner: {
		badge: "Available for Software Engineering Roles",
		headlinePrefix: "Kim Chanthorn builds resilient systems from",
		headlineCode: "CODE",
		headlineConnector: "to",
		headlineScale: "SCALE.",
		domains: [
			{
				id: "spring-ms",
				label: "Spring Microservices",
				detail:
					"Java 25 and Spring Boot 4 services backed by Spring Authorization Server (OAuth2/OIDC + PKCE), Spring Cloud Gateway, Consul discovery, and HashiCorp Vault.",
			},
			{
				id: "event-cdc",
				label: "Event-Driven CDC",
				detail:
					"Debezium Change Data Capture and Apache Kafka KRaft pipelines syncing PostgreSQL transactions to Elasticsearch, Oracle, and Lakehouse tables.",
			},
			{
				id: "fullstack",
				label: "Full-Stack Web",
				detail:
					"End-to-end delivery pairing Spring WebFlux, gRPC, and Python FastAPI backends with Next.js 16 App Router Turborepo frontends.",
			},
		] satisfies HeroDomainPill[],
	},

	about: {
		sectionTag: "01 — ABOUT ME",
		heading: "Distributed Backend Systems & Modern Web Applications",
		paragraphs: [
			"I am Kim Chanthorn (Thornie), a Software Engineer in Phnom Penh, Cambodia, building Spring Boot microservices and backend systems designed to stay reliable and maintainable as products grow.",
			"My backend work centers on Domain-Driven Design (DDD) and Clean / Hexagonal Architecture: keeping core business rules isolated behind clear ports and adapters while connecting services over Apache Kafka, Debezium CDC, gRPC, and OAuth2/OIDC.",
			"Across the full stack, I take features from relational schema design and containerized CI/CD (Docker, Jenkins, GitHub Actions, AWS, GCP) through to fast, accessible Next.js 16 interfaces.",
		],
		rolePills: [
			"Software Engineer",
			"Spring Microservices",
			"Distributed Systems",
			"Full-Stack Developer",
		],
		pillars: [
			{
				id: "hexagonal",
				title: "Clean & Hexagonal Architecture",
				subtitle: "Ports, adapters & domain-driven boundaries",
				metric: "DDD • Ports",
			},
			{
				id: "reactive",
				title: "Reactive & Event-Driven",
				subtitle: "Spring WebFlux, Kafka & Debezium CDC",
				metric: "Kafka • R2DBC",
			},
			{
				id: "cloud",
				title: "Cloud-Native Delivery",
				subtitle: "Docker, AWS, GCP & automated CI/CD",
				metric: "Vault • Consul",
			},
			{
				id: "polyglot",
				title: "Polyglot Engineering",
				subtitle: "Java/Spring Boot, Python/FastAPI & Next.js",
				metric: "Java 25 • gRPC",
			},
		] satisfies EngineeringPillar[],
	},

	orbitalNodes: [
		{
			name: "Spring Boot 4",
			icon: "springboot",
			ring: 1,
			architectureRole:
				"Primary microservice runtime for domain APIs, Actuator health probes, and Spring Cloud Gateway routing.",
		},
		{
			name: "Java 25",
			icon: "java",
			ring: 1,
			architectureRole:
				"Core backend language using virtual threads, records, and sealed types for high-throughput services.",
		},
		{
			name: "Apache Kafka",
			icon: "kafka",
			ring: 1,
			architectureRole:
				"KRaft event streaming backbone for domain events and Debezium WAL Change Data Capture.",
		},
		{
			name: "PostgreSQL",
			icon: "postgresql",
			ring: 1,
			architectureRole:
				"Transactional relational store with PostGIS spatial queries, R2DBC drivers, and logical replication.",
		},
		{
			name: "Next.js 16",
			icon: "nextjs",
			ring: 2,
			architectureRole:
				"App Router frontend layer in Turborepo monorepos paired with OAuth2 BFF session handling.",
		},
		{
			name: "gRPC",
			icon: "grpc",
			ring: 2,
			architectureRole:
				"Typed binary RPC contracts managed in Buf Schema Registry between Java and Python services.",
		},
		{
			name: "FastAPI",
			icon: "fastapi",
			ring: 2,
			architectureRole:
				"Python 3.14 analytics and recommendation service registered with HashiCorp Consul.",
		},
		{
			name: "Vault",
			icon: "vault",
			ring: 2,
			architectureRole:
				"Centralized secret management, dynamic credentials, and OAuth2 key protection.",
		},
		{
			name: "Docker",
			icon: "docker",
			ring: 2,
			architectureRole:
				"Containerized service deployments behind Traefik and Nginx on AWS EC2 and ECS Fargate.",
		},
		{
			name: "Elasticsearch",
			icon: "elasticsearch",
			ring: 2,
			architectureRole:
				"Search and read-model projections updated continuously from Kafka and Debezium streams.",
		},
	] satisfies OrbitalTechNode[],

	education: [
		{
			nodeNumber: "01",
			categoryLabel: "PROFESSIONAL TRAINING",
			institution:
				"Institute of Science and Technology Advanced Development (ISTAD)",
			shortName: "ISTAD",
			logoPath: "/images/schools/istad.png",
			websiteLabel: "istad.co",
			websiteUrl: "https://www.cstad.edu.kh",
			period: "2025 – 2026",
			statusBadge: "CURRENT",
			location: "Phnom Penh, KH",
			summary:
				"Intensive software engineering training bridging Spring Boot microservices, event-driven Kafka/CDC architecture, OAuth2 security, Next.js PWAs, and automated cloud CI/CD delivery.",
			programs: [
				{
					id: "istad-fullstack",
					title:
						"Full-Stack Web Development Program (Supported by MPTC & CBRD Fund)",
					badge: "COMPLETED",
					filterStatus: "completed",
				},
				{
					id: "istad-microservices",
					title: "Advanced Microservices & Polyglot Software Engineering",
					badge: "IN PROGRESS",
					filterStatus: "active",
				},
			],
		},
		{
			nodeNumber: "02",
			categoryLabel: "UNDERGRADUATE DEGREE",
			institution: "Royal University of Phnom Penh (RUPP)",
			shortName: "RUPP",
			logoPath: "/images/schools/rupp.png",
			websiteLabel: "rupp.edu.kh",
			websiteUrl: "https://www.rupp.edu.kh",
			period: "2022 – 2026",
			statusBadge: "CURRENT",
			location: "Phnom Penh, KH",
			summary:
				"Undergraduate Computer Science and Engineering curriculum focused on algorithms, data structures, relational database systems, computer networks, and scalable software design.",
			programs: [
				{
					id: "rupp-bsc",
					title:
						"B.Sc. in Computer Science & Engineering (Cohort ITE-Gen3, Class A)",
					badge: "4TH YEAR",
					filterStatus: "active",
				},
			],
		},
	] satisfies EducationInstitutionNode[],

	techStackCategories: [
		{
			id: "spring-backend",
			slug: "spring-backend",
			label: "Spring & Backend",
			summary: "JVM microservices, Reactive Spring & polyglot RPC services",
			items: [
				{
					name: "Java (21 / 25)",
					icon: "java",
					level: "CORE",
					segments: 5,
					roleNote: "Virtual threads, records & domain modeling",
				},
				{
					name: "Spring Boot (3.x / 4.x)",
					icon: "springboot",
					level: "CORE",
					segments: 5,
					roleNote: "Microservices, Actuator & production APIs",
				},
				{
					name: "Reactive Spring (WebFlux & R2DBC)",
					icon: "spring",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Non-blocking HTTP & reactive SQL access",
				},
				{
					name: "Spring Cloud (Gateway & Config)",
					icon: "springcloud",
					level: "CORE",
					segments: 5,
					roleNote: "API routing, rate limiting & centralized config",
				},
				{
					name: "Spring Security & OAuth2 Auth Server",
					icon: "springsecurity",
					level: "CORE",
					segments: 5,
					roleNote: "OIDC, PKCE, JWT & social login",
				},
				{
					name: "Python 3.14",
					icon: "python",
					level: "ADVANCED",
					segments: 4,
					roleNote: "Async services, data tooling & automation",
				},
				{
					name: "FastAPI",
					icon: "fastapi",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Typed async Python REST & gRPC services",
				},
				{
					name: "gRPC & Protocol Buffers",
					icon: "grpc",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Versioned Buf BSR service contracts",
				},
			],
		},
		{
			id: "architecture-patterns",
			slug: "architecture",
			label: "Architecture & Patterns",
			summary: "Domain isolation, service boundaries & data consistency",
			items: [
				{
					name: "Clean Architecture",
					icon: "cleanarch",
					level: "CORE",
					segments: 5,
					roleNote: "Framework-independent use cases",
				},
				{
					name: "Hexagonal Architecture",
					icon: "hexagonal",
					level: "CORE",
					segments: 5,
					roleNote: "Ports & adapters isolating infrastructure",
				},
				{
					name: "Domain-Driven Design (DDD)",
					icon: "ddd",
					level: "CORE",
					segments: 5,
					roleNote: "Bounded contexts, aggregates & domain events",
				},
				{
					name: "Microservices Architecture",
					icon: "microservices",
					level: "CORE",
					segments: 5,
					roleNote: "Service discovery, gateway BFF & resilience",
				},
				{
					name: "Event-Driven Architecture",
					icon: "eda",
					level: "PRODUCTION",
					segments: 5,
					roleNote: "Async pub/sub & transactional outbox",
				},
				{
					name: "CQRS & Change Data Capture",
					icon: "cqrs",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Read/write separation via Debezium logs",
				},
			],
		},
		{
			id: "data-streaming",
			slug: "data-streaming",
			label: "Data & Streaming",
			summary: "Relational, NoSQL, search engines & CDC pipelines",
			items: [
				{
					name: "Apache Kafka",
					icon: "kafka",
					level: "CORE",
					segments: 5,
					roleNote: "KRaft event streaming & consumer groups",
				},
				{
					name: "Debezium Connect",
					icon: "debezium",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "WAL Change Data Capture connectors",
				},
				{
					name: "PostgreSQL (PostGIS)",
					icon: "postgresql",
					level: "CORE",
					segments: 5,
					roleNote: "Primary OLTP database & spatial queries",
				},
				{
					name: "MongoDB",
					icon: "mongodb",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Reactive document persistence",
				},
				{
					name: "Oracle DB",
					icon: "oracle",
					level: "ADVANCED",
					segments: 4,
					roleNote: "Relational sink & enterprise SQL",
				},
				{
					name: "Redis",
					icon: "redis",
					level: "CORE",
					segments: 5,
					roleNote: "Distributed cache, rate limits & sessions",
				},
				{
					name: "Elasticsearch",
					icon: "elasticsearch",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Full-text search projections from CDC",
				},
				{
					name: "Meilisearch",
					icon: "meilisearch",
					level: "PRODUCTION",
					segments: 5,
					roleNote: "Typo-tolerant Khmer & English search",
				},
				{
					name: "MinIO (S3)",
					icon: "minio",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "S3-compatible object storage",
				},
				{
					name: "Apache Spark / Iceberg",
					icon: "spark",
					level: "ADVANCED",
					segments: 4,
					roleNote: "Lakehouse tables & analytics sinks",
				},
			],
		},
		{
			id: "frontend-mobile",
			slug: "frontend-mobile",
			label: "Frontend & Mobile",
			summary: "Next.js monorepos, PWAs & cross-platform clients",
			items: [
				{
					name: "TypeScript",
					icon: "typescript",
					level: "CORE",
					segments: 5,
					roleNote: "Strict types across UI & API clients",
				},
				{
					name: "React",
					icon: "react",
					level: "CORE",
					segments: 5,
					roleNote: "Server & Client component architecture",
				},
				{
					name: "Next.js 16 (App Router)",
					icon: "nextjs",
					level: "CORE",
					segments: 5,
					roleNote: "RSC, PWAs & static/edge builds",
				},
				{
					name: "Tailwind CSS",
					icon: "tailwindcss",
					level: "CORE",
					segments: 5,
					roleNote: "Token-based responsive styling",
				},
				{
					name: "Turborepo",
					icon: "turborepo",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Multi-app monorepo build orchestration",
				},
				{
					name: "TanStack Table",
					icon: "tanstack",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Data tables for admin dashboards",
				},
				{
					name: "Flutter",
					icon: "flutter",
					level: "ADVANCED",
					segments: 3,
					roleNote: "Cross-platform mobile apps",
				},
			],
		},
		{
			id: "cloud-devops",
			slug: "cloud-devops",
			label: "Cloud & DevOps",
			summary: "Secrets, service discovery, CI/CD & cloud hosting",
			items: [
				{
					name: "AWS (EC2, ECS Fargate)",
					icon: "aws",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Compute, ECR registries & load balancing",
				},
				{
					name: "GCP",
					icon: "gcp",
					level: "ADVANCED",
					segments: 4,
					roleNote: "Cloud compute & container services",
				},
				{
					name: "Docker & Docker Compose",
					icon: "docker",
					level: "CORE",
					segments: 5,
					roleNote: "Multi-stage container builds & compose stacks",
				},
				{
					name: "HashiCorp Vault",
					icon: "vault",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Secret leasing & Spring Cloud Vault",
				},
				{
					name: "HashiCorp Consul",
					icon: "consul",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Service registry & health checks",
				},
				{
					name: "Traefik",
					icon: "traefik",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Reverse proxy & automated TLS",
				},
				{
					name: "Nginx",
					icon: "nginx",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Reverse proxy, TLS & static caching",
				},
				{
					name: "Jenkins",
					icon: "jenkins",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Automated CI/CD deployment pipelines",
				},
				{
					name: "GitHub Actions",
					icon: "githubactions",
					level: "CORE",
					segments: 5,
					roleNote: "Automated lint, test & release workflows",
				},
				{
					name: "Nexus Repository",
					icon: "nexus",
					level: "PRODUCTION",
					segments: 4,
					roleNote: "Private Maven & Docker artifact registry",
				},
				{
					name: "Cloudflare",
					icon: "cloudflare",
					level: "CORE",
					segments: 5,
					roleNote: "DNS, Zero Trust tunnels & edge protection",
				},
			],
		},
	] satisfies TechStackCategory[],

	// Replace placeholder SVGs in public/images/certs/ with scanned certificate images when ready.
	certifications: [
		{
			id: "cert-istad-fullstack",
			code: "ISTAD-FSWD-G2-2026",
			status: "VERIFIED",
			date: "September 2026",
			title: "Full-Stack Web Development Program",
			issuer:
				"Ministry of Post & Telecommunications (MPTC), CBRD Fund & ISTAD",
			description:
				"Scholarship credential covering Spring Boot APIs, Keycloak OIDC authentication, Next.js PWA frontends, PostgreSQL/PostGIS, and AWS CI/CD deployments.",
			imagePath: "/images/certs/istad-fullstack-placeholder.svg",
			isPlaceholderScan: true,
			skills: [
				"Spring Boot",
				"Next.js PWA",
				"Keycloak OIDC",
				"PostgreSQL & PostGIS",
				"Meilisearch",
				"Jenkins & AWS",
			],
		},
		{
			id: "cert-istad-microservices",
			code: "ISTAD-MS-ITE3-2026",
			status: "IN PROGRESS",
			date: "In Progress • 2026",
			title: "Advanced Microservices & Polyglot Software Engineering",
			issuer:
				"Institute of Science and Technology Advanced Development (ISTAD)",
			description:
				"Advanced engineering track focused on Java 25, Spring Boot 4, Hexagonal & Clean Architecture, DDD, OAuth2 Authorization Server, gRPC, Kafka KRaft, and Debezium CDC.",
			imagePath: "/images/certs/istad-microservices-placeholder.svg",
			isPlaceholderScan: true,
			skills: [
				"Java 25 & Spring Boot 4",
				"Hexagonal / DDD",
				"Spring Auth Server",
				"gRPC & FastAPI",
				"Kafka + Debezium CDC",
				"Consul & Vault",
			],
		},
	] satisfies CertificationItem[],

	projects: [
		{
			id: "istad-ite-platform",
			index: "01",
			title: "ISTAD ITE Platform",
			tagline:
				"Polyglot Distributed Microservices & Event-Driven E-Commerce Platform",
			description:
				"Distributed commerce and Lakehouse platform built with Java 25, Spring Boot 4, Hexagonal Architecture, and DDD, connecting OAuth2 PKCE IAM, gRPC Python services, Kafka + Debezium CDC pipelines, and Stripe + Bakong KHQR payments.",
			period: "Oct 2026 – Dec 2026",
			statusBadge: "FLAGSHIP",
			featured: true,
			liveDomainLabel: "istad-ite-platform.mesh",
			githubUrl: "https://github.com/thorniedev/istad-ite-platform-learn",
			architectureLayers: [
				{
					layer: "EDGE & MONOREPO",
					components: "Next.js 16 Turborepo • Spring Cloud Gateway",
					protocol: "HTTPS • OAuth2 BFF",
				},
				{
					layer: "IAM & CORE DOMAINS",
					components:
						"Spring Auth Server • Order / Catalog / Payment (Stripe + Bakong KHQR)",
					protocol: "Java 25 • Hexagonal DDD",
				},
				{
					layer: "POLYGLOT RPC",
					components: "Buf BSR Contracts ↔ Python 3.14 FastAPI Analytics",
					protocol: "gRPC • Consul Mesh",
				},
				{
					layer: "CDC & LAKEHOUSE",
					components:
						"PostgreSQL → Debezium + Kafka KRaft → Elasticsearch, Oracle & Databricks",
					protocol: "WAL CDC • CQRS",
				},
			],
			highlights: [
				"Built a custom Spring Authorization Server (OAuth2 + PKCE and social login) integrated with HashiCorp Vault secrets and Consul service discovery.",
				"Connected Java 25 / Spring Boot 4 hexagonal domain services to Python FastAPI analytics via Buf BSR gRPC contracts alongside Stripe and Bakong KHQR payments.",
				"Configured Kafka KRaft + Debezium CDC pipelines streaming PostgreSQL changes into Elasticsearch, Oracle DB, and Databricks Lakehouse tables.",
			],
			techPills: [
				{ name: "Java 25", icon: "java" },
				{ name: "Spring Boot 4", icon: "springboot" },
				{ name: "Hexagonal / DDD", icon: "hexagonal" },
				{ name: "Spring Cloud", icon: "springcloud" },
				{ name: "gRPC", icon: "grpc" },
				{ name: "FastAPI", icon: "fastapi" },
				{ name: "Apache Kafka", icon: "kafka" },
				{ name: "Debezium CDC", icon: "debezium" },
				{ name: "Consul & Vault", icon: "vault" },
				{ name: "Stripe & KHQR", icon: "stripe" },
				{ name: "Next.js 16", icon: "nextjs" },
				{ name: "Turborepo", icon: "turborepo" },
			],
			repos: [
				{
					label: "thorniedev/istad-ite-platform-learn",
					url: "https://github.com/thorniedev/istad-ite-platform-learn",
				},
				{
					label: "thorniedev/spring-microservices",
					url: "https://github.com/thorniedev/spring-microservices",
				},
			],
		},
		{
			id: "mhoub-ahar",
			index: "02",
			title: "FoodHub / ម្ហូបអាហារ",
			tagline:
				"Khmer Food Discovery & Allergen-Safe Recommendation Platform",
			description:
				"Full-stack Khmer culinary discovery PWA combining allergen-aware meal recommendations, typo-tolerant Meilisearch indexing, and PostGIS restaurant search behind Keycloak OIDC and AWS CI/CD.",
			period: "Jul 2026 – Sep 2026",
			statusBadge: "LIVE",
			featured: true,
			liveUrl: "https://mhoubahar.store",
			liveDomainLabel: "mhoubahar.store",
			githubUrl: "https://github.com/thorniedev/foodhub-frontend",
			architectureLayers: [
				{
					layer: "CLIENT & ADMIN",
					components: "Next.js PWA Storefront + FoodHub Admin Console",
					protocol: "HTTPS • Traefik Proxy",
				},
				{
					layer: "IDENTITY & SECRETS",
					components: "Keycloakify OIDC Realm + HashiCorp Vault",
					protocol: "OAuth2 / OIDC • RBAC",
				},
				{
					layer: "CORE API & SEARCH",
					components: "Spring Boot REST API • Meilisearch • PostGIS",
					protocol: "Allergen Filter • Geo",
				},
				{
					layer: "STORAGE & CI/CD",
					components: "MinIO S3 Media • Jenkins Pipelines on AWS EC2",
					protocol: "Automated Deploy",
				},
			],
			highlights: [
				"Implemented allergen-safe dish filtering and fast Khmer/English search using Meilisearch and PostgreSQL/PostGIS spatial queries.",
				"Customized SSO authentication with Keycloakify OIDC and managed runtime secrets through HashiCorp Vault behind Traefik TLS.",
				"Automated container builds and deployments to AWS EC2 using Jenkins CI/CD pipelines.",
			],
			techPills: [
				{ name: "Spring Boot", icon: "springboot" },
				{ name: "Next.js PWA", icon: "nextjs" },
				{ name: "Keycloakify", icon: "keycloak" },
				{ name: "PostgreSQL", icon: "postgresql" },
				{ name: "Meilisearch", icon: "meilisearch" },
				{ name: "MinIO", icon: "minio" },
				{ name: "HashiCorp Vault", icon: "vault" },
				{ name: "Traefik", icon: "traefik" },
				{ name: "Jenkins", icon: "jenkins" },
				{ name: "AWS", icon: "aws" },
			],
			repos: [
				{
					label: "thorniedev/foodhub-frontend",
					url: "https://github.com/thorniedev/foodhub-frontend",
				},
				{
					label: "thorniedev/foodhub-admin",
					url: "https://github.com/thorniedev/foodhub-admin",
				},
			],
		},
		{
			id: "icheck",
			index: "03",
			title: "iCheck Digital Attendance",
			tagline:
				"QR Code & GPS-Verified Digital Attendance Management System",
			description:
				"Digital attendance platform replacing paper check-ins with rotating time-bound QR tokens and client GPS geofence verification for classrooms and teams.",
			period: "Jun 2026",
			statusBadge: "LIVE",
			featured: true,
			liveUrl: "https://icheck.today",
			liveDomainLabel: "icheck.today",
			previewImage: "/projectimg/icheck.png",
			architectureLayers: [
				{
					layer: "WEB CLIENT",
					components: "Next.js Scanner & Instructor Dashboard",
					protocol: "Geolocation API • QR",
				},
				{
					layer: "VERIFICATION API",
					components: "Spring Boot REST API • Rotating Token Validator",
					protocol: "Haversine Geofence",
				},
				{
					layer: "PERSISTENCE",
					components: "PostgreSQL Attendance Ledger & Reports",
					protocol: "Relational Storage",
				},
			],
			highlights: [
				"Prevented proxy check-ins by pairing short-lived rotating QR tokens with Haversine GPS geofence validation.",
				"Built instructor dashboards for live attendance tracking, late-arrival rules, and exportable reports.",
				"Developed Spring Boot REST endpoints backed by PostgreSQL and mobile-friendly Next.js check-in flows.",
			],
			techPills: [
				{ name: "Spring Boot", icon: "springboot" },
				{ name: "Next.js", icon: "nextjs" },
				{ name: "TypeScript", icon: "typescript" },
				{ name: "Tailwind CSS", icon: "tailwindcss" },
				{ name: "PostgreSQL", icon: "postgresql" },
			],
			repos: [
				{
					label: "github.com/thorniedev",
					url: "https://github.com/thorniedev",
				},
			],
		},
	] satisfies ProjectShowcaseItem[],

	socials: [
		{
			id: "github",
			label: "GitHub",
			href: "https://github.com/thorniedev",
			handle: "@thorniedev",
		},
		{
			id: "linkedin",
			label: "LinkedIn",
			href: "https://www.linkedin.com/in/kim-chanthorn",
			handle: "in/kim-chanthorn",
		},
		{
			id: "telegram",
			label: "Telegram",
			href: "https://t.me/Thornkim_21",
			handle: "@Thornkim_21",
		},
		{
			id: "email",
			label: "Email",
			href: "mailto:kimchanthon46@gmail.com",
			handle: "kimchanthon46@gmail.com",
		},
	] satisfies SocialLink[],

	githubTelemetry: {
		username: "thorniedev",
		profileUrl: "https://github.com/thorniedev",
		yearlyContributions: 1032,
		publicRepos: 39,
		activeDays: 100,
		rangeLabel: "Dec 2025 – Dec 2026",
		startDate: "2025-12-17",
		contributionLevels:
			"0000001100000100000010100010000000000000000010000000000000000000000000000000010001100000000000100011000000000010000000000000110000000000000101000010000011121001134101111110011132134421010101010014100001011110000000000000000000000000001000001102321111111122111111001111001000210110000000000000000111000001000100000011000001000000000000000000000000000000000000000000",
		recentRepo: {
			name: "istad-ite-platform-learn",
			url: "https://github.com/thorniedev/istad-ite-platform-learn",
			branch: "main",
			commits: [
				{
					sha: "3069ad6",
					date: "2026-11-03",
					message: "feat(config): configure git token via environment variable",
					url: "https://github.com/thorniedev/istad-ite-platform-learn/commit/3069ad6",
				},
				{
					sha: "68b8684",
					date: "2026-10-28",
					message: "Ignore nested configuration-repo",
					url: "https://github.com/thorniedev/istad-ite-platform-learn/commit/68b8684",
				},
				{
					sha: "50a3dcc",
					date: "2026-10-28",
					message:
						"implement configuration management with profile[native, git]",
					url: "https://github.com/thorniedev/istad-ite-platform-learn/commit/50a3dcc",
				},
				{
					sha: "e4f9c8b",
					date: "2026-10-27",
					message:
						"First Implement Customer Service using DDD, Hexagonal, and Clean Architecture",
					url: "https://github.com/thorniedev/istad-ite-platform-learn/commit/e4f9c8b",
				},
			],
		},
		activeRepos: [
			{
				name: "istad-ite-platform-learn",
				language: "Java",
				updatedAt: "2026-11-17",
				description:
					"Multi-module microservices ecosystem with DDD, Clean/Hexagonal Architecture, Spring Cloud Config, and Kafka CDC.",
				url: "https://github.com/thorniedev/istad-ite-platform-learn",
			},
			{
				name: "spring-microservices",
				language: "Java",
				updatedAt: "2026-10-26",
				description:
					"Spring Boot, Spring Cloud, Oracle/PostgreSQL/MongoDB, Apache Kafka, HashiCorp Vault, OIDC, Docker, and Grafana.",
				url: "https://github.com/thorniedev/spring-microservices",
			},
			{
				name: "portfolio",
				language: "TypeScript",
				updatedAt: "2026-09-21",
				description:
					"Personal engineering portfolio built with Next.js App Router, Tailwind CSS, and static export pipelines.",
				url: "https://github.com/thorniedev/portfolio",
			},
			{
				name: "springDataMongo",
				language: "Java",
				updatedAt: "2026-09-21",
				description:
					"Reactive and document persistence patterns with Spring Data MongoDB and domain repository abstractions.",
				url: "https://github.com/thorniedev/springDataMongo",
			},
			{
				name: "foodhub-frontend",
				language: "TypeScript",
				updatedAt: "2026-09-13",
				description:
					"Customer-facing Next.js PWA storefront for Khmer culinary discovery, search, and recommendations.",
				url: "https://github.com/thorniedev/foodhub-frontend",
			},
			{
				name: "foodhub-admin",
				language: "TypeScript",
				updatedAt: "2026-09-13",
				description:
					"Operations console for menu management, geospatial indexing, and moderation workflows.",
				url: "https://github.com/thorniedev/foodhub-admin",
			},
		],
	} satisfies GitHubTelemetry,
};
