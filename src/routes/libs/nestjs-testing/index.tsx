import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/')({
	component: Page,
})

/** Read from `nestjs-testing/src/index.ts`, `src/e2e.ts` and the README. */
const entryPoints = [
	{
		description: 'TestAudienceModule, TestInbox, cleaners, TestRunMarker',
		name: '@turystack/nestjs-testing',
		type: 'the API',
	},
	{
		description: 'apiClient, testRun, useTenant, smoke, eventually',
		name: '@turystack/nestjs-testing/e2e',
		type: 'E2E tests',
	},
	{
		description: 'e2eConfig: the target, the suite, the contract',
		name: '@turystack/nestjs-testing/e2e/vitest',
		type: 'E2E config',
	},
]

/** Read from `TestAudienceOptions` in `src/test-audience.types.ts`. */
const options = [
	{
		description: 'TEST_API_KEY; empty closes the audience (401)',
		name: 'apiKey',
		required: true,
		type: 'string | undefined',
	},
	{
		description: 'STAGE, written into every address it creates',
		name: 'stage',
		required: true,
		type: 'string',
	},
	{
		description: 'TEST_EMAIL_DOMAIN: the only domain a test address uses',
		name: 'emailDomain',
		required: true,
		type: 'string',
	},
	{
		description: 'The project schema, with test_run and test_run_entry',
		name: 'tables',
		required: true,
		type: 'Record<string, PgTable>',
	},
	{
		description: 'Creates a tenant through the product use-cases',
		name: 'tenantFactory',
		required: true,
		type: 'Type<TestTenantFactory>',
	},
	{
		default: 'memory',
		description: 'Where the test inbox lives: { bucket } on a stage',
		name: 'inbox',
		type: 'TestInboxOptions',
	},
	{
		default: 'organization · user · is_test',
		description: 'Tenant, people and marker table and column names',
		name: 'model',
		type: 'Partial<TestAudienceModel>',
	},
	{
		description: 'Columns cleared with an optional key to a person',
		name: 'releasedWith',
		type: 'TestReleasedWith',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-testing
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						The test base of a Turystack API: the test audience, provider
						cleaners and the E2E client.
					</p>
					<p>
						E2E tests run against a real stage. Everything they create is a test
						tenant, recorded in a run and removed for good.
					</p>
				</div>
			</header>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					code="pnpm add @turystack/nestjs-testing"
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A domain's{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/nestjs-testing/database-cases"
					>
						database cases
					</Link>{' '}
					run on the real repositories, in the same file as its unit cases.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Entry points</h2>
				<PropsTable props={entryPoints} />
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Setup</h2>
				<p className="max-w-3xl text-muted-foreground">
					Registered in the API of every stage. Without a key it stays closed:
					every route answers 401.
				</p>
				<CodeBlock
					code={`TestAudienceModule.register((config) => ({
  apiKey: config.get('TEST_API_KEY'),
  emailDomain: config.get('TEST_EMAIL_DOMAIN'),
  stage: config.get('STAGE'),
  tables,
  tenantFactory: IamTestTenantFactory,
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">The ledger</h2>
				<p className="max-w-3xl text-muted-foreground">
					test_run and test_run_entry join the schema, so migrations create
					them. A missing one fails the API at boot.
				</p>
				<CodeBlock
					code={`import { testAudienceTables } from '@turystack/nestjs-testing/postgresql'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  user: schema.table({ … }),
  ...testAudienceTables(schema),
}))`}
					filename="schema.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					No product table carries the run id. The cleanup starts from the
					ledger and finds rows by their owner.
				</p>
			</section>
		</div>
	)
}
