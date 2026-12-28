import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-query-sdk/configuration')({
	component: Page,
})

/** `Config` in react-query-sdk/src/config.ts. */
const configProps = [
	{
		description: 'A file path, an http(s) URL, or the parsed document',
		name: 'input',
		required: true,
		type: 'string | object',
	},
	{
		default: "'./src/~sdk'",
		description: 'The directory written; must be new, empty or its own',
		name: 'output',
		type: 'string',
	},
	{
		description: 'Sent when input is a URL',
		name: 'headers',
		type: 'Record<string, string>',
	},
	{
		description: 'What a write makes stale besides its own tag',
		name: 'invalidates',
		type: "Record<string, Target[] | '*' | false>",
	},
	{
		description: 'Reads no write marks stale: asked again each time they open',
		name: 'neverInvalidated',
		type: 'Target[]',
	},
	{
		description: 'Operations that are not a GET and only read',
		name: 'reads',
		type: 'Target[]',
	},
	{
		description: 'Keeps keys and clients apart, with more than one API',
		name: 'name',
		type: 'string',
	},
	{
		description: 'Overrides for the names of operations and tag folders',
		name: 'naming',
		type: 'Naming',
	},
]

/** What `readContract` takes from the document beyond its schemas. */
const extensions = [
	{
		description: 'The list gains .infinite, paged by the cursor it names',
		name: 'x-pagination',
		type: '{ mode, items, cursor }',
	},
	{
		description: 'The action gains .can: its key in the resource’s can',
		name: 'x-can',
		type: "'guarded'",
	},
	{
		description: 'The action gains .impact: the read of what it reaches',
		name: 'x-impact',
		type: "'read'",
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Generate</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Configuration
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					react-query-sdk.config.ts names the document, the output and what a
					write makes stale.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">defineConfig</h2>
				<PropsTable props={configProps} />
				<CodeBlock
					code={`import { defineConfig } from '@turystack/react-query-sdk'

export default defineConfig({
  input: '../api/openapi/console.json',
  output: './src/~sdk',
  invalidates: {
    Order: ['Invoice'],
  },
})`}
					filename="react-query-sdk.config.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Relative paths resolve from the config file, which needs no build
					step. A <code>Target</code> is a tag or an operation, by its exact
					name or a pattern; one that matches nothing fails the run. The three
					options that take one are on{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/react-query-sdk/invalidation"
					>
						Invalidation
					</Link>
					.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<CodeBlock
					code={`react-query-sdk generate                      # react-query-sdk.config.{ts,mts,js,mjs}
react-query-sdk generate --config sdk.config.ts
react-query-sdk generate --check              # writes nothing; fails when out of date`}
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A run writes only the files that changed and deletes the ones that are
					gone. A directory holding files it did not write is refused.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What it reads beyond the schemas
				</h2>
				<PropsTable props={extensions} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					None is required. An action that says <code>x-impact: read</code>{' '}
					needs its <code>GET …/impact</code>, or the run fails naming it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Naming</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The <code>operationId</code> names the operation, the tag its folder.
					Without one, method and path do: <code>GET /coupons/{'{id}'}</code>{' '}
					becomes <code>getCouponsById</code>. Each override gets the default.
				</p>
				<CodeBlock
					code={`defineConfig({
  input: './openapi.json',
  naming: {
    operation: (operation, fallback) => fallback.replace(/^fetch/, 'get'),
    tag: (tag, fallback) => fallback.replace(/-api$/, ''),
  },
})`}
					filename="react-query-sdk.config.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Two operations on one name fail the run, and every problem is listed
					at once.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					More than one API
				</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					An array of configs, each with its own <code>name</code> and{' '}
					<code>output</code>, and one client per name.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `export default defineConfig([
  { input: '../api/openapi/console.json', output: './src/~sdk' },
  { name: 'auth', input: '../api/openapi/auth.json', output: './src/~auth' },
])`,
							label: 'react-query-sdk.config.ts',
							language: 'ts',
						},
						{
							code: `configureClient({ baseURL: site.apiBaseUrl })
configureClient({ name: 'auth', baseURL: site.authBaseUrl })`,
							label: 'main.tsx',
							language: 'ts',
						},
					]}
				/>
			</section>
		</div>
	)
}
