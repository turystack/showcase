import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/infra/commands')({
	component: Page,
})

/** Read from `infra/README.md`, "Commands", and `infra/src/cli.ts`. */
const commands = [
	{
		description: "Once, with an administrator's credentials and gh",
		name: 'bootstrap',
		type: 'no stage',
	},
	{
		description: 'The declaration and the app folders it deploys',
		name: 'check',
		type: 'no stage',
	},
	{
		description: 'What up would change; --comment as Markdown for the PR',
		name: 'preview',
		type: '--stage',
	},
	{
		description: 'Refuses while a declared secret is missing',
		name: 'up',
		type: '--stage [--image <sha>]',
	},
	{
		description: 'Exit 1 when the stage drifted',
		name: 'drift',
		type: '--stage',
	},
	{
		description: "The stage's outputs, as JSON",
		name: 'outputs',
		type: '--stage',
	},
	{
		description: "A site's /config.json",
		name: 'config-json',
		type: '--stage --app [--out dir]',
	},
	{
		description: 'Runs the migration task and waits for it',
		name: 'migrate',
		type: '--stage',
	},
	{
		description: "Moves the API to a commit's image, waits for /health",
		name: 'deploy-api',
		type: '--stage --image <sha>',
	},
	{
		description: "A site from a commit's artifact; keeps /config.json",
		name: 'deploy-site',
		type: '--stage --app --sha',
	},
	{
		description: 'Amplify builds that commit; waits for the job',
		name: 'deploy-blueprint',
		type: '--stage --sha',
	},
	{
		description: 'Appends a deploy; --rollback drops the ones after it',
		name: 'record',
		type: '--stage --sha [--rollback]',
	},
	{
		description: "The commit before the stage's current one",
		name: 'previous',
		type: '--stage',
	},
	{
		description: 'Catalogued values from SSM, secrets masked',
		name: 'env',
		type: '--stage --keys',
	},
	{
		description: 'Posts to Discord, the webhook read from SSM',
		name: 'notify',
		type: '--stage --message',
	},
	{
		description: "A commit's artifact, written once",
		name: 'artifact upload|download',
		type: '--app --sha',
	},
	{
		description: "Builds and pushes the API's image of a commit",
		name: 'image',
		type: '--sha',
	},
	{
		description: "Installs the stage's signing, every password masked",
		name: 'mobile signing',
		type: '--stage --app --platform',
	},
	{
		description: "Writes the release build's files, each once",
		name: 'mobile upload',
		type: '--stage --app --platform --build --from',
	},
	{
		description: "Runs fastlane with the stage's store credentials",
		name: 'mobile publish',
		type: '--stage dev|prd --app --platform --identifier --from',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Deploy</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Commands
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					turystack-infra is what the generated workflows call. Every command
					that acts on a stage takes{' '}
					<code className="whitespace-nowrap">--stage</code>.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`turystack-infra bootstrap                          # once, with an administrator's credentials and gh
turystack-infra check                              # the declaration and the app folders it deploys
turystack-infra preview --stage dev [--comment f]  # what up would change
turystack-infra up --stage dev [--image <sha>]     # refuses while a declared secret is missing
turystack-infra drift --stage stg                  # exit 1 when the stage drifted
turystack-infra outputs --stage dev
turystack-infra config-json --stage dev --app console [--out dir]
turystack-infra migrate --stage dev
turystack-infra deploy-api --stage dev --image <sha>
turystack-infra deploy-site --stage dev --app console --sha <sha>
turystack-infra deploy-blueprint --stage dev --sha <sha>  # Amplify builds that commit
turystack-infra record --stage dev --sha <sha> [--rollback]
turystack-infra previous --stage prd
turystack-infra env --stage dev --keys API_URL,TEST_API_KEY
turystack-infra notify --stage dev --message "…"   # Discord, webhook from SSM
turystack-infra artifact upload|download --app <name> --sha <sha> …
turystack-infra image --sha <sha>                  # the API's image, built once
turystack-infra mobile signing --stage dev --app <name> --platform ios|android
turystack-infra mobile upload --stage dev --app <name> --platform ios|android --build <n> --from <dir>
turystack-infra mobile publish --stage dev|prd --app <name> --platform ios|android --identifier <id> --from <dir>`}
					filename="terminal"
					language="bash"
				/>
				<PropsTable props={commands} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">bootstrap</h2>
				<p className="max-w-3xl text-muted-foreground">
					Creates, once per project, what no stage owns: the Pulumi state bucket
					and its KMS key, GitHub's OIDC provider, the roles.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Also the image repository, the artifacts buckets and, with amplify(),
					the blueprint's Amplify app of each stage.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					It ends by configuring the repository through gh api. It converges, so
					it runs again safely.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">mobile</h2>
				<p className="max-w-3xl text-muted-foreground">
					signing installs the certificate in a keychain of the run on iOS, and
					the keystore in RUNNER_TEMP on Android.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A field missing fails the job with the secret's name and the fields it
					lacks.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					upload keys each file under{' '}
					<code className="whitespace-nowrap">
						&lt;stage&gt;/&lt;platform&gt;/&lt;version&gt;+&lt;build&gt;/
					</code>
					: the version from the app's package.json, the build the run's number.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					publish runs in dev and prd only, MOBILE_PUBLISHING_STAGES: stg is
					stored only. The jobs are in{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/pipeline/native-apps"
					>
						@turystack/pipeline
					</Link>
					.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Stopping a task</h2>
				<p className="max-w-3xl text-muted-foreground">
					ECS takes the task out of Cloud Map. Its start command holds SIGTERM
					for 15 s, then Node drains.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The drain is shutdownTimeoutMilliseconds, 25 s by default, handed to
					the container as SHUTDOWN_TIMEOUT_MILLISECONDS.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					stopTimeout is 15 + drain + 5 s, at most Fargate's 120 s. A drain that
					does not fit is refused.
				</p>
			</section>
		</div>
	)
}
