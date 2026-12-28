import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/infra/roles')({
	component: Page,
})

/** Read from `infra/README.md`, "Who may assume a role". */
const roles = [
	{
		environment: 'dev',
		name: 'dev-<project>-deploy',
		workflows: 'main.yml, nightly.yml, rollback.yml @ the base branch',
	},
	{
		environment: 'stg',
		name: 'stg-<project>-deploy',
		workflows:
			'release.yml @ refs/tags/v*; nightly.yml, rollback.yml @ the base branch',
	},
	{
		environment: 'prd',
		name: 'prd-<project>-deploy',
		workflows: 'release.yml @ refs/tags/v*; rollback.yml @ the base branch',
	},
	{
		environment: 'dev-tests',
		name: 'dev-<project>-tests',
		workflows: 'main.yml, nightly.yml @ the base branch',
	},
	{
		environment: 'stg-tests',
		name: 'stg-<project>-tests',
		workflows: 'release.yml @ refs/tags/v*; nightly.yml @ the base branch',
	},
	{
		environment: 'prd-tests',
		name: 'prd-<project>-tests',
		workflows: 'release.yml @ refs/tags/v*',
	},
	{
		environment: '— (pull request)',
		name: '<project>-preview',
		workflows: 'pull-request.yml @ refs/pull/*/merge',
	},
]

/** Read from `infra/README.md`, "The repository's side". */
const repositorySide = [
	'Environments: deployment branch policies equal to the refs each role trusts',
	'prd-approval: v* tags, with the release approvers as required reviewers',
	'Base Branch ruleset: no deletion, no force push, one approving review',
	'Release Tags ruleset: refs/tags/v* created, moved or deleted by nobody',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Access</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					OIDC roles
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					No key is stored. A job assumes a role with GitHub's OIDC token: one
					deploy role and one test role per stage.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Who may assume a role
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Two claims must hold: sub names the role's environment, and
					job_workflow_ref is a workflow file and ref the role lists.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[44rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Role
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Environment
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Workflows
								</th>
							</tr>
						</thead>
						<tbody>
							{roles.map((role, index) => (
								<tr
									className={
										index < roles.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={role.name}
								>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{role.name}</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{role.environment}
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{role.workflows}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground">
					A job of another workflow, a new workflow file, or one dispatched from
					another branch is refused, even in the right environment.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The test role</h2>
				<p className="max-w-3xl text-muted-foreground">
					What E2E Smoke, E2E Full, the Test Sweeper and the Nightly's failure
					notice assume: they run the suite's code.
				</p>
				<CodeBlock
					code={`reads     API_URL, TEST_API_KEY, every site's address (dev: DISCORD_WEBHOOK_URL)
invokes   the stage's functions, with workers()
never     an artifact, an image, the state, a role, another secret`}
					filename="testRolePolicy"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Its token names the test environment, which no deploy role trusts.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The deploy role</h2>
				<p className="max-w-3xl text-muted-foreground">
					Scoped to its own prefix, parameters and turystack:stage tag. Only dev
					writes artifacts and pushes images.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Every role it creates carries the stage's permissions boundary. It
					never changes its own role or the stage's test role.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Native app secrets
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A person puts them; the roles only read. Signing is per stage, store
					credentials only where a stage publishes.
				</p>
				<CodeBlock
					code={`<stage>/<project>/signing/<app>    Secrets Manager    the deploy role of that stage
/<stage>-mobile/<project>/<KEY>    SSM SecureString   the dev and prd deploy roles`}
					filename="mobile secrets"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Each deploy role reads its own signing secrets and nothing else of
					Secrets Manager (MobileSigningRead). No test role reads one.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Store credentials sit outside /&lt;stage&gt;/&lt;project&gt;/, which
					the running API and the workers read whole.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					MobileStoreCredentialsRead is ssm:GetParameter alone. stg's role, the
					running code, the test roles and the preview role do not read them.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The repository's side
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A trust on a workflow file holds only while nobody else writes it.
					bootstrap ends by converging, through gh api:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{repositorySide.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{entry}</span>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The release approvers bypass both rulesets. Nothing is stored: gh is
					the person's own.
				</p>
			</section>
		</div>
	)
}
