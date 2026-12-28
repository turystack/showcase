import { createFileRoute, Link } from '@tanstack/react-router'
import {
	AlertTriangleIcon,
	CheckCircleIcon,
	CloudUploadIcon,
	CodeIcon,
	DatabaseIcon,
	FileCodeIcon,
	KeyRoundIcon,
	LayersIcon,
	RefreshCwIcon,
	ServerIcon,
	TagIcon,
} from '@turystack/react-icons'

import {
	type Capability,
	CapabilityGrid,
	CodeBlock,
	PipelineFlow,
} from '@/components/docs'

export const Route = createFileRoute('/libs/react-query-sdk/')({
	component: Page,
})

const ICON = 18

const capabilities: Capability[] = [
	{
		detail: 'useListInvoices(params, options), typed end to end',
		icon: <CodeIcon size={ICON} />,
		title: 'A hook per operation',
		to: '/libs/react-query-sdk/operations',
	},
	{
		detail: '.query, .infinite, .key and .fetch, for any TanStack API',
		icon: <DatabaseIcon size={ICON} />,
		title: 'The options too',
		to: '/libs/react-query-sdk/operations',
	},
	{
		detail: 'error.code completes with the codes the route declares',
		icon: <AlertTriangleIcon size={ICON} />,
		title: 'Errors by code',
		to: '/libs/react-query-sdk/operations',
	},
	{
		detail: 'A zod schema for each body, in a file of its own',
		icon: <CheckCircleIcon size={ICON} />,
		title: 'Form schemas',
		to: '/libs/react-query-sdk/operations',
	},
	{
		detail: 'invoiceStatusValues: the values of every closed set',
		icon: <TagIcon size={ICON} />,
		title: 'Enum values',
		to: '/libs/react-query-sdk/operations',
	},
	{
		detail: 'Content types, size and image bounds per upload context',
		icon: <CloudUploadIcon size={ICON} />,
		title: 'Upload limits',
		to: '/libs/react-query-sdk/operations',
	},
	{
		detail: 'Renewed once for every call that found it over',
		icon: <KeyRoundIcon size={ICON} />,
		title: 'Session',
		to: '/libs/react-query-sdk/runtime',
	},
	{
		detail: 'Five minutes fresh; nothing is read again by itself',
		icon: <LayersIcon size={ICON} />,
		title: 'Cache defaults',
		to: '/libs/react-query-sdk/runtime',
	},
	{
		detail: 'An accepted write marks its tag stale; the config says the rest',
		icon: <RefreshCwIcon size={ICON} />,
		title: 'Invalidation',
		to: '/libs/react-query-sdk/invalidation',
	},
]

function Page() {
	return (
		<div className="space-y-12">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/react-query-sdk
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					An OpenAPI document in, typed React hooks over TanStack Query out —
					with the HTTP client, the cache defaults and the invalidation they
					need.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How it works</h2>
				<PipelineFlow
					engine={{
						detail: 'Reads the document, then writes only what changed',
						icon: <ServerIcon size={ICON} />,
						items: [
							'operations',
							'entities',
							'schemas',
						],
						title: 'react-query-sdk generate',
					}}
					inputs={[
						{
							detail: 'JSON or YAML, a file or a URL',
							icon: <FileCodeIcon size={ICON} />,
							items: [
								'openapi/console.json',
							],
							title: 'The document',
						},
						{
							detail: 'Input, output and what a write makes stale',
							icon: <FileCodeIcon size={ICON} />,
							items: [
								'react-query-sdk.config.ts',
							],
							title: 'The config',
						},
					]}
					outputs={[
						{
							detail: 'One file per operation, one per entity',
							icon: <CodeIcon size={ICON} />,
							items: [
								'invoice/list-invoices',
								'types/invoice',
							],
							title: 'src/~sdk',
						},
						{
							detail: 'What the generated files import',
							icon: <DatabaseIcon size={ICON} />,
							items: [
								'configureClient',
								'createQueryClient',
							],
							title: 'The runtime',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/react-query-sdk @tanstack/react-query',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/react-query-sdk @tanstack/react-query',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/react-query-sdk @tanstack/react-query',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/react-query-sdk @tanstack/react-query',
							label: 'bun',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A dependency, not a dev one: the generated code imports its runtime.
					Add <code>zod</code> only if the app imports the generated schemas.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Quick start</h2>
				<CodeBlock
					code={`import { defineConfig } from '@turystack/react-query-sdk'

export default defineConfig({
  input: '../api/openapi/console.json',
})`}
					filename="react-query-sdk.config.ts"
					language="ts"
				/>
				<CodeBlock
					code={`"scripts": {
  "api:generate": "react-query-sdk generate",
  "api:check": "react-query-sdk generate --check"
}`}
					filename="package.json"
					language="json"
				/>
				<CodeBlock
					code={`import { configureClient, createQueryClient } from '@turystack/react-query-sdk/runtime'

configureClient({ baseURL: 'https://api.acme.com' })

const queryClient = createQueryClient()

createRoot(root).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
)`}
					filename="main.tsx"
					language="tsx"
				/>
				<CodeBlock
					code={`import { useListInvoices } from '@/~sdk/invoice/list-invoices'
import { useVoidInvoice } from '@/~sdk/invoice/void-invoice'

export function OpenInvoices() {
  const { data } = useListInvoices({ status: 'open' })
  const { mutate } = useVoidInvoice()

  return data?.data.map((invoice) => (
    <InvoiceRow
      invoice={invoice}
      key={invoice.invoice_id}
      onVoid={(reason) =>
        mutate({
          invoice_id: invoice.invoice_id,
          body: { void_reason: reason },
        })
      }
    />
  ))
}`}
					filename="open-invoices.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					No invalidation in sight: the accepted write marks the list stale, and
					it is read again because it is on the screen.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it gives</h2>
				<CapabilityGrid capabilities={capabilities} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it writes</h2>
				<CodeBlock
					code={`src/~sdk/
├── invoice/                    one folder per tag
│   ├── list-invoices.ts        params, data, listInvoices, useListInvoices
│   ├── void-invoice.ts
│   └── void-invoice.schema.ts  voidInvoiceSchema, the only file that loads zod
└── types/                      one file per entity
    ├── invoice.ts
    ├── invoice-status.ts       InvoiceStatus and invoiceStatusValues
    └── error-code.ts           every code the document declares`}
					filename="output"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					There is no index: a screen imports the operation it uses, and loads
					nothing else.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Where it stops</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					It is for React screens. E2E tests and tools call the API with{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/openapi-sdk"
					>
						@turystack/openapi-sdk
					</Link>
					; Swift and Kotlin apps with{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/native-molda"
					>
						@turystack/native-molda
					</Link>
					.
				</p>
			</section>
		</div>
	)
}
