import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/pipeline/workflows')({
	component: Page,
})

/** Read from `WORKFLOWS` in `pipeline/src/names.ts` and the README table. */
const workflows = [
	{
		file: 'pull-request.yml',
		name: 'Pull Request',
		projects: 'Affected',
		trigger: 'A pull request into the base branch',
	},
	{
		file: 'main.yml',
		name: 'Main',
		projects: 'Affected',
		trigger: 'A push to the base branch, deployed to dev',
	},
	{
		file: 'release.yml',
		name: 'Release',
		projects: 'Every',
		trigger: 'By hand, with a version: stg, then prd; built once',
	},
	{
		file: 'nightly.yml',
		name: 'Nightly',
		projects: 'Every',
		trigger: '05:00 UTC, or by hand from the base branch',
	},
	{
		file: 'rollback.yml',
		name: 'Rollback',
		projects: 'Every',
		trigger: 'By hand, with a stage: the previous artifact, never a rebuild',
	},
]

/** Read from `pipeline/src/workflows/deploy.ts` and `main.ts`. */
const mainJobs = [
	{
		job: 'App Build · <app>',
		runs: "Every deployable app, its artifact stored under the commit's sha, once",
	},
	{
		job: 'Deploy · Infra',
		runs: 'turystack-infra up --stage <stage> --image <sha>',
	},
	{
		job: 'Deploy · Database Migration',
		runs: 'turystack-infra migrate, before the API',
	},
	{
		job: 'Deploy · <api>',
		runs: 'Swaps the image and waits for /health',
	},
	{
		job: 'Deploy · <site>',
		runs: 'Side by side with the workers and the blueprint',
	},
	{
		job: 'Record Deployment',
		runs: 'turystack-infra record, read later by Rollback',
	},
	{
		job: 'E2E Smoke · <app>',
		runs: 'test:smoke of every deployed app with an E2E suite, in dev',
	},
	{
		job: 'Notify Discord',
		runs: 'Posts what broke main, and the first push that passes after it',
	},
]

/** Read from `pipeline/src/workflows/nightly.ts`. */
const nightlyJobs = [
	{
		job: 'Dependency Audit',
		runs: 'pnpm audit --prod --audit-level high',
	},
	{
		job: 'Unit Tests · <project>',
		runs: 'Every project, changed or not',
	},
	{
		job: 'E2E Tests · <app>',
		runs: 'test:e2e, every case, of the API and each site, on the local target',
	},
	{
		job: 'E2E Full · <app>',
		runs: 'test:e2e:full of every app with an E2E suite, against dev',
	},
	{
		job: 'Infra Drift · dev',
		runs: 'turystack-infra drift, under the deploy role; stg too',
	},
	{
		job: 'Test Sweeper · dev',
		runs: 'POST /api/v1/test/sweeps, under the test role; stg and prd too',
	},
	{
		job: 'Nightly Result',
		runs: 'Fails when any job failed',
	},
	{
		job: 'Notify Discord',
		runs: 'Posts a failure, or test data a sweep left behind',
	},
]

/** Read from `pipeline/src/workflows/rollback.ts`. */
const rollbackJobs = [
	{
		job: 'Resolve Artifact',
		runs: 'The deploy before the current one: turystack-infra previous',
	},
	{
		job: 'Rollback · <piece>',
		runs: "The API, each site, the workers, the blueprint, from that commit's artifacts",
	},
	{
		job: 'Record Deployment',
		runs: 'turystack-infra record --rollback',
	},
	{
		job: 'Notify Discord',
		runs: 'From which version to which, and who asked',
	},
]

function JobList({
	jobs,
}: {
	jobs: {
		job: string
		runs: string
	}[]
}) {
	return (
		<div className="overflow-hidden rounded-lg border border-border">
			{jobs.map((stage, index) => (
				<div
					className={`flex flex-col gap-1 px-4 py-3 text-sm lg:flex-row lg:gap-6 ${
						index < jobs.length - 1 ? 'border-border border-b' : ''
					}`}
					key={stage.job}
				>
					<code className="shrink-0 text-lib lg:w-[16rem]">{stage.job}</code>
					<span className="text-muted-foreground">{stage.runs}</span>
				</div>
			))}
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Workflows</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					All five
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Every workflow is generated. Pull Request always; the other four once
					infra/infra.ts declares where the apps go.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Workflows</h2>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[44rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Workflow
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									File
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Projects
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Starts on
								</th>
							</tr>
						</thead>
						<tbody>
							{workflows.map((workflow, index) => (
								<tr
									className={
										index < workflows.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={workflow.file}
								>
									<td className="px-4 py-3 font-medium">{workflow.name}</td>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{workflow.file}</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{workflow.projects}
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{workflow.trigger}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground">
					check fails when an app of kind api, spa, docs or workers has no entry
					in infra/infra.ts (ARC-TOP-10).
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Names</h2>
				<p className="max-w-3xl text-muted-foreground">
					English, every word capitalised, E2E always upper case. A job for one
					project or stage ends in{' '}
					<code className="whitespace-nowrap">· &lt;name&gt;</code>.
				</p>
				<CodeBlock
					code={`Unit Tests · console
E2E Tests · console
Deploy · Database Migration
E2E Smoke · api
Staging Deploy · api
Production E2E Smoke · console
E2E Full · console
Infra Drift · stg
Test Sweeper · dev
Rollback · api`}
					filename="GitHub Actions"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Release runs the same jobs twice, one prefix per stage: Staging and
					Production.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Main</h2>
				<p className="max-w-3xl text-muted-foreground">
					The checks of the affected projects, then the deploy to dev, in this
					order:
				</p>
				<JobList jobs={mainJobs} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					A second build of the same commit fails instead of replacing its
					artifact.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Release</h2>
				<p className="max-w-3xl text-muted-foreground">
					Run workflow, with a version. That click is the decision: stg, its
					smokes, then prd.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Resolve Version tags the commit, or finds its tag. It runs from the
					base branch only, on a commit Main passed.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Nothing is built: the commit's artifacts are promoted. Amplify builds
					the blueprint from the same commit.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Nightly</h2>
				<JobList jobs={nightlyJobs} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					A sweep that leaves anything behind answers 500
					testing.sweep_incomplete, and the Nightly fails.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Rollback</h2>
				<JobList jobs={rollbackJobs} />
				<p className="max-w-3xl text-muted-foreground">
					The prd role trusts Release and Rollback, both read at the base
					branch, and nothing else.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Roles</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every AWS step assumes a role through GitHub's OIDC token. No key is
					stored.
				</p>
				<CodeBlock
					code={`<stage>-<project>-deploy   a deploy job      environment dev · stg · prd
<stage>-<project>-tests    E2E Smoke, E2E Full, Test Sweeper
<project>-preview          Infra Preview, read-only`}
					filename="roles"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					A test job names dev-tests, stg-tests or prd-tests, which no deploy
					role trusts. The trust is in{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/infra/roles"
					>
						@turystack/infra
					</Link>
					.
				</p>
			</section>
		</div>
	)
}
