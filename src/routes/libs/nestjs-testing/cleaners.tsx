import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/cleaners')({
	component: Page,
})

/** Read from `TestResourceCleaner` in `src/test-audience.types.ts`. */
const port = [
	{
		description: "The provider's name in the report: stripe, storage, …",
		name: 'provider',
		type: 'string',
	},
	{
		description: "The run's objects; called after the database",
		name: 'purge',
		type: '(runId) => Promise<{ purged }>',
	},
	{
		description: 'Every marked object older than the cut',
		name: 'sweep',
		type: '({ createdBefore }) => Promise<{ purged }>',
	},
]

/** Read from `TestRunMark` and the `TestResourceCleaner` doc comment. */
const marks = [
	'Stripe: metadata.e2e_run_id',
	'S3: a key under e2e/<run_id>/',
	'Anything else: a tag carrying the run id',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Providers</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Resource cleaners
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					What a run leaves outside the database, in Stripe or S3, is removed by
					the cleaner of the adapter that created it.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					TestResourceCleaner
				</h2>
				<PropsTable props={port} />
				<p className="max-w-3xl text-muted-foreground">
					Both are idempotent: removing what is already gone is not an error.
				</p>
				<CodeBlock
					code={`@RegisterTestResourceCleaner()
@Injectable()
export class StripeTestResourceCleaner implements TestResourceCleaner {
  readonly provider = 'stripe'
  async purge(runId: string) { /* metadata['e2e_run_id'] = runId */ }
  async sweep({ createdBefore }: { createdBefore: Date }) { /* … */ }
}`}
					filename="stripe.test-resource-cleaner.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					A cleaner is a provider of the domain module that owns the adapter.
					The audience finds it there; the API wires nothing.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The mark</h2>
				<p className="max-w-3xl text-muted-foreground">
					A production adapter stamps what it creates for a test tenant with the
					run's mark, and the cleaner finds it by that mark.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{marks.map((mark) => (
						<li
							className="flex items-start gap-2"
							key={mark}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{mark}</span>
						</li>
					))}
				</ul>
				<CodeBlock
					code={`const mark = await this.testRunMarker.markOf(organizationId)
// { e2e_run_id, tenant_id } for a test tenant, undefined for a real one`}
					filename="TestRunMarker"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Inject TestRunMarker with @Optional() where the audience may not be
					registered, such as a worker.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Failures</h2>
				<p className="max-w-3xl text-muted-foreground">
					A failing provider is reported as failed and keeps the ledger, so the
					next cleanup or the Test Sweeper tries again.
				</p>
				<CodeBlock
					code={`const first = await failingRun.cleanup()

expect(first).toMatchObject({
  ledger_removed: false,
  providers: [
    {
      error: 'fake-payments is unreachable',
      provider: 'fake-payments',
      status: 'failed',
    },
  ],
  tables: { organization: 1 },
})

fakePayments.failing = false

await expect(failingRun.cleanup()).resolves.toMatchObject({
  ledger_removed: true,
  providers: [{ purged: 1, status: 'purged' }],
  tables: {},
})`}
					filename="test-audience.integration.test.ts"
					language="ts"
				/>
			</section>
		</div>
	)
}
