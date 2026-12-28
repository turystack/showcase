import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/infra/')({
	component: Page,
})

/** Read from `infra/README.md`, "What a stage gets". */
const pieces = [
	{
		description: 'VPC, subnets per zone, NAT, S3 gateway endpoint',
		name: 'network()',
		type: 'EGRESS_IPS',
	},
	{
		description: 'RDS PostgreSQL: private, encrypted, kept on removal',
		name: 'postgres()',
		type: 'DATABASE_URL',
	},
	{
		description: 'ElastiCache Valkey/Redis, TLS in transit',
		name: 'redis()',
		type: 'REDIS_URL',
	},
	{
		description: 'ECS Fargate, no load balancer: API Gateway → Cloud Map',
		name: 'service()',
		type: 'API_URL',
	},
	{
		description: 'Private versioned S3 behind CloudFront, /config.json',
		name: 'site()',
		type: 'AUTH_APP_URL · <APP>_ORIGIN',
	},
	{
		description: "The branch of the stage's Amplify app, auto-build off",
		name: 'amplify()',
		type: 'BLUEPRINT_URL',
	},
	{
		description: 'One workers role (Lambda + Scheduler), security group',
		name: 'workers()',
		type: 'WORKERS_ROLE_ARN · …',
	},
	{
		description:
			'One AppSync Events API: IAM publishes, a Lambda authorizer lets apps connect and subscribe; needs workers()',
		name: 'realtime()',
		type: 'REALTIME_EVENTS_ENDPOINT · REALTIME_EVENTS_REGION · …',
	},
	{
		description: 'SES configuration set and identity per stage',
		name: 'email()',
		type: 'EMAIL_FROM · TEST_INBOX_BUCKET · …',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/infra
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						Deploys a Turystack project to AWS from one typed declaration,
						infra/infra.ts. Pulumi runs underneath.
					</p>
					<p>
						One stack per stage. The stage always comes from --stage, never from
						a default.
					</p>
				</div>
			</header>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					code="pnpm add -D @turystack/infra"
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The project writes no Pulumi.yaml and no program. The package entry
					loads no Pulumi; only the bin does.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Declaration</h2>
				<CodeBlock
					code={`// infra/infra.ts
import { amplify, defineInfra, network, postgres, redis, service, site } from '@turystack/infra'

export default defineInfra({
  api: service({ app: 'api', migrate: 'pnpm -w run database:migrate' }),
  blueprint: amplify({ app: 'blueprint' }),
  cache: redis(),
  database: postgres(),
  domain: { zone: 'acme.com' },          // optional: without it, AWS addresses
  network: network(),
  project: 'acme',
  region: 'us-east-1',
  repository: 'acme-org/acme',           // whose workflows may deploy; bootstrap needs it
  secrets: ['ACCESS_SECRET', 'TEST_API_KEY', 'TEST_EMAIL_DOMAIN'],
  sites: {
    auth: site({ app: 'auth', signIn: true }),
    console: site({ app: 'console' }),
  },
})`}
					filename="infra/infra.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					A value may differ by stage:{' '}
					<code className="whitespace-nowrap">
						{"{ prd: 'db.t4g.medium', default: 'db.t4g.micro' }"}
					</code>
					.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					email(), workers(), baseBranch (main by default) and releaseApprovers
					are optional.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					service(), site(), amplify() and workers() take enabled: false:
					declared, and never created or deployed.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					What a stage gets
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Each piece writes its parameters under
					/&lt;stage&gt;/&lt;project&gt;/, the type column below.
				</p>
				<PropsTable props={pieces} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					realtime() is opt-in. On a developer machine nothing of it runs:{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/aws-appsync-events-emulator/connecting-apps"
					>
						@turystack/aws-appsync-events-emulator
					</Link>{' '}
					serves the real flow on plain HTTP, with
					REALTIME_EVENTS_ENDPOINT=http://&lt;emulator&gt;:4580/event,
					REALTIME_EVENTS_REGION=us-east-1 and
					REALTIME_EVENTS_WEBSOCKET_ENDPOINT=ws://&lt;emulator&gt;:4580/event/realtime.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Resources are named &lt;stage&gt;-&lt;project&gt;-&lt;name&gt;; a
					workers handler's are
					&lt;stage&gt;-&lt;project&gt;-&lt;dom&gt;-&lt;handler&gt;-&lt;type&gt;
					(fn, q, dlq, rule, sch), &lt;dom&gt; its domain's 3-letter code from
					turystack.domainCodes — prd-acme-eml-send-email-fn. Outside prd, hosts
					are &lt;stage&gt;-&lt;name&gt;.&lt;zone&gt;.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">The workflows</h2>
				<p className="max-w-3xl text-muted-foreground">
					<Link
						className="text-lib hover:underline"
						to="/libs/pipeline/workflows"
					>
						@turystack/pipeline
					</Link>{' '}
					renders Main, Release, Nightly and Rollback from this declaration.
					They call turystack-infra.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					Not exercised for real
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Proven offline only: Pulumi runtime mocks, the policies as data, the
					AWS CLI calls as argument lists.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					No stack has been deployed, and no command has reached AWS.
				</p>
			</section>
		</div>
	)
}
