import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-query-sdk/invalidation')({
	component: Page,
})

/** `applyConfig` in react-query-sdk/src/contract.ts. */
const keys = [
	{
		description: 'Every write of the document',
		name: "'*'",
		type: 'every write',
	},
	{
		description: 'Every write of the tag',
		name: 'Order',
		type: 'a tag',
	},
	{
		description: 'That one write',
		name: 'changePlan',
		type: 'an operation',
	},
]

const values = [
	{
		description: 'The reads of these tags, and these reads',
		name: "['Invoice', 'getProductCounts']",
		type: 'Target[]',
	},
	{
		description: 'Every read',
		name: "'*'",
		type: "'*'",
	},
	{
		description: 'Nothing, not even its own tag',
		name: 'false',
		type: 'false',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Use</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Invalidation
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					A write the API accepts marks stale every read of its tag. What it
					changes elsewhere is said once, in the config, never on a screen.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">invalidates</h2>
				<CodeBlock
					code={`export default defineConfig({
  input: '../api/openapi/console.json',
  invalidates: {
    '*': ['AuditEvent'],
    Order: ['Invoice', 'getProductCounts'],
    changePlan: '*',
    Session: false,
  },
})`}
					filename="react-query-sdk.config.ts"
					language="ts"
				/>
				<h3 className="font-medium text-sm">The key: which write</h3>
				<PropsTable props={keys} />
				<h3 className="font-medium text-sm">The value: what it makes stale</h3>
				<PropsTable props={values} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					What the three keys name adds up. A name that matches nothing in the
					document fails the run, so a renamed operation cannot go quiet.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What happens on the screen
				</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					What is on screen is read again now; the rest when it opens. The read
					of a record that was just deleted is marked and never asked for.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A write sent with <code>fetch</code> counts the same as one sent
					through its hook.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					neverInvalidated and reads
				</h2>
				<CodeBlock
					code={`export default defineConfig({
  input: '../api/openapi/console.json',
  neverInvalidated: [/Availability$/], // asked again each time they open
  reads: ['quoteOrder'],               // a POST that only reads
})`}
					filename="react-query-sdk.config.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					An operation in <code>reads</code> gets a query hook instead of a
					mutation. The read of an action's impact is never invalidated, with no
					line in the config.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A QueryClient of your own
				</h2>
				<CodeBlock
					code={`import { connectInvalidation } from '@turystack/react-query-sdk/runtime'

const disconnect = connectInvalidation(queryClient)`}
					filename="query-client.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					<code>createQueryClient</code> already follows the writes. Another
					client does it with this call, until the function it returns runs.
				</p>
			</section>
		</div>
	)
}
