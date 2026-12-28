import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/infra/blueprint')({
	component: Page,
})

/** Read from `infra/README.md`, "The blueprint on Amplify". */
const once = [
	'Install the Amplify GitHub App on the account that owns the repository',
	'Create a classic token with the admin:repo_hook scope only, short expiry',
	'Put it in SSM as /<project>/AMPLIFY_GITHUB_ACCESS_TOKEN, outside every stage',
	'Run bootstrap, then delete the parameter and revoke the token',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Deploy</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Blueprint on Amplify
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The blueprint has a server, and Amplify takes no manual deploy of an
					SSR app. So Amplify builds it, per stage.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One app per stage
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					&lt;stage&gt;-&lt;project&gt;-&lt;app&gt;, connected to the branch by
					the Amplify GitHub App, auto-build off: no push builds anything.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					bootstrap creates the apps: creating one takes a GitHub token. up owns
					the branch, its secrets read from SSM.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">deploy-blueprint</h2>
				<CodeBlock
					code="turystack-infra deploy-blueprint --stage dev --sha <sha>"
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Sets BLUEPRINT_COMMIT, starts a RELEASE job and follows it every 15 s
					to SUCCEED. It fails on FAILED or CANCELLED.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The build spec checks BLUEPRINT_COMMIT out and fails when HEAD is not
					it, so no newer head of the branch ships.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The blueprint jobs share one concurrency group per stage,
					blueprint-&lt;stage&gt;.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Once, before the first bootstrap
				</h2>
				<ol className="max-w-3xl list-decimal space-y-2 pl-5 text-muted-foreground">
					{once.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Keep no amplify.yml in the repository: it would override the build
					spec.
				</p>
			</section>
		</div>
	)
}
