import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/test-audience')({
	component: Page,
})

/** Read from `src/controllers/*.controller.ts`; all behind `x-api-key`. */
const routes = [
	{
		description:
			'Opens a run; answers the address its people live at and its phone range (NANP 555-01XX, reserved for fiction)',
		name: 'POST test/runs',
		type: '{ run_id, created_at, address_prefix, address_domain, phone_prefixes, phone_country }',
	},
	{
		description: 'The run and how many rows it holds, by table',
		name: 'GET test/runs/{run_id}',
		type: '{ run_id, created_at, rows }',
	},
	{
		description: 'Removes everything the run created; idempotent',
		name: 'DELETE test/runs/{run_id}',
		type: 'TestRunCleanupReport',
	},
	{
		description: 'A tenant through the TestTenantFactory',
		name: 'POST test/runs/{run_id}/tenants',
		type: '{ label } → TestTenant',
	},
	{
		description: 'A platform operator through the TestOperatorFactory',
		name: 'POST test/runs/{run_id}/operators',
		type: '{ label, keys?, transaction_id? } → TestOperator',
	},
	{
		description: "Rows a job wrote; only the run's tenants' rows",
		name: 'POST test/runs/{run_id}/ledger',
		type: '{ entries } → { recorded }',
	},
	{
		description: 'Rows through the real repository, in the run',
		name: 'POST test/seed/{table}',
		type: 'x-test-run-id · { rows }',
	},
	{
		description:
			'What the product sent to an address of the run, a number of its phone range or a phone of its people',
		name: 'GET test/runs/{run_id}/messages',
		type: '?to= → { messages }',
	},
	{
		description: 'The rows the run may see: its own, and global rows',
		name: 'GET test/rows/{table}',
		type: '?<column>=<value> → { rows }',
	},
	{
		description: 'One row of the run, read as stored',
		name: 'GET test/rows/{table}/{row_id}',
		type: 'x-test-run-id',
	},
	{
		description: "Changes one row; checked again as a seed's",
		name: 'PATCH test/rows/{table}/{row_id}',
		type: '{ changes }',
	},
	{
		description: 'Removes one row the way the product removes it',
		name: 'DELETE test/rows/{table}/{row_id}',
		type: '204',
	},
	{
		description: 'The Test Sweeper: runs idle 24 h or more',
		name: 'POST test/sweeps',
		type: '{ older_than_hours? }',
	},
]

/** Read from `src/controllers/test-sweep.controller.ts`. */
const sweepAnswers = [
	{
		description: 'Nothing is left behind',
		name: '200',
		type: 'TestSweepReport',
	},
	{
		description: 'Anything left: the same report beside the code',
		name: '500 testing.sweep_incomplete',
		type: 'TestSweepReport',
	},
]

/** Read from `TestRunCleanup` in `src/cleanup/test-run-cleanup.ts`. */
const cleanup = [
	'Prove what the run owns: its is_test tenants and the people at its address',
	'Refuse any other tenant the ledger names; it is reported, never purged',
	"Purge down the foreign keys, children first, in one transaction, never into another tenant's rows",
	"Clear another run's optional key to a person of the run, with its releasedWith columns",
	'Call every provider cleaner; one failing does not stop the others',
	'Remove the ledger last, only when every provider succeeded',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Test audience</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Runs and routes
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					/api/v1/test is the surface only the E2E suite speaks to, behind the
					stage's TEST_API_KEY in{' '}
					<code className="whitespace-nowrap">x-api-key</code>.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Routes</h2>
				<PropsTable props={routes} />
				<p className="max-w-3xl text-muted-foreground">
					A run id reads e2e-&lt;yyyymmddhhmm&gt;-&lt;random&gt;: sortable by
					when it opened, readable in a slug.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Tenants</h2>
				<p className="max-w-3xl text-muted-foreground">
					A tenant is born through the product's own use-cases, the path a
					customer takes, so no business rule is skipped.
				</p>
				<CodeBlock
					code={`@Injectable()
export class IamTestTenantFactory implements TestTenantFactory {
  constructor(
    @Inject(RegisterUser)
    private readonly registerUser: RegisterUser,
    @Inject(CreateOrganizationWithFounder)
    private readonly createOrganizationWithFounder: CreateOrganizationWithFounder,
  ) {}

  async create(request: TestTenantRequest): Promise<TestTenant> {
    const password = randomBytes(24).toString('base64url')
    const owner = await this.registerUser.execute({
      account: 'organization',
      email: request.email,
      locale: baseLocale,
      name: 'E2E Owner',
      organization_name: request.name,
      password,
    })
    const organization = await this.createOrganizationWithFounder.execute({
      name: request.name,
      slug: request.slug,
      user_id: owner.user_id,
    })

    return {
      email: owner.email,
      organization_id: organization.organization_id,
      owner_password: password,
      user_id: owner.user_id,
    }
  }
}`}
					filename="src/adapters/test-tenant/iam.test-tenant.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The run reserves the names. The factory runs inside the run, so every
					row it inserts is is_test; tenant and owner are recorded.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A tenant written around the repositories comes out unmarked: the call
					fails and rolls back.
				</p>
				<CodeBlock
					code={`name   e2e-<run_id>-<label>
slug   e2e-<run_id>-<label>
email  e2e+<stage>-<run_id>-<label>@<TEST_EMAIL_DOMAIN>`}
					filename="TestTenantRequest"
					language="bash"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Operators</h2>
				<p className="max-w-3xl text-muted-foreground">
					The one privileged write: a person at the run's address with a
					platform role, on every stage, prd included.
				</p>
				<CodeBlock
					code={`interface TestOperatorFactory {
  readonly catalogue?: { keys: string[]; platformKeys: string[] }
  create(request: {
    email: string           // e2e+<stage>-<run_id>-<label>@<domain>
    name: string            // e2e-<run_id>-<label>
    keys?: string[]         // only these: a run-scoped platform role
    transaction_id?: string // an authorization in progress to complete
  }): Promise<TestOperator> // { user_id, organization_id, email, keys?, redirect_to? }
}

TestAudienceModule.register((config) => ({
  …,
  operatorFactory: IamTestOperatorFactory,
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The person must be the run's, the tenant an existing platform one, not
					is_test. Anything else rolls back with 403.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The cleanup removes the operator and their platform rows, never the
					platform. Without a factory: 404 operators_not_offered.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					With keys, the operator holds only those: a platform role of their
					own, is_test, authored by them, so the cleanup takes it.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A key outside the catalogue or the platform audience answers 400. The
					same label with other keys answers 409.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Product routes in the run
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A request with x-test-run-id of an open run and the stage key in
					x-api-key runs inside the run: what it writes is is_test.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					One that names a run without proving it is refused: 403
					testing.run_not_proven. Let through, a test would write real data.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A stage's CORS and edge must let both headers through. The suite
					checks it before its first test, and stops if they do not.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Seed</h2>
				<p className="max-w-3xl text-muted-foreground">
					POST test/seed/{'{table}'} writes through the table's real repository,
					so ids, audit columns and the entity come out as in the product.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Each row must belong to the run named by x-test-run-id, and is
					recorded in it. A table with no repository answers 404.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The insert runs inside the run, so the repository stamps is_test. A
					row naming is_test itself answers 403.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Rows</h2>
				<p className="max-w-3xl text-muted-foreground">
					test/rows reaches a state the product cannot reach from the outside:
					an account a provider created, a session long unused.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A change never names the primary key nor is_test, on any table: a
					tenant un-marked would escape the cleanup. It answers 403.
				</p>
				<CodeBlock
					code={`const id = tenant.organization_id

await testRun().readRow('organization', id)
await testRun().changeRow('organization', id, { is_test: false })
// rejects: 403 testing.out_of_run_scope, nothing written`}
					filename="e2e/console/iam/organization.e2e.test.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Cleanup</h2>
				<p className="max-w-3xl text-muted-foreground">
					DELETE test/runs/{'{run_id}'} removes rows physically, not soft. Each
					step is idempotent:
				</p>
				<ol className="max-w-3xl list-decimal space-y-2 pl-5 text-muted-foreground">
					{cleanup.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
				<p className="max-w-3xl text-muted-foreground">
					A join table with no owner column is still reached through the row it
					hangs from.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Test Sweeper</h2>
				<p className="max-w-3xl text-muted-foreground">
					A scheduled job of each stage, for runs that died without their
					teardown. The cut is 24 h; older_than_hours may only raise it.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Cleans every run with no ledger, seed or tenant call since the cut
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Purges test tenants no ledger names and people of runs that are
							gone
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Sweeps every provider for objects marked before the cut</span>
					</li>
				</ul>
				<PropsTable props={sweepAnswers} />
				<p className="max-w-3xl text-muted-foreground">
					One failure stops nothing else: the sweep runs to the end, and the
					next one tries again.
				</p>
			</section>
		</div>
	)
}
