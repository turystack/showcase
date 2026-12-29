import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/pipeline/pull-request')({
	component: Page,
})

/** Read from `pipeline/src/workflows/pull-request.ts` and the README table. */
const stages = [
	{
		job: 'Setup',
		runs: 'Checkout, pnpm, Node, pnpm install --frozen-lockfile; the store cached by the lockfile',
	},
	{
		job: 'Affected Projects',
		runs: 'turystack-pipeline affected; every job after it reads the list',
	},
	{
		job: 'Package Build',
		runs: 'domains/* and packages/* from a clean checkout; dist handed to the later jobs',
	},
	{
		job: 'Static Checks',
		runs: 'Biome · Typecheck · Contract Sync · Pipeline Sync',
	},
	{
		job: 'Pattern Gates',
		runs: 'turystack-proof structure',
	},
	{
		job: 'Unit Tests · <project>',
		runs: "test:coverage, the per-file floor on; a domain's runs its database cases too, on the declared services",
	},
	{
		job: 'E2E Tests · <api>',
		runs: 'test:e2e:smoke: the critical cases, against the API its setup starts in the job, on a disposable <api>_e2e database',
	},
	{
		job: 'E2E Tests · <spa>',
		runs: "test:e2e:smoke: the @smoke cases, project local-smoke, against the API's local target and every site built",
	},
	{
		job: 'App Build · <app>',
		runs: 'The build of each affected app, after Package Build and every check; nothing is published',
	},
	{
		job: 'Infra Preview',
		runs: 'With infra/infra.ts: comments turystack-infra preview and nestjs-events diff; skipped for forks',
	},
	{
		job: 'Pull Request Result',
		runs: 'The one required check: fails when any job failed or was cancelled',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Workflows</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Pull Request
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					pull-request.yml runs on every pull request into the base branch, and
					only for the projects it touches.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Jobs</h2>
				<div className="overflow-hidden rounded-lg border border-border">
					{stages.map((stage, index) => (
						<div
							className={`flex flex-col gap-1 px-4 py-3 text-sm lg:flex-row lg:gap-6 ${
								index < stages.length - 1 ? 'border-border border-b' : ''
							}`}
							key={stage.job}
						>
							<code className="shrink-0 text-lib lg:w-[16rem]">
								{stage.job}
							</code>
							<span className="text-muted-foreground">{stage.runs}</span>
						</div>
					))}
				</div>
				<p className="max-w-3xl text-muted-foreground">
					A per-project job the change does not reach is skipped, not queued: a
					change to one app costs that app's jobs.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Names</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every name is English, every word capitalised, E2E always upper case.
					A job for one project ends in{' '}
					<code className="whitespace-nowrap">· &lt;project&gt;</code>.
				</p>
				<CodeBlock
					code={`Unit Tests · console
Unit Tests · iam
E2E Tests · api
E2E Tests · console
App Build · api
App Build · console`}
					filename="GitHub Actions"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The tests hold every generated name to NAME_RULE, the same rule as a
					pattern.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Two projects whose job would carry one name, domains/billing and
					packages/billing, are refused: rename one folder.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The file</h2>
				<CodeBlock
					code={`# generated — do not edit
# Source: pipeline/pipeline.ts, rendered by @turystack/pipeline.
# Change the declaration and run pnpm pipeline:generate; pnpm pipeline:check
# fails on any difference between this file and what the declaration renders.

name: Pull Request

on:
  pull_request:
    branches:
      - main

concurrency:
  group: pull-request-\${{ github.event.pull_request.number }}
  cancel-in-progress: true

permissions:
  contents: read`}
					filename=".github/workflows/pull-request.yml"
					language="yaml"
				/>
				<p className="max-w-3xl text-muted-foreground">
					concurrency cancels the previous run of the same pull request. The
					token reads the repository and nothing else.
				</p>
			</section>
		</div>
	)
}
