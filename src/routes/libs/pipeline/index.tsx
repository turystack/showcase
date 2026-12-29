import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/pipeline/')({
	component: Page,
})

/** Read from `pipeline/src/cli.ts` and `pipeline/README.md` (Usage). */
const commands = [
	{
		description: 'Writes every workflow the declaration renders',
		name: 'generate',
		type: 'turystack-pipeline generate',
	},
	{
		description: 'Exit 1 on any drift, one line per problem',
		name: 'check',
		type: 'turystack-pipeline check',
	},
	{
		description: 'Changed project folders and their dependents',
		name: 'affected',
		type: '--base <ref>',
	},
]

/** Read from `PipelineApp.kind` in `pipeline/src/declaration.ts`. */
const appKinds = [
	{
		description: 'The Nest API: unit tests and a build',
		name: 'api',
		type: 'AppKind',
	},
	{
		description: 'The Lambda handlers: unit tests and a build',
		name: 'workers',
		type: 'AppKind',
	},
	{
		description: 'A Vite app: unit tests and a build',
		name: 'spa',
		type: 'AppKind',
	},
	{
		description: 'The blueprint: a build, no unit tests',
		name: 'docs',
		type: 'AppKind',
	},
	{
		description: 'A native app: its own jobs, built once per stage',
		name: 'ios · android',
		type: 'AppKind',
	},
]

/** Read from `enabled` and `workflows` in `pipeline/src/declaration.ts`. */
const switches = [
	{
		default: 'true',
		description: 'false: its jobs are listed as disabled and never run',
		name: 'apps · domains · packages[].enabled',
		type: 'boolean',
	},
	{
		default: 'true',
		description: 'false: listed, with every job disabled',
		name: 'workflows.nightly.enabled',
		type: 'boolean',
	},
	{
		default: 'true',
		description: 'false: listed, with every job disabled',
		name: 'workflows.rollback.enabled',
		type: 'boolean',
	},
]

/** Read from `pipeline/README.md`, the E2E paragraph. */
const e2eScripts = [
	{
		description: 'E2E Tests, every pull request and push: the critical cases',
		name: 'test:e2e:smoke',
		type: 'local target',
	},
	{
		description: 'E2E Tests of the Nightly: every case',
		name: 'test:e2e',
		type: 'local target',
	},
	{
		description: 'E2E Smoke, after every deploy',
		name: 'test:smoke',
		type: 'a stage',
	},
	{
		description: 'E2E Full, every night',
		name: 'test:e2e:full',
		type: 'a stage',
	},
]

/** Read from `pipeline/README.md`, "Notices on Discord". */
const channels = [
	{
		description: 'A release, rollback or smoke that failed',
		name: '#production',
		type: 'DISCORD_WEBHOOK_PRODUCTION',
	},
	{
		description: 'Waiting for approval, published, rolled back',
		name: '#deploys',
		type: 'DISCORD_WEBHOOK_DEPLOYS',
	},
	{
		description: 'Pull requests, main and the night',
		name: '#pipeline',
		type: 'DISCORD_WEBHOOK_PIPELINE',
	},
	{
		description: 'The alarms of AWS. Written to SSM by the deploy',
		name: '#alerts',
		type: 'DISCORD_WEBHOOK_ALERTS',
	},
	{
		description: 'What the account spends. Only with budget()',
		name: '#budget',
		type: 'DISCORD_WEBHOOK_BUDGET',
	},
]

const notices = [
	{
		description: 'The jobs, the step each stopped at and the author',
		name: 'Pull Request',
		type: 'on failure',
	},
	{
		description: 'What broke main, then the first push that passes',
		name: 'Main',
		type: 'on failure and recovery',
	},
	{
		description: 'Waiting for approval, in production, or what failed',
		name: 'Release',
		type: 'always',
	},
	{
		description: 'Tests, drift, audit, or test data left behind',
		name: 'Nightly',
		type: 'on failure',
	},
	{
		description: 'From which version to which, and who asked',
		name: 'Rollback',
		type: 'always',
	},
]

/** Read from `check` in `pipeline/src/sync.ts`. */
const drift = [
	'A generated workflow is missing, edited by hand, or no longer rendered',
	'A workflow without the generated header sits in .github/workflows',
	'A folder of apps/, domains/ or packages/ with a package.json is not declared',
	'The declaration names a folder that is not there',
	'A domain lacks test:coverage, the script its Unit Tests job runs',
	"An app's e2eTests and its E2E scripts disagree",
	'A deployable app has no entry in infra/infra.ts, or there is no infra/infra.ts',
	'infra/infra.ts still deploys an app declared enabled: false',
	'infra/infra.ts names another base branch',
]

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/pipeline
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						One typed declaration, pipeline/pipeline.ts, becomes the GitHub
						Actions workflows of a Turystack repository.
					</p>
					<p>
						With infra/infra.ts it also writes Main, Release, Nightly and
						Rollback: five workflows, all generated.
					</p>
					<p>
						The YAML is generated, never edited by hand: check fails when it and
						the declaration disagree.
					</p>
				</div>
			</header>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					code="pnpm add -D @turystack/pipeline"
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					turystack create installs it and writes the declaration. It needs Node
					22.18 or later: pipeline.ts loads with types stripped.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Declaration</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every project is named here: each app with its kind, each domain, each
					package. The workflows depend on this file alone.
				</p>
				<CodeBlock
					code={`// pipeline/pipeline.ts
import { definePipeline } from '@turystack/pipeline'

export default definePipeline({
  apps: [
    { kind: 'api', name: 'api' },
    { kind: 'spa', name: 'console' },
    { kind: 'docs', name: 'blueprint' },
  ],
  baseBranch: 'main',
  domains: [{ name: 'iam' }, { name: 'order' }],
  node: '24',
  packages: [{ name: 'web-ui' }, { name: 'theme', unitTests: false }],
  pnpm: '10',
  project: 'acme',
  services: { postgres: '16-alpine' },
})`}
					filename="pipeline/pipeline.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The docs app is the blueprint: it lives in blueprint/, at the root,
					and not in apps/.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					services are the image tags the tests run against: Postgres by
					default; DynamoDB (add dynamodb) and Redis (add redis --for) only when
					declared.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">App kinds</h2>
				<PropsTable props={appKinds} />
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					Turning something off
				</h2>
				<PropsTable props={switches} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					An app off here is off in infra/infra.ts too, or check fails. Off only
					in the infra, it is tested and never deployed.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">E2E suites</h2>
				<p className="max-w-3xl text-muted-foreground">
					An api, spa or workers app has an E2E suite unless declared e2eTests:
					false. A docs app has none unless declared true.
				</p>
				<PropsTable props={e2eScripts} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					check holds the flag to the scripts: a declared app missing one, and
					an app with them declared false, both fail.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The suite lives in &lt;app&gt;/e2e/, never under src, for the API and
					every site; the report goes to &lt;app&gt;/e2e-results/.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					Notices on Discord
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every workflow ends in Notify Discord. Each channel's webhook is a
					repository secret.
				</p>
				<PropsTable props={channels} />
				<CodeBlock
					code={`definePipeline({
  // …
  notifications: { locale: 'pt-BR' }, // 'en' by default
})`}
					filename="pipeline/pipeline.ts"
					language="ts"
				/>
				<PropsTable props={notices} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					Without a channel's secret, or when Discord answers an error, the job
					says so and ends well: a notice never fails a run.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<CodeBlock
					code={`turystack-pipeline generate              # writes .github/workflows/*.yml
turystack-pipeline check                 # exit 1 on any drift
turystack-pipeline affected --base origin/main`}
					filename="terminal"
					language="bash"
				/>
				<PropsTable props={commands} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							generate opens each file with "# generated — do not edit". Every
							workflow is generated: a hand-written one fails check.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The same declaration renders the same bytes. A generated file it
							no longer renders is deleted.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							affected reads git diff --no-renames, then asks pnpm who depends
							on those folders. A change outside them affects every project.
						</span>
					</li>
				</ul>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Staying in sync</h2>
				<p className="max-w-3xl text-muted-foreground">
					<Link
						className="text-lib hover:underline"
						to="/libs/cli"
					>
						turystack add domain
					</Link>{' '}
					and add audience write their project into the declaration and run
					generate.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					check fails, one line each, when:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{drift.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{entry}</span>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground">
					The gate pipeline-in-sync (ARC-TOP-9) of{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/proof-mode-gates"
					>
						@turystack/proof-mode-gates
					</Link>{' '}
					runs check, and the Static Checks job runs it too.
				</p>
			</section>
		</div>
	)
}
