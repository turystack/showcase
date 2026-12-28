import { createFileRoute, Link } from '@tanstack/react-router'
import {
	AlertTriangleIcon,
	ArrowRightIcon,
	CheckCircleIcon,
	CloudUploadIcon,
	CodeIcon,
	DatabaseIcon,
	EyeOffIcon,
	FileCodeIcon,
	FileTextIcon,
	KeyRoundIcon,
	LayersIcon,
	PackageIcon,
	RefreshCwIcon,
	ServerIcon,
	SmartphoneIcon,
	TagIcon,
} from '@turystack/react-icons'
import { Badge, Card, Collapsible, Table } from '@turystack/react-ui'

import {
	type Capability,
	CapabilityGrid,
	CodeBlock,
	PipelineFlow,
} from '@/components/docs'
import { moldaSamples } from '@/data/molda-samples'

export const Route = createFileRoute('/libs/native-molda/')({
	component: Page,
})

const ICON = 18

/** Only what the generated code and the runtimes do (native-molda/ARCHITECTURE.md). */
const capabilities: Capability[] = [
	{
		detail: 'api.<tag>.<operation>(), typed parameters and answers',
		icon: <CodeIcon size={ICON} />,
		title: 'Typed calls',
		to: '/libs/native-molda/client',
	},
	{
		detail: 'A catalogue code per operation, as an open enum',
		icon: <AlertTriangleIcon size={ICON} />,
		title: 'Errors by code',
		to: '/libs/native-molda/client',
	},
	{
		detail: 'A value the backend adds later reads as unknown, never a crash',
		icon: <TagIcon size={ICON} />,
		title: 'Open enums',
		to: '/libs/native-molda/validation',
	},
	{
		detail: "The schema's limits, with Zod's issue codes and paths",
		icon: <CheckCircleIcon size={ICON} />,
		title: 'Validation',
		to: '/libs/native-molda/validation',
	},
	{
		detail: 'Bearer token, one refresh for every concurrent 401',
		icon: <KeyRoundIcon size={ICON} />,
		title: 'Auth middleware',
		to: '/libs/native-molda/client',
	},
	{
		detail: 'One retry of idempotent calls; accept-language and request id',
		icon: <RefreshCwIcon size={ICON} />,
		title: 'Retry and locale',
		to: '/libs/native-molda/client',
	},
	{
		detail: 'Query, paged query and mutation helpers, TanStack-style',
		icon: <DatabaseIcon size={ICON} />,
		title: 'Server state',
		to: '/libs/native-molda/client',
	},
	{
		detail: 'Pages through the cursor the contract declares',
		icon: <LayersIcon size={ICON} />,
		title: 'Pagination',
		to: '/libs/native-molda/client',
	},
	{
		detail: 'Progress, own timeout; BackgroundUploader survives a kill',
		icon: <CloudUploadIcon size={ICON} />,
		title: 'File transfer',
	},
	{
		detail: 'Persisted reads, stale until fetched; an inspector',
		icon: <ServerIcon size={ICON} />,
		title: 'Offline cache',
		to: '/libs/native-molda/logging',
	},
	{
		detail: 'One line per call; tokens and codes redacted',
		icon: <EyeOffIcon size={ICON} />,
		title: 'Logging',
		to: '/libs/native-molda/logging',
	},
	{
		detail: 'A key per enum value; native-ui options, native-i18n words',
		icon: <FileTextIcon size={ICON} />,
		title: 'Labels and pickers',
		to: '/libs/native-molda/validation',
	},
]

/** edge-cases.yaml's listOrders, the operation the README's call reads. */
const operation = [
	{
		name: 'operationId',
		value: 'listOrders',
	},
	{
		name: 'tag',
		value: 'Order',
	},
	{
		name: 'query',
		value: 'status: open | closed',
	},
	{
		name: 'x-pagination',
		value: 'cursor: next_cursor · items: data',
	},
]

/** roadmap/23 "Pesquisa (2026-11-22)": each tool run on the same two documents. */
const generators = [
	'Fern 0.37.7',
	'Apple 1.14.4',
	'OpenAPI Generator 7.27',
	'Fabrikt 29.1',
]

const research = [
	{
		answers: [
			'no',
			'no',
			'no',
			'Jakarta annotations only',
		],
		question: 'Validates limits',
	},
	{
		answers: [
			'no',
			'no',
			'yes',
			'yes',
		],
		question: 'default',
	},
	{
		answers: [
			'throws',
			'throws',
			'throws',
			'throws',
		],
		question: 'Unknown enum value',
	},
	{
		answers: [
			'no (code: Int)',
			'yes',
			'raw string',
			'raw string',
		],
		question: 'Typed 422',
	},
	{
		answers: [
			'CalendarDate',
			'String',
			'LocalDate',
			'LocalDate',
		],
		question: 'format: date',
	},
]

function OperationToCall() {
	return (
		<div className="grid items-center gap-3 lg:grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)]">
			<Card size="sm">
				<Card.Header>
					<Card.Title>
						<span className="flex items-center gap-2">
							<Badge
								size="sm"
								variant="success"
							>
								GET
							</Badge>
							<code className="font-mono">/orders</code>
						</span>
					</Card.Title>
					<Card.Description>In the OpenAPI document</Card.Description>
				</Card.Header>
				<Card.Content>
					<dl className="space-y-1.5 text-sm">
						{operation.map((row) => (
							<div
								className="flex gap-3"
								key={row.name}
							>
								<dt className="w-24 shrink-0 text-muted-foreground">
									{row.name}
								</dt>
								<dd>
									<code className="font-mono text-xs">{row.value}</code>
								</dd>
							</div>
						))}
					</dl>
				</Card.Content>
			</Card>
			<div
				aria-hidden
				className="flex justify-center text-muted-foreground"
			>
				<ArrowRightIcon
					className="rotate-90 lg:rotate-0"
					size={20}
				/>
			</div>
			<CodeBlock
				tabs={[
					{
						code: moldaSamples.swiftCall,
						label: 'iOS · Swift',
						language: 'swift',
					},
					{
						code: moldaSamples.kotlinCall,
						label: 'Android · Kotlin',
						language: 'kotlin',
					},
				]}
			/>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-12">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/native-molda
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						The contract's OpenAPI document in, a typed client for SwiftUI and
						Compose out.
					</p>
					<p>
						One neutral model feeds both: the same names, rules and behaviour on
						the wire.
					</p>
				</div>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How it works</h2>
				<PipelineFlow
					engine={{
						detail: 'A neutral model, then one plugin per layer and platform',
						icon: <ServerIcon size={ICON} />,
						items: [
							'types',
							'validation',
							'client',
							'query',
							'nativeUI',
							'nativeI18n',
						],
						title: 'native-molda generate',
					}}
					inputs={[
						{
							detail: 'OpenAPI 3.0 or 3.1, YAML or JSON, file or URL',
							icon: <FileCodeIcon size={ICON} />,
							items: [
								'apps/api/openapi/customer.json',
							],
							title: 'The contract',
						},
						{
							detail: 'Which platforms, module names, output folders',
							icon: <FileCodeIcon size={ICON} />,
							items: [
								'native-molda.config.ts',
							],
							title: 'The config',
						},
					]}
					outputs={[
						{
							detail: 'Imports only its runtime, iOS 17+',
							icon: <SmartphoneIcon size={ICON} />,
							items: [
								'CustomerApi',
								'MoldaRuntime',
								'MoldaQuery',
							],
							title: 'Swift package',
						},
						{
							detail: 'kotlinx.serialization and Ktor, Android or JVM',
							icon: <PackageIcon size={ICON} />,
							items: [
								'com.acme.customer.api',
								'molda-runtime',
								'molda-query',
							],
							title: 'Kotlin module',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A parity gate compares the two surfaces: names, wire names and types
					must match.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					This operation → this call
				</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A tag is a property of the facade, an operation a method of it.
				</p>
				<OperationToCall />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it gives</h2>
				<CapabilityGrid capabilities={capabilities} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					The words come from{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/native-i18n"
					>
						@turystack/native-i18n
					</Link>
					; the options fill{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/native-ui"
					>
						@turystack/native-ui
					</Link>{' '}
					pickers.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					code={moldaSamples.installation}
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A dev dependency: the generated code imports its platform's runtime,
					never the generator.
				</p>
				<Collapsible>
					<Collapsible.Trigger indicator>
						Show native-molda.config.ts
					</Collapsible.Trigger>
					<Collapsible.Panel>
						<div className="pt-3">
							<CodeBlock
								code={moldaSamples.configuration}
								filename="native-molda.config.ts"
								language="ts"
							/>
						</div>
					</Collapsible.Panel>
				</Collapsible>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Why not another</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					None of four generators validates, survives a new enum value, or gives
					server state.
				</p>
				<Collapsible>
					<Collapsible.Trigger indicator>
						Compare on Petstore and cats.yaml
					</Collapsible.Trigger>
					<Collapsible.Panel>
						<div className="pt-3">
							<Table
								columns={[
									{
										key: 'question',
										label: '',
										width: 160,
									},
									...generators.map((generator, column) => ({
										key: generator,
										label: generator,
										selector: (row: (typeof research)[number]) => (
											<span className="text-muted-foreground">
												{row.answers[column]}
											</span>
										),
									})),
								]}
								density="compact"
								itemKey="question"
								items={research}
							/>
						</div>
					</Collapsible.Panel>
				</Collapsible>
			</section>
		</div>
	)
}
