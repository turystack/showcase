import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/e2e-config')({
	component: Page,
})

/** Read from `E2eConfigOptions` in `src/e2e/vitest.ts`. */
const options = [
	{
		description: 'local: the app the setup starts; stage: API_URL',
		name: 'target',
		required: true,
		type: "'local' | 'stage'",
	},
	{
		description: 'smoke: only the smoke(…) cases; full: every case',
		name: 'suite',
		required: true,
		type: "'smoke' | 'full'",
	},
	{
		description: 'METHOD /path/{param}: the only writes a prd smoke sends',
		name: 'productionWriteRoutes',
		required: true,
		type: 'readonly string[]',
	},
	{
		description: 'The folder of the config: e2e/ and the report',
		name: 'root',
		required: true,
		type: 'string',
	},
	{
		description: 'The contract module; the published OpenAPI must match',
		name: 'contract',
		type: 'string',
	},
	{
		description: 'local only: starts the app on a disposable database',
		name: 'localSetup',
		type: 'string',
	},
	{
		description: 'Files this target cannot run',
		name: 'exclude',
		type: 'readonly string[]',
	},
	{
		description: 'Refuses to start outside the local AWS emulator',
		name: 'emulatorOnly',
		type: 'boolean',
	},
	{
		description: "The repository's .env, read under the shell",
		name: 'environmentFile',
		type: 'string',
	},
]

/** Read from the README, "The E2E suite: one suite, two targets". */
const scripts = [
	{
		default: '0',
		description: 'The cases tagged smoke, in every pull request',
		name: 'test:e2e:smoke',
		type: 'local',
	},
	{
		default: '0',
		description: 'Every case, against the app started locally, every night',
		name: 'test:e2e',
		type: 'local',
	},
	{
		default: '0',
		description: 'The cases tagged smoke, after every deploy',
		name: 'test:smoke',
		type: 'stage',
	},
	{
		default: '1',
		description: 'Every case; what passed only on the retry is flaky',
		name: 'test:e2e:full',
		type: 'stage',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">E2E</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Targets and scripts
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					One suite, two targets: the API started in the job, or a deployed
					stage. The same files run on both:{' '}
					<code className="whitespace-nowrap">{'e2e/**/*.e2e.test.ts'}</code>.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Config</h2>
				<CodeBlock
					code={`// vitest.e2e.config.ts — the local target: the app started by the project's setup
export default e2eConfig({
  contract: './src/contract.ts',
  localSetup: './vitest.e2e.local.ts',
  productionWriteRoutes: ['POST /api/v1/auth/sign-in', 'POST /api/v1/auth/token'],
  root: import.meta.dirname,
  suite: 'full',
  target: 'local',
})

// vitest.e2e.smoke.config.ts — the same, with suite: 'smoke'

// vitest.smoke.config.ts / vitest.e2e.full.config.ts — a stage
export default e2eConfig({
  contract: './src/contract.ts',
  environmentFile: '../../.env',
  exclude: ['e2e/backoffice/**'],
  productionWriteRoutes: […],
  root: import.meta.dirname,
  suite: 'smoke', // or 'full'
  target: 'stage',
})`}
					filename="@turystack/nestjs-testing/e2e/vitest"
					language="ts"
				/>
				<PropsTable props={options} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Emulator only</h2>
				<p className="max-w-3xl text-muted-foreground">
					For a suite that invokes lambdas or reads queues. The run stops before
					starting when the shell points at a real AWS account.
				</p>
				<CodeBlock
					code={`export default e2eConfig({
  emulatorOnly: true, // local endpoint, the keys test/test, no profile
  localSetup: './vitest.e2e.local.ts',
  productionWriteRoutes: [],
  root: import.meta.dirname,
  suite: 'full',
  target: 'local',
})`}
					filename="apps/workers/vitest.e2e.config.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Scripts</h2>
				<p className="max-w-3xl text-muted-foreground">
					The default column is the retry count.
				</p>
				<PropsTable props={scripts} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The target</h2>
				<p className="max-w-3xl text-muted-foreground">
					API_URL, TEST_API_KEY, STAGE and each site's address: from SSM in a
					workflow, from environmentFile locally. The shell wins.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					With contract, the setup refuses to open the run when the OpenAPI the
					API publishes differs from it.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The report: e2e-results/&lt;local|local-smoke|smoke|full&gt;.junit.xml
					and e2e-results/flaky.json, which the pipeline uploads.
				</p>
			</section>
		</div>
	)
}
