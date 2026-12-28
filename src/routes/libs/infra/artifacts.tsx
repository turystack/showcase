import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/infra/artifacts')({
	component: Page,
})

/** Read from `infra/README.md`, "Artifacts written once". */
const holds = [
	"dev's grant takes s3:PutObject on *.tar.gz only with the s3:if-none-match header",
	'Its guardrails deny a put without the header, and every delete',
	'stg and prd write only their own deployments/<stage>.json',
	'The bucket policy denies the same to every principal, a person included',
	'No E2E job holds a role that writes the bucket at all',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Deploy</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Artifacts and config
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Built once, promoted as the same bytes: an artifact is never replaced,
					and a site reads its stage at boot.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Artifacts written once
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A commit's artifact, &lt;sha&gt;/&lt;app&gt;.tar.gz, is what Release
					and Rollback deploy to stg and prd.
				</p>
				<CodeBlock
					code={`aws s3api put-object --if-none-match '*'   # S3 answers 412 when the key exists`}
					filename="artifact upload"
					language="bash"
				/>
				<ul className="space-y-2 text-muted-foreground">
					{holds.map((entry) => (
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
					The API's image is held the same way, by the repository's immutable
					tags.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">/config.json</h2>
				<p className="max-w-3xl text-muted-foreground">
					A single-page app compiles in no address. The infra writes
					/config.json into each site's bucket; the app reads it at boot.
				</p>
				<CodeBlock
					code={`{
  "apiBaseUrl": "…",   // the stage's API
  "origins": { … },    // every site of the stage, by app folder
  "socialProviders": [ // sign-in app only; absent when none is on
    { "provider": "google", "clientId": "…" }
  ],
  "stage": "dev",
  "stripePublishableKey": "pk_…" // a site's own publicKeys
}`}
					filename="/config.json"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					deploy-site never overwrites or deletes it. In development the app's
					Vite server answers it from .env.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					socialProviders: each provider whose public id is in secrets (the
					API's key). Facebook sends its app id, never the secret.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Its one shape lives in @turystack/infra/site-config: SiteConfig,
					renderSiteConfig, parseSiteConfig, socialProvidersOf.
				</p>
			</section>
		</div>
	)
}
