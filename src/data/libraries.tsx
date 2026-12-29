import {
	Activity,
	ArrowLeftRight,
	Bell,
	BookText,
	Boxes,
	Braces,
	ChartLine,
	CircleAlert,
	Cloud,
	CloudCog,
	Compass,
	Container,
	Database,
	DatabaseZap,
	Earth,
	FileCog,
	FileText,
	Fingerprint,
	FlagTriangleRight,
	FlaskConical,
	Globe,
	HardDrive,
	KeyRound,
	Languages,
	Layers,
	LayoutTemplate,
	Lightbulb,
	ListFilter,
	Lock,
	MapPin,
	MessageSquarePlus,
	MessageSquareText,
	Milestone,
	MonitorSmartphone,
	Network,
	Palette,
	Radio,
	Ruler,
	ScrollText,
	SearchCheck,
	Server,
	ServerCog,
	Settings2,
	Shapes,
	Shield,
	ShieldCheck,
	SlidersHorizontal,
	Smartphone,
	Sparkles,
	SpellCheck,
	Terminal,
	TextSearch,
	Users,
	Webhook,
	Workflow,
	Wrench,
	Zap,
} from 'lucide-react'

export const categories = [
	'CLI',
	'React',
	'Native',
	'NestJS',
	'Frontend Utilities',
	'Backend Utilities',
	'Shared',
	'DevOps',
	'Docker',
	'Skills',
] as const

/** Twelve hues 30° apart — the `--library-*` tokens in index.css. */
const LIBRARY_HUES = [
	'red',
	'orange',
	'amber',
	'lime',
	'green',
	'teal',
	'cyan',
	'sky',
	'blue',
	'violet',
	'magenta',
	'rose',
] as const

export const libraries = [
	{
		category: 'React' as const,
		description:
			'Accessible, customizable web UI components with built-in dark mode and full TypeScript support.',
		href: '/libs/react-ui' as const,
		icon: <Palette size={20} />,
		name: '@turystack/react-ui',
		tagline: 'React UI',
	},
	{
		category: 'React' as const,
		description:
			'Semantic icons with a stable API for web applications, backed by Solar Icons.',
		href: '/libs/react-icons' as const,
		icon: <Sparkles size={20} />,
		name: '@turystack/react-icons',
		tagline: 'React Icons',
	},
	{
		category: 'React' as const,
		description:
			'Line, area, bar and donut charts plus KPI sparklines, painted with react-ui tokens.',
		href: '/libs/react-charts' as const,
		icon: <ChartLine size={20} />,
		name: '@turystack/react-charts',
		tagline: 'React Charts',
	},
	{
		category: 'Native' as const,
		description:
			'One component contract for SwiftUI and Compose: same props, each platform its own behaviour.',
		href: '/libs/native-ui' as const,
		icon: <Smartphone size={20} />,
		name: '@turystack/native-ui',
		tagline: 'Native UI',
	},
	{
		category: 'Native' as const,
		description:
			'Native screens under native-ui’s providers, and E2E scenarios over Maestro with a video and a screenshot per step.',
		href: '/libs/native-testing' as const,
		icon: <MonitorSmartphone size={20} />,
		name: '@turystack/native-testing',
		tagline: 'Native Testing',
	},
	{
		category: 'Native' as const,
		description:
			'One config file for the iPhone and Android apps: projects, icons, clients, texts, builds and a gateway for real devices.',
		href: '/libs/native-config' as const,
		icon: <Settings2 size={20} />,
		name: '@turystack/native-config',
		tagline: 'Native Config',
	},
	{
		category: 'Native' as const,
		description:
			'The review bar for iPhone and Android apps in development: mark a screen on the device, leave a comment for an agent to resolve.',
		href: '/libs/native-reviewer' as const,
		icon: <MessageSquarePlus size={20} />,
		name: '@turystack/native-reviewer',
		tagline: 'Native Screen Review',
	},

	{
		category: 'Native' as const,
		description:
			"react-i18n's component messages and library error words for SwiftUI and Compose, generated with a divergence check.",
		href: '/libs/native-i18n' as const,
		icon: <Languages size={20} />,
		name: '@turystack/native-i18n',
		tagline: 'Native i18n',
	},
	{
		category: 'Native' as const,
		description:
			'One OpenAPI document becomes Swift and Kotlin types, validation, a client and server state.',
		href: '/libs/native-molda' as const,
		icon: <Layers size={20} />,
		name: '@turystack/native-molda',
		tagline: 'Native Molda',
	},
	{
		category: 'Backend Utilities' as const,
		description:
			'Class decorator that registers entities with superjson for type-safe serialization across boundaries.',
		href: '/libs/entity' as const,
		icon: <Wrench size={20} />,
		name: '@turystack/entity',
		tagline: 'Entity',
	},
	{
		category: 'Backend Utilities' as const,
		description:
			'Type-safe exception classes with stable domain codes, metadata, and explicit HTTP status mapping.',
		href: '/libs/exceptions' as const,
		icon: <CircleAlert size={20} />,
		name: '@turystack/exceptions',
		tagline: 'Exceptions',
	},
	{
		category: 'Backend Utilities' as const,
		description:
			'Orchestrator for distributed compensating transactions with LIFO rollback and structured logging.',
		href: '/libs/saga' as const,
		icon: <Wrench size={20} />,
		name: '@turystack/saga',
		tagline: 'Saga',
	},
	{
		category: 'NestJS' as const,
		description:
			'An answer kept ready for several processes, on DynamoDB or Redis, with groups that drop many entries at once and method-level decorators.',
		href: '/libs/nestjs-cache' as const,
		icon: <Zap size={20} />,
		name: '@turystack/nestjs-cache',
		tagline: 'NestJS Cache',
	},
	{
		category: 'NestJS' as const,
		description:
			'Schema-first typed config: zod-validated process.env at boot with a fully typed get() — no getOrThrow, optionals are | null.',
		href: '/libs/nestjs-config' as const,
		icon: <SlidersHorizontal size={20} />,
		name: '@turystack/nestjs-config',
		tagline: 'NestJS Config',
	},
	{
		category: 'NestJS' as const,
		description:
			'Typed schema builder with per-table repositories and a transactional decorator. Two engines: PostgreSQL through Drizzle, and DynamoDB.',
		href: '/libs/nestjs-database' as const,
		icon: <Database size={20} />,
		name: '@turystack/nestjs-database',
		tagline: 'NestJS Database',
	},
	{
		category: 'NestJS' as const,
		description:
			'Distributed locks on DynamoDB or Redis, with a time to live that long work can renew, a wait timeout and a decorator.',
		href: '/libs/nestjs-lock' as const,
		icon: <Lock size={20} />,
		name: '@turystack/nestjs-lock',
		tagline: 'NestJS Lock',
	},
	{
		category: 'NestJS' as const,
		description:
			'Structured logging with Elasticsearch and CloudWatch adapters and a global redact. Extends NestJS ConsoleLogger.',
		href: '/libs/nestjs-logger' as const,
		icon: <FileText size={20} />,
		name: '@turystack/nestjs-logger',
		tagline: 'NestJS Logger',
	},
	{
		category: 'NestJS' as const,
		description:
			'Request-scoped context (correlation id, actor, tenant) propagated across use-cases, events and handlers via AsyncLocalStorage.',
		href: '/libs/nestjs-context' as const,
		icon: <Network size={20} />,
		name: '@turystack/nestjs-context',
		tagline: 'NestJS Context',
	},
	{
		category: 'NestJS' as const,
		description:
			'Timeout, retry with exponential backoff and circuit breaker decorators for calls that leave the process.',
		href: '/libs/nestjs-resilience' as const,
		icon: <ShieldCheck size={20} />,
		name: '@turystack/nestjs-resilience',
		tagline: 'NestJS Resilience',
	},
	{
		category: 'NestJS' as const,
		description: 'Named fetch clients with retry, timeout and circuit breaker.',
		href: '/libs/nestjs-http' as const,
		icon: <Globe size={20} />,
		name: '@turystack/nestjs-http',
		tagline: 'NestJS HTTP',
	},
	{
		category: 'NestJS' as const,
		description:
			'Translations for what the backend sends — emails — over use-intl, one cached, typed t per locale.',
		href: '/libs/nestjs-i18n' as const,
		icon: <MessageSquareText size={20} />,
		name: '@turystack/nestjs-i18n',
		tagline: 'NestJS i18n',
	},
	{
		category: 'NestJS' as const,
		description:
			'Typed topics sent with one call and delivered by one worker to the in-app inbox, e-mail, WhatsApp, push and realtime (AppSync Events), with preferences, calculated alerts and the inbox routes.',
		href: '/libs/nestjs-notifications' as const,
		icon: <Bell size={20} />,
		name: '@turystack/nestjs-notifications',
		tagline: 'NestJS Notifications',
	},
	{
		category: 'NestJS' as const,
		description:
			'Idempotency keys for repeatable requests and redeliverable events, on DynamoDB or Redis. Replays the first result or skips the repeat.',
		href: '/libs/nestjs-idempotency' as const,
		icon: <Fingerprint size={20} />,
		name: '@turystack/nestjs-idempotency',
		tagline: 'NestJS Idempotency',
	},
	{
		category: 'NestJS' as const,
		description:
			'Events on one EventBridge bus: shared contracts, a publisher for the API, typed handlers for the workers, and the generated SST stack.',
		href: '/libs/nestjs-events' as const,
		icon: <Radio size={20} />,
		name: '@turystack/nestjs-events',
		tagline: 'NestJS Events',
	},
	{
		category: 'NestJS' as const,
		description:
			'Limits per person across several processes, on DynamoDB or Redis: a fixed window whose refusal says how long to wait.',
		href: '/libs/nestjs-rate-limit' as const,
		icon: <Shield size={20} />,
		name: '@turystack/nestjs-rate-limit',
		tagline: 'NestJS Rate Limit',
	},
	{
		category: 'NestJS' as const,
		description:
			'NestJS bootstrap factory with Swagger/OpenAPI, Scalar reference, Zod validation, and response transforms (field projection, blacklist, error messages).',
		href: '/libs/nestjs-server' as const,
		icon: <Server size={20} />,
		name: '@turystack/nestjs-server',
		tagline: 'NestJS Server',
	},
	{
		category: 'NestJS' as const,
		description:
			'Runs the same API as AWS Lambda functions, one per audience and domain, with no change to controllers or use-cases.',
		href: '/libs/nestjs-serverless' as const,
		icon: <CloudCog size={20} />,
		name: '@turystack/nestjs-serverless',
		tagline: 'NestJS Serverless',
	},
	{
		category: 'NestJS' as const,
		description:
			'JWT authentication and CASL-based ACL for NestJS with guard decorators and organization/workspace scoping.',
		href: '/libs/nestjs-access' as const,
		icon: <KeyRound size={20} />,
		name: '@turystack/nestjs-access',
		tagline: 'NestJS Access',
	},
	{
		category: 'NestJS' as const,
		description:
			'Context-driven object storage: typed contexts, generic sign-upload and sign-download routes, temp → commit flow. AWS S3 built-in.',
		href: '/libs/nestjs-storage' as const,
		icon: <HardDrive size={20} />,
		name: '@turystack/nestjs-storage',
		tagline: 'NestJS Storage',
	},
	{
		category: 'NestJS' as const,
		description:
			'One call to a language model by role: Anthropic, OpenAI or Gemini, the answer typed by a schema, with an optional review.',
		href: '/libs/nestjs-ai' as const,
		icon: <Sparkles size={20} />,
		name: '@turystack/nestjs-ai',
		tagline: 'NestJS AI',
	},
	{
		category: 'NestJS' as const,
		description:
			'The address of a postal code behind one port, with the generic route on each audience. ViaCEP for Brazil, fixed data for tests.',
		href: '/libs/nestjs-postal-address' as const,
		icon: <MapPin size={20} />,
		name: '@turystack/nestjs-postal-address',
		tagline: 'NestJS Postal Address',
	},
	{
		category: 'NestJS' as const,
		description:
			'Bulk import and export in stream: CSV, JSON and JSONL from a URL to a multipart upload. Every row recorded; resumes by byte range.',
		href: '/libs/nestjs-file-transfer' as const,
		icon: <ArrowLeftRight size={20} />,
		name: '@turystack/nestjs-file-transfer',
		tagline: 'NestJS File Transfer',
	},
	{
		category: 'NestJS' as const,
		description:
			'Full-text search behind one contract: declared indexes, query-dsl filters, facets. PostgreSQL by default; OpenSearch and Elasticsearch.',
		href: '/libs/nestjs-search' as const,
		icon: <TextSearch size={20} />,
		name: '@turystack/nestjs-search',
		tagline: 'NestJS Search',
	},
	{
		category: 'NestJS' as const,
		description:
			'The audit trail: one append-only table, a closed catalogue of actions and one generic worker fed by every event of the project. Who acted comes from the envelope.',
		href: '/libs/nestjs-audit' as const,
		icon: <ScrollText size={20} />,
		name: '@turystack/nestjs-audit',
		tagline: 'NestJS Audit',
	},
	{
		category: 'NestJS' as const,
		description:
			'Authorization Code + PKCE server for NestJS, issuing the session as httpOnly cookies.',
		href: '/libs/nestjs-oauth' as const,
		icon: <Lock size={20} />,
		name: '@turystack/nestjs-oauth',
		tagline: 'NestJS OAuth',
	},
	{
		category: 'NestJS' as const,
		description:
			'The test audience of the API: runs, a ledger, test tenants, seed and cleanup, plus provider cleaners and the E2E client.',
		href: '/libs/nestjs-testing' as const,
		icon: <FlaskConical size={20} />,
		name: '@turystack/nestjs-testing',
		tagline: 'NestJS Testing',
	},
	{
		category: 'NestJS' as const,
		description:
			'Social OAuth identity resolution for Google, Facebook, Microsoft, and Apple with normalized profile output.',
		href: '/libs/nestjs-social-auth' as const,
		icon: <Users size={20} />,
		name: '@turystack/nestjs-social-auth',
		tagline: 'NestJS Social Auth',
	},
	{
		category: 'NestJS' as const,
		description:
			'CloudWatch-first metrics via EMF: fire-and-forget counters, gauges, durations, and a @Measure decorator. Local adapter built-in.',
		href: '/libs/nestjs-observability' as const,
		icon: <Activity size={20} />,
		name: '@turystack/nestjs-observability',
		tagline: 'NestJS Observability',
	},
	{
		/**
		 * Shared, not backend.
		 *
		 * The same schema validates the request body and the form that fills it —
		 * that is the whole point of the package, and filing it under Backend
		 * hides it from the half of the readers who need it most.
		 */
		category: 'Shared' as const,
		description:
			'Zod schemas for entity fields — required text, money, dates, coordinates, uploads and Brazilian documents — one definition behind both the request body and the form.',
		href: '/libs/fields' as const,
		icon: <SpellCheck size={20} />,
		name: '@turystack/fields',
		tagline: 'Fields',
	},
	{
		/**
		 * Shared: pure math with no runtime dependency — the API rounds a fee
		 * and the form formats the same amount with the same function.
		 */
		category: 'Shared' as const,
		description:
			'Pure unit math — durations and calendar days in a zone, money in ISO minor units, geographic distance and byte sizes — with every unit named.',
		href: '/libs/units' as const,
		icon: <Ruler size={20} />,
		name: '@turystack/units',
		tagline: 'Units',
	},
	{
		/** Shared: the API and the screens repeat the same few lines. */
		category: 'Shared' as const,
		description:
			'The few list, object, number and control helpers every project repeats, with exact types.',
		href: '/libs/utils' as const,
		icon: <ListFilter size={20} />,
		name: '@turystack/utils',
		tagline: 'Utils',
	},
	{
		/**
		 * Shared, not backend.
		 *
		 * The backend parses the query string with these schemas and the
		 * frontend writes it with their serializers — one grammar on both ends.
		 */
		category: 'Shared' as const,
		description:
			'Zod schemas and a URL codec for list filters, search, sort and pagination — parsed by the API, written by the frontend.',
		href: '/libs/query-dsl' as const,
		icon: <Wrench size={20} />,
		name: '@turystack/query-dsl',
		tagline: 'Query DSL',
	},
	{
		/**
		 * Shared: the same locale rules run in the browser and in Node, and both
		 * kinds of app write their messages against LocaleMessages.
		 */
		category: 'Shared' as const,
		description:
			'Locale resolution, Accept-Language parsing and LocaleMessages for complete locales, for the browser and the server.',
		href: '/libs/i18n' as const,
		icon: <Earth size={20} />,
		name: '@turystack/i18n',
		tagline: 'i18n',
	},
	{
		/**
		 * Shared, not frontend.
		 *
		 * The generated SDK runs on fetch alone: e2e tests and tools call an API
		 * through it. A web app's hooks come from react-query-sdk.
		 */
		category: 'Shared' as const,
		description:
			'Generates a typed, dependency-free SDK from any OpenAPI document — sdk.tag.operation(), for e2e tests and tools.',
		href: '/libs/openapi-sdk' as const,
		icon: <Braces size={20} />,
		name: '@turystack/openapi-sdk',
		tagline: 'OpenAPI SDK',
	},
	{
		category: 'React' as const,
		description:
			'Reusable React hooks for state, data, and browser APIs shared by turystack frontends.',
		href: '/libs/react-hooks' as const,
		icon: <Webhook size={20} />,
		name: '@turystack/react-hooks',
		tagline: 'React Hooks',
	},
	{
		category: 'React' as const,
		description:
			'Typed hooks over TanStack Query from an OpenAPI document, with the HTTP client, the cache defaults and the invalidation.',
		href: '/libs/react-query-sdk' as const,
		icon: <DatabaseZap size={20} />,
		name: '@turystack/react-query-sdk',
		tagline: 'React Query SDK',
	},
	{
		category: 'React' as const,
		description:
			'The component messages of react-ui in en, pt-br, es, fr, de and it, following the use-intl locale.',
		href: '/libs/react-i18n' as const,
		icon: <Languages size={20} />,
		name: '@turystack/react-i18n',
		tagline: 'React i18n',
	},
	{
		category: 'Frontend Utilities' as const,
		description:
			'Shared biome, TypeScript and Vitest config for web apps — every frontend extends it.',
		href: '/libs/frontend-config' as const,
		icon: <Settings2 size={20} />,
		name: '@turystack/frontend-config',
		tagline: 'Frontend Config',
	},
	{
		category: 'Frontend Utilities' as const,
		description:
			"The web apps' test harness: screens in Vitest under the app's providers, and the Playwright E2E suite over the test audience.",
		href: '/libs/react-testing' as const,
		icon: <FlaskConical size={20} />,
		name: '@turystack/react-testing',
		tagline: 'React Testing',
	},
	{
		category: 'Frontend Utilities' as const,
		description:
			'A review bar for the Vite and Next.js dev servers: mark any part of a screen, and an agent resolves it from the saved record.',
		href: '/libs/react-reviewer' as const,
		icon: <MessageSquarePlus size={20} />,
		name: '@turystack/react-reviewer',
		tagline: 'Screen Review',
	},
	{
		category: 'Backend Utilities' as const,
		description:
			'Shared biome + TypeScript config for APIs and handlers — every backend extends it.',
		href: '/libs/backend-config' as const,
		icon: <FileCog size={20} />,
		name: '@turystack/backend-config',
		tagline: 'Backend Config',
	},
	{
		category: 'CLI' as const,
		description:
			'Builds Turystack monorepos that sign people in on the first run, then grows them by audience and domain.',
		href: '/libs/cli' as const,
		icon: <Terminal size={20} />,
		name: '@turystack/cli',
		tagline: 'Project Scaffolding',
	},
	{
		category: 'DevOps' as const,
		description:
			'One typed declaration becomes the GitHub Actions workflows; check fails on any hand edit or undeclared project.',
		href: '/libs/pipeline' as const,
		icon: <Workflow size={20} />,
		name: '@turystack/pipeline',
		tagline: 'CI Pipeline',
	},
	{
		category: 'DevOps' as const,
		description:
			'Deploys a project to AWS from one typed declaration: Pulumi underneath, one stack per stage, OIDC roles, --stage always explicit.',
		href: '/libs/infra' as const,
		icon: <Cloud size={20} />,
		name: '@turystack/infra',
		tagline: 'Infrastructure',
	},
	{
		category: 'Skills' as const,
		description:
			'Skill that encodes the frontend conventions — SDK boundary, layers, routing, data, and UX law.',
		href: '/libs/frontend-pattern' as const,
		icon: <LayoutTemplate size={20} />,
		name: '@turystack/frontend-pattern',
		tagline: 'Frontend Pattern',
	},
	{
		category: 'Skills' as const,
		description:
			'What exists and how it relates — entities, cardinalities, tenancy and evolution, plus the canonical models the CLI generates literally, IAM first.',
		href: '/libs/modeling-pattern' as const,
		icon: <Boxes size={20} />,
		name: '@turystack/modeling-pattern',
		tagline: 'Modeling Pattern',
	},
	{
		category: 'Skills' as const,
		description:
			'How each type of screen is laid out — auth, lists, detail, forms, overlays, states — web and native, with real screenshots.',
		href: '/libs/ux-pattern' as const,
		icon: <MonitorSmartphone size={20} />,
		name: '@turystack/ux-pattern',
		tagline: 'UX Pattern',
	},
	{
		category: 'Skills' as const,
		description:
			'The constitution — topology, layers, contracts, consistency, the cross-stack seams, idempotency and resilience. The law that survives a change of stack.',
		href: '/libs/architecture-pattern' as const,
		icon: <Compass size={20} />,
		name: '@turystack/architecture-pattern',
		tagline: 'Architecture Pattern',
	},
	{
		category: 'Skills' as const,
		description:
			'Skill that encodes the backend conventions — NestJS modules, domain libs, and the monorepo wiring.',
		href: '/libs/backend-pattern' as const,
		icon: <ServerCog size={20} />,
		name: '@turystack/backend-pattern',
		tagline: 'Backend Pattern',
	},
	{
		category: 'Skills' as const,
		description:
			'Skill that encodes how primitive components are written — in the UI kit, or as project-specific primitives.',
		href: '/libs/frontend-primitives-pattern' as const,
		icon: <Shapes size={20} />,
		name: '@turystack/frontend-primitives-pattern',
		tagline: 'Primitives Pattern',
	},
	{
		category: 'Skills' as const,
		description:
			"The session's entry point. It asks what changes, takes the path, and hands each part of the work to a named agent.",
		href: '/libs/harness' as const,
		icon: <Milestone size={20} />,
		name: '@turystack/harness',
		tagline: 'Harness',
	},
	{
		category: 'Skills' as const,
		description:
			'Before a feature is built: its problem, its cause, the edge cases that usually appear only while coding, and how the experience starts.',
		href: '/libs/product-discovery' as const,
		icon: <Lightbulb size={20} />,
		name: '@turystack/product-discovery',
		tagline: 'Product Discovery',
	},
	{
		category: 'Skills' as const,
		description:
			'How one task is built and proved: its context, slices that each climb the gate ladder, and a report whose verdict is computed.',
		href: '/libs/proof-mode' as const,
		icon: <FlagTriangleRight size={20} />,
		name: '@turystack/proof-mode',
		tagline: 'Delivery Harness',
	},
	{
		category: 'Skills' as const,
		description:
			'Reads a finished delivery with a clean context and reports only the defects it can prove, in order of severity.',
		href: '/libs/code-review' as const,
		icon: <SearchCheck size={20} />,
		name: '@turystack/code-review',
		tagline: 'Code Review',
	},
	{
		/**
		 * Filed under Skills, not Backend Utilities.
		 *
		 * Its checks come from every skill, not only the backend one: they are
		 * architecture, frontend, primitives, modeling, harness, board, proof and
		 * docs laws, including `PROP-*`, `STY-*`, `AXS-*` and `TAB-*`. Someone asking why `slots-named` went
		 * red would never look for the answer under a backend heading.
		 *
		 * A category is about what the reader is after, not what the artifact is
		 * made of. Skills is where the laws are; this is what executes them.
		 */
		category: 'Skills' as const,
		description:
			'The runner behind every `gate:` the skills declare: the proof ladder, more than 230 structural checks across the skills, and a report whose verdict is computed rather than declared.',
		href: '/libs/proof-mode-gates' as const,
		icon: <ShieldCheck size={20} />,
		name: '@turystack/proof-mode-gates',
		tagline: 'Gate Runner',
	},
	{
		category: 'Skills' as const,
		description:
			"How a project's blueprint/ is written: the Docs tabs, the Board and Design pages, every page's sections and its rule ids.",
		href: '/libs/blueprint' as const,
		icon: <BookText size={20} />,
		name: '@turystack/blueprint',
		tagline: 'Project Blueprint',
	},
	{
		category: 'Docker' as const,
		description:
			'AWS AppSync Events in Docker next to Floci: HTTP publish, the realtime WebSocket and Lambda authorizers through the Invoke API. Apps only change their endpoints.',
		href: '/libs/aws-appsync-events-emulator' as const,
		icon: <Container size={20} />,
		name: '@turystack/aws-appsync-events-emulator',
		tagline: 'AppSync Events Emulator',
	},
]

export type Library = (typeof libraries)[number]

type Shelved = {
	category: (typeof categories)[number]
	name: string
}

/**
 * A library's colour, as a CSS value.
 *
 * Handed out, not chosen: each card steps five hues (150°) from the one before
 * it in its category, so neighbours in a row sit far apart on the wheel and the
 * card below sits 90° away in a three-column grid. Each category starts on its
 * own hue, so the first cards of two shelves differ too.
 */
export function libraryAccent(library: Shelved) {
	const category = categories.indexOf(library.category)
	const position = libraries
		.filter((lib) => lib.category === library.category)
		.findIndex((lib) => lib.name === library.name)
	const hue = LIBRARY_HUES[(category * 7 + position * 5) % LIBRARY_HUES.length]
	return `var(--library-${hue})`
}
