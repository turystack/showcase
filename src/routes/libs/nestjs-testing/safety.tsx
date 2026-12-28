import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/safety')({
	component: Page,
})

/** Read from `TestRunScope` in `src/scope/test-run-scope.ts`. */
const owned = [
	'One of its tenants: recorded by the run and marked is_test',
	"A person at the run's own address, in any case",
	"A row whose tenant column names one of the run's tenants",
]

/** Read from `TestRunScope.seedable`, `assertTrackable`, `TestRows` and the controllers. */
const rules = [
	{
		description: 'Every route answers 401; an empty key closes all',
		name: 'No key',
		type: '401 api_key.unauthorized',
	},
	{
		description: 'A run that is not open answers 404',
		name: 'Unknown run',
		type: '404 run_not_found',
	},
	{
		description: 'Every row the audience writes is stamped in the run',
		name: 'Test mark',
		type: 'is_test = true',
	},
	{
		description: 'A seed or a change naming is_test, on any table',
		name: 'is_test by hand',
		type: '403 out_of_run_scope',
	},
	{
		description: "Only at the run's own address",
		name: 'Seeded person',
		type: '403 out_of_run_scope',
	},
	{
		description: "A tenant-owned row must name one of the run's tenants",
		name: 'Seeded row',
		type: '403 out_of_run_scope',
	},
	{
		description: "Points at the run's rows or a global row only",
		name: 'Foreign key',
		type: '403 out_of_run_scope',
	},
	{
		description: "organization and role rows only of its tenants' kind",
		name: 'Kind',
		type: '403 out_of_run_scope',
	},
	{
		description: "Only at the run's address, in an existing platform",
		name: 'Operator',
		type: '403 out_of_run_scope',
	},
	{
		description: "Never a global row, untenanted table or other tenant's row",
		name: 'Ledger',
		type: '403 out_of_run_scope',
	},
	{
		description: "Only rows of the run's tenants: no tenant, no person",
		name: 'prd seed',
		type: '403 out_of_run_scope',
	},
	{
		description: 'Never the primary key nor is_test',
		name: 'Row change',
		type: '403 out_of_run_scope',
	},
	{
		description: 'Run header without the key, or of a closed run',
		name: 'Product route',
		type: 'ignored: not marked',
	},
	{
		description: 'No tenant and no person is removed',
		name: 'prd row removal',
		type: '403 out_of_run_scope',
	},
]

/** Read from `TestRunCleanup` and `TestRunPurge`. */
const cleanupRules = [
	'Ownership is proven again at cleanup, whatever the ledger says',
	'A tenant not marked is_test is refused and listed in refused_organization_ids',
	'A tenant only tracked through the ledger route is never purged',
	"The purge never descends into another tenant's rows",
	"An operator's rows in the platform go; the platform and others' rows stay",
	'Rows seeded in a table no tenant owns are purged outside prd only',
]

/** Read from `TestRunCleanup.sweep` and `MINIMUM_SWEEP_IDLE_HOURS`. */
const sweeperRules = [
	'A run is taken only after 24 h with no ledger, seed or tenant call',
	'older_than_hours below 24 is refused: a running suite is never cleaned',
	'Orphans are test tenants no ledger names and people of runs that are gone',
	'Anything left behind answers 500 testing.sweep_incomplete, with the report',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Test audience</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Safety rules
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The audience runs in every stage, prd included. Every write is first
					proven to be the run's, and nothing else is touched.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The run's scope</h2>
				<p className="max-w-3xl text-muted-foreground">
					A row is the run's when it is one of these. Anything else answers 403
					and nothing is written.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{owned.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{entry}</span>
						</li>
					))}
				</ul>
				<CodeBlock
					code="e2e+<stage>-<run_id>-<label>@<TEST_EMAIL_DOMAIN>"
					filename="the run's address"
					language="bash"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What a request can reach
				</h2>
				<PropsTable props={rules} />
				<p className="max-w-3xl text-muted-foreground">
					Codes are prefixed testing.; the body carries the code and a fixed
					message, never what the caller sent.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What a cleanup can delete
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					{cleanupRules.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What the sweeper takes
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					{sweeperRules.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
			</section>
		</div>
	)
}
