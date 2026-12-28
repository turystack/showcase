import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-events/infra')({
	component: Page,
})

const flags = [
	{
		default: '—',
		description: 'Required by diff, deploy, remove and dev.',
		name: '--stage',
		required: false,
		type: '<name>',
	},
	{
		default: 'AWS_PROFILE',
		description: 'Falls back to the default credential chain.',
		name: '--profile',
		required: false,
		type: '<name>',
	},
	{
		default: 'AWS_REGION',
		description: "Falls back to the profile's region.",
		name: '--region',
		required: false,
		type: '<name>',
	},
	{
		default: 'false',
		description: 'generate only. Fails when stale, writes nothing.',
		name: '--check',
		required: false,
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Skips pnpm run build. dist/ must be current.',
		name: '--no-build',
		required: false,
		type: 'boolean',
	},
	{
		default: 'dist',
		description: 'Compiled output to scan for handlers.',
		name: '--out-dir',
		required: false,
		type: '<dir>',
	},
	{
		default: 'false',
		description: 'Confirms remove.',
		name: '--yes',
		required: false,
		type: 'boolean',
	},
	{
		default: 'root .env',
		description:
			'local only. An env file the lambdas read; repeat it, a later file wins.',
		name: '--env-file',
		required: false,
		type: '<path>',
	},
	{
		default: 'false',
		description:
			'local only. Rebuilds on a change under src/ and updates the changed lambdas.',
		name: '--watch',
		required: false,
		type: 'boolean',
	},
	{
		default: '8',
		description: 'size only. The heaviest bundle accepted.',
		name: '--max-mb',
		required: false,
		type: '<number>',
	},
	{
		default: '—',
		description: 'size only. A lambda that does render e-mails; repeat it.',
		name: '--allow-rendering',
		required: false,
		type: '<function>',
	},
]

const localResources = [
	{
		default: '—',
		description: 'The bus and the one role, as deployed.',
		name: 'local-acme-bus · local-acme-workers-role',
		required: false,
		type: 'bus, role',
	},
	{
		default: '—',
		description:
			'Per handler: DLQ, queue with its redrive, log group, lambda, rule, event source mapping.',
		name: 'local-acme-eml-send-email-dlq | -q | -fn | -rule',
		required: false,
		type: 'eventbridge-sqs',
	},
	{
		default: '—',
		description: 'Rule straight to the lambda; the async DLQ after 2 retries.',
		name: 'local-acme-<dom>-<handler>-rule',
		required: false,
		type: 'eventbridge',
	},
	{
		default: '—',
		description: 'Scheduler schedule with the envelope the adapter reads.',
		name: 'local-acme-<dom>-<handler>-sch',
		required: false,
		type: 'schedule',
	},
	{
		default: '—',
		description: 'Listed as not provisioned: no bucket or stream locally.',
		name: '—',
		required: false,
		type: 's3, dynamodb-stream',
	},
]

const generated = [
	{
		default: '—',
		description: 'Bus rule → own queue + DLQ (14 days) → lambda.',
		name: 'eventbridge-sqs',
		required: false,
		type: 'bus.subscribeQueue',
	},
	{
		default: '—',
		description: 'Bus rule → lambda; 2 retries, then its DLQ.',
		name: 'eventbridge',
		required: false,
		type: 'bus.subscribe',
	},
	{
		default: '—',
		description: 'Default bus rule on the bucket path → queue + DLQ.',
		name: 's3',
		required: false,
		type: 'defaultBus.subscribeQueue',
	},
	{
		default: '—',
		description: 'Scheduler, as the one role → lambda; then DLQ.',
		name: 'schedule',
		required: false,
		type: 'aws.scheduler.Schedule',
	},
	{
		default: '—',
		description: 'Stream in SSM STREAM_<TABLE> → mapping → lambda.',
		name: 'dynamodb-stream',
		required: false,
		type: 'aws.lambda.EventSourceMapping',
	},
]

const names = [
	{
		default: '—',
		description: 'The project bus.',
		name: 'dev-acme-bus',
		required: false,
		type: 'bus',
	},
	{
		default: '—',
		description:
			'The one role of every lambda and schedule — one for the whole app, never one per domain.',
		name: 'dev-acme-workers-role',
		required: false,
		type: 'role',
	},
	{
		default: '—',
		description: 'From infra.bucket. Hash of account + project.',
		name: 'dev-acme-files-<hash6>-bucket',
		required: false,
		type: 'bucket',
	},
	{
		default: '—',
		description:
			'<dom>: the domain’s 3-letter code (root package.json › turystack.domainCodes; eml for email/, trl for database-translation/). <handler>: the class in kebab-case, without Handler — its intent, at most 25 characters.',
		name: 'dev-acme-<dom>-<handler>-fn',
		required: false,
		type: 'function',
	},
	{
		default: '—',
		description: "The handler's queue and dead-letter queue.",
		name: 'dev-acme-<dom>-<handler>-q | -dlq',
		required: false,
		type: 'queue, DLQ',
	},
	{
		default: '—',
		description: 'Its bus rule, or its schedule.',
		name: 'dev-acme-<dom>-<handler>-rule | -sch',
		required: false,
		type: 'rule, schedule',
	},
	{
		default: '—',
		description: 'Every SSM value of the stage.',
		name: '/dev/acme/<KEY>',
		required: false,
		type: 'SSM path',
	},
	{
		default: '—',
		description: 'The SST app; its own stack in the monorepo.',
		name: 'acme-workers',
		required: false,
		type: 'SST app',
	},
]

const infraKeys = [
	{
		default: '—',
		description: "infra.role: @turystack/infra's role, outside sst dev.",
		name: 'WORKERS_ROLE_ARN',
		required: false,
		type: 'String',
	},
	{
		default: '—',
		description: 'infra.vpc: private subnets of the Postgres VPC.',
		name: 'WORKERS_VPC_SUBNETS',
		required: false,
		type: 'StringList',
	},
	{
		default: '—',
		description: 'infra.vpc: the security groups.',
		name: 'WORKERS_VPC_SECURITY_GROUPS',
		required: false,
		type: 'StringList',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Infra &amp; CLI
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The <code>nestjs-events</code> CLI reads every @Handler and writes the
					SST stack for the workers app.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The workers app</h2>
				<p className="text-muted-foreground">
					<code>apps/workers</code> deploys the consumers and schedulers. Name
					each lambda entry <code>*.handler.ts</code>.
				</p>
				<p className="text-muted-foreground">
					The project config comes from{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-events/workers-module"
					>
						WorkersModule.register
					</Link>
					: <code>project</code> and <code>infra</code>, shared by every
					handler.
				</p>
				<CodeBlock
					code={`pnpm add -D sst @aws-sdk/client-ssm @aws-sdk/client-sts
echo .sst >> .gitignore`}
					filename="apps/workers"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<p className="text-muted-foreground">Run inside the workers app.</p>
				<CodeBlock
					code={`nestjs-events generate            # clean build → discover → write sst.generated.ts (+ sst.config.ts once)
nestjs-events generate --check    # CI gate: fails when sst.generated.ts is stale
nestjs-events size                # weighs every lambda bundle, fails over 8 MB
nestjs-events diff   --stage dev
nestjs-events deploy --stage dev [--profile acme-dev] [--region us-east-1]
nestjs-events remove --stage dev --yes
nestjs-events dev    --stage joao      # sst dev (Live) on your own stage
nestjs-events local  --stage local     # the stack on a local AWS emulator, never AWS`}
					filename="apps/workers"
					language="bash"
				/>
				<PropsTable props={flags} />
				<p className="text-muted-foreground text-sm">
					<code>--check</code> names the handler blocks that drifted. diff and
					deploy run generate first.
				</p>
				<p className="text-muted-foreground text-sm">
					<code>size</code> also fails when a lambda that only sends
					notifications bundles the e-mail renderer.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What each source gets
				</h2>
				<p className="text-muted-foreground">
					Settings come from the{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-events/handler-decorator"
					>
						third @Handler argument
					</Link>
					. Every handler goes through EventBridge.
				</p>
				<PropsTable props={generated} />
				<p className="text-muted-foreground text-sm">
					S3 only publishes to the default bus, so S3 rules live there, filtered
					by the stage's bucket name.
				</p>
				<p className="text-muted-foreground text-sm">
					Broken settings fail at generate, with the handler named, before
					anything reaches AWS.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Naming: stage first, type last
				</h2>
				<p className="text-muted-foreground">
					Every name is{' '}
					<code>&lt;stage&gt;-&lt;project&gt;-&lt;name&gt;-&lt;type&gt;</code>.
					With project <code>acme</code>, bucket <code>files</code> and stage{' '}
					<code>dev</code>:
				</p>
				<PropsTable props={names} />
				<CodeBlock
					code={`{ "turystack": { "domainCodes": { "billing": "bil", "billing-catalog": "cat", "iam": "iam" } } }`}
					filename="package.json (root)"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					The code is the domain’s rule id prefix, lowercased (BIL-14 → bil),
					one per package of domains/. A handler of 25 characters at most fits
					whole even at the longest stage and project.
				</p>
				<CodeBlock
					code={`mariaeduarda-acme-bil-expire-checkout-sessions-sch   # 50
prd-acme-eml-send-email-fn                           # 26
prd-acme-trl-translate-content-q                     # 32`}
					filename="names"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					workersBundleName(dom, handler) spells &lt;dom&gt;-&lt;handler&gt;:
					the middle of every name, and the bundle —
					&lt;dom&gt;-&lt;handler&gt;.mjs, Lambda handler
					&lt;dom&gt;-&lt;handler&gt;.handler, no dot inside. Past AWS's limit
					the middle is cut and a 4-hex hash of the full name goes before the
					type — only a safety net.
				</p>
				<CodeBlock
					code={`mariaeduarda-acme-marketplace-ntf-notify-organization-me-6388-fn   # 64/64, a handler over 25`}
					filename="the longest stage and project"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					A stage deployed under the old names (…-workers-&lt;handler&gt;-fn,
					-queue, -schedule) gets its functions, queues, rules and schedules
					recreated on the next deploy; the old queues stay in AWS, unread.
					Drain every queue and DLQ of the stage first, then delete the old
					ones.
				</p>
				<p className="text-muted-foreground text-sm">
					A stage is at most 12 lowercase letters and digits, no hyphen: dev,
					stg, prd or yours (joao). A project, at most 16.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What the stack holds
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							One bus per stage, created by the stack. Never the AWS default
							bus, which every stage shares.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Its name reaches each lambda as <code>EVENT_BUS_NAME</code>, with{' '}
							<code>events:PutEvents</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Also written to SSM at{' '}
							<code>/&lt;stage&gt;/&lt;project&gt;/EVENT_BUS_NAME</code> for
							apps outside the stack.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							With <code>infra.bucket</code>, one project bucket: EventBridge
							notifications on, retained on removal.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every lambda may read and write it. Its name arrives as{' '}
							<code>BUCKET_NAME</code> and is written to SSM.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every lambda gets the names the workers' config schema declares,
							never a <code>.env</code>'s. Values come from SSM at{' '}
							<code>/&lt;stage&gt;/&lt;project&gt;/&lt;KEY&gt;</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Lambda-reserved and other <code>AWS_*</code> keys are skipped:
							they would override the execution role.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Secrets stay out of the environment: each lambda reads them from
							SSM on its cold start, before the Nest module.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The nestjs-config catalogue says which key is a secret. A key
							outside it is one.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Read a secret in a provider or a factory, never at import: imports
							run before the read.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Queues and DLQs are retained when they leave the stack. SST's{' '}
							<code>'retain'</code> skips SQS, so the stack sets it per queue.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Renaming a handler leaves its old queue and DLQ behind, messages
							included: drain or delete them by hand.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An optional peer nothing installed that a bundle imports (
							<code>nodemailer</code> beside SES-only e-mail) is kept external:
							esbuild would fail on it. generate names each one and why.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One role, and the Postgres VPC
				</h2>
				<p className="text-muted-foreground">
					Every lambda runs as one role, and Scheduler invokes with it. Never a
					role per lambda or per schedule.
				</p>
				<p className="text-muted-foreground">
					With <code>infra.role</code>, infra's role from SSM. Without it, or in
					sst dev, the stack creates its own. <code>infra.vpc</code> joins its
					network.
				</p>
				<PropsTable props={infraKeys} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							SST uses a given role as-is, so the stack adds an inline policy,{' '}
							<code>&lt;stage&gt;-&lt;project&gt;-workers-policy</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Logs, the bus, the bucket, queues, DLQs, invoking the scheduled
							lambdas, VPC interfaces. Grant the rest on the role.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							No internet inside the VPC without a NAT. Publishing to the bus
							needs a NAT or an <code>events</code> VPC endpoint.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Checks before deploy
				</h2>
				<p className="text-muted-foreground">
					deploy never logs in. It takes credentials from the environment, then
					checks before SST runs:
				</p>
				<ol className="list-decimal space-y-2 pl-5 text-muted-foreground">
					<li>Who the credentials are: account, region and ARN are printed.</li>
					<li>
						The stage is a stage name. Names past AWS's caps are abbreviated,
						never refused.
					</li>
					<li>
						Every name the config schema requires exists in SSM for the stage.
						Missing ones get a put-parameter hint; absent optional ones are
						listed.
					</li>
					<li>
						Role and VPC values are well-formed, and used when the stage has
						them.
					</li>
					<li>
						Every value fits a standard SSM parameter: 4096 bytes. The advanced
						tier is paid and never used.
					</li>
					<li>
						The environment, without secrets, fits Lambda's 4 KB, with 256 bytes
						kept for SST's own keys.
					</li>
				</ol>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">sst dev (Live)</h2>
				<p className="text-muted-foreground">
					Each developer gets a stage of their own. dev refuses dev, stg and
					prd: SST swaps a stage's lambdas for stubs.
				</p>
				<CodeBlock
					code={`nestjs-events dev --stage joao
# generate → tsc --watch beside sst dev --stage joao --mode=mono`}
					filename="apps/workers"
					language="bash"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Lambdas are stubs in AWS; each handler runs on your machine, from
							the <code>dist</code> tsc keeps current.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							With <code>SST_DEV</code> set, the handler reads the root{' '}
							<code>.env</code>: <code>DATABASE_URL</code> on localhost. Never
							its <code>AWS_*</code> keys.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Nothing is read from SSM but stream ARNs. Not yet run against a
							real AWS account.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A local AWS — local
				</h2>
				<p className="text-muted-foreground">
					The stack deploy creates, created on a local emulator (Floci,
					LocalStack): the API publishes, the bus routes, the queue delivers,
					the lambda runs — on one machine.
				</p>
				<CodeBlock
					code={`AWS_ENDPOINT_URL=http://127.0.0.1:4566 AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test \\
  nestjs-events local --stage local --env-file ../../.env --env-file local.env`}
					filename="apps/workers"
					language="bash"
				/>
				<PropsTable props={localResources} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Never AWS: it refuses unless the endpoint is 127.0.0.1, localhost
							or a docker service name, the keys are test/test and no profile or
							session is set. Never dev, stg or prd as the stage.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Names from the deploy's own functions; each handler bundled as SST
							does, into &lt;dom&gt;-&lt;handler&gt;.mjs. No dot in the module:
							Lambda cuts the handler string at the first one.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The lambdas read the env files, filtered as deployed: only the
							schema's names, no <code>AWS_*</code>. Secrets go through the
							emulator's SSM. Values are never printed.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Idempotent: created, updated or unchanged per resource. What the
							plan no longer has is pruned; old queues and logs are kept as
							orphans.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The workers app installs esbuild and the SDK clients it uses, as
							devDependencies.
						</span>
					</li>
				</ul>
				<CodeBlock
					code={`TYPE       NAME                                    RUN        DETAIL
parameter  /local/acme/DATABASE_URL                unchanged  SecureString
bus        local-acme-bus                          unchanged  arn:aws:events:…:event-bus/local-acme-bus
queue      local-acme-eml-send-email-q             created    visibility 180s · DLQ after 4
function   local-acme-eml-send-email-fn            created    eml-send-email.handler · 512 MB · 30s
rule       local-acme-eml-send-email-rule          created    {"detail-type":["turystack.email.requested"]} → …-q
mapping    local-acme-eml-send-email-fn            created    …-q → fn · batch 10 · Enabled
function   local-acme-workers-send-email-fn        removed    not in the plan, with its mappings`}
					filename="what local prints (trimmed)"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Why handlers point at dist/
				</h2>
				<p className="text-muted-foreground">
					SST bundles with esbuild, which drops{' '}
					<code>emitDecoratorMetadata</code>. Nest's constructor injection needs
					it.
				</p>
				<p className="text-muted-foreground">
					So each function runs the tsc output,{' '}
					<code>{'dist/**/*.handler.js'}</code>, never the TypeScript source.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The generated file
				</h2>
				<p className="text-muted-foreground">
					Deterministic: unchanged handlers give a byte-identical file, so{' '}
					<code>--check</code> can compare it.
				</p>
				<CodeBlock
					code={`// Generated by @turystack/nestjs-events — do not edit.

import { bucketName, busName, workersResourceName, workersRoleName } from '@turystack/nestjs-events/names'

const PROJECT = 'acme'

/** The config schema's keys; deployed values come from SSM \`/<stage>/acme/<KEY>\`. */
const ENV_KEYS = ['EMAIL_FROM'] as const

/** Secrets: each function reads them from SSM on its cold start. */
const SECRET_KEYS = ['DATABASE_URL'] as const

export function workers() {
  // Stage first, in every name and SSM path.
  const stage = $app.stage
  const ssm = \`/\${stage}/\${PROJECT}\`
  const name = (handler, type) => workersResourceName(stage, PROJECT, handler, type)

  const bus = new sst.aws.Bus('Bus', {
    transform: { bus: (args) => { args.name = busName(stage, PROJECT) } },
  })
  // … EventBusName SSM parameter, the bucket, the default bus

  // In sst dev the lambdas run on the machine and read the root .env.
  const parameters = $dev ? {} : /* SSM /<stage>/acme/<KEY> */ {}

  // The one role: infra's from SSM, or this stack's own in sst dev.
  const role = $dev ? workersRole() : aws.ssm.getParameterOutput({ name: \`\${ssm}/WORKERS_ROLE_ARN\` }).value

  // ResizeAvatar — s3
  const resizeAvatarQueue = new sst.aws.Queue('ResizeAvatarQueue', {
    transform: { queue: (args) => { args.name = name('fil', 'resize-avatar', 'q') } },
    // … dlq, visibilityTimeout
  })
  // … workersPolicy: this stage's grants on the one role
  defaultBus.subscribeQueue('ResizeAvatar', resizeAvatarQueue, {
    pattern: { /* the stage's bucket, avatars/*.png */ },
    transform: { rule: (args) => { args.name = name('fil', 'resize-avatar', 'rule') } },
  })
  resizeAvatarQueue.subscribe({
    handler: 'dist/domains/files/resize-avatar.handler.handler',
    environment: environment(),
    name: name('fil', 'resize-avatar', 'fn'),
    role,
  })

  return { bucket: bucket.name, bus: bus.name }
}`}
					filename="apps/workers/sst.generated.ts (trimmed)"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>sst.config.ts</code> is written once, only when missing, and
					imports <code>workers()</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					Its app name is the stack's identity: generate fails unless it is{' '}
					<code>&lt;project&gt;-workers</code>.
				</p>
			</div>
		</div>
	)
}
