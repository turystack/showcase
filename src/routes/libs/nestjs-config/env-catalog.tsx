import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-config/env-catalog')({
	component: Page,
})

// Mirrors ENV in nestjs-config/src/env/env.catalog.ts, in its order.
const catalog = [
	{
		description: 'Signs and verifies the access tokens the API issues.',
		name: 'ACCESS_SECRET',
		owner: '@turystack/nestjs-access',
		secret: true,
		where: 'api',
	},
	{
		description:
			'Anthropic API key of the content translator (TRANSLATION_PROVIDER=anthropic).',
		name: 'ANTHROPIC_API_KEY',
		owner: '@turystack/nestjs-database',
		secret: true,
		where: 'workers',
	},
	{
		description: 'Public base URL of the deployed API.',
		name: 'API_URL',
		owner: 'infra',
		secret: false,
		where: 'deploy',
	},
	{
		description:
			'Bundle id of each iOS app pushes are sent to (the apns-topic), by audience and comma-separated (member=com.acme.member,management=com.acme.management); APNs is used when this, APNS_KEY_ID, APNS_TEAM_ID and APNS_PRIVATE_KEY are all set.',
		name: 'APNS_BUNDLE_IDS',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'APNs environment pushes go to: production (default when unset) or sandbox, for development builds.',
		name: 'APNS_ENVIRONMENT',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'Id of the APNs authentication key (.p8): 10 uppercase letters and digits.',
		name: 'APNS_KEY_ID',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'PEM of the APNs authentication key (.p8) the push JWT is signed with; \\n escapes are accepted.',
		name: 'APNS_PRIVATE_KEY',
		owner: '@turystack/nestjs-notifications',
		secret: true,
		where: 'api · workers',
	},
	{
		description:
			'Apple developer team id the APNs key belongs to: 10 uppercase letters and digits.',
		name: 'APNS_TEAM_ID',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Sign in with Apple client id; unset refuses every token.',
		name: 'APPLE_CLIENT_ID',
		owner: '@turystack/nestjs-social-auth',
		secret: false,
		where: 'api',
	},
	{
		description:
			'The auth app: where sign-in starts, invitations open and the e-mail logo is served from.',
		name: 'AUTH_APP_URL',
		owner: '@turystack/nestjs-oauth',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			"Access key the AWS SDK signs with off AWS — the local emulator's (`test`) on a developer machine; on a stage the task or function role signs and the key is never set.",
		name: 'AWS_ACCESS_KEY_ID',
		owner: 'aws',
		secret: true,
		where: 'local',
	},
	{
		description: 'AWS account id a stage deploys to.',
		name: 'AWS_ACCOUNT',
		owner: 'pipeline',
		secret: false,
		where: 'deploy',
	},
	{
		description:
			"Local AWS emulator endpoint (docker compose's Floci) the API publishes to and `nestjs-events local` provisions on; set only on a developer machine, never on a stage (a function's environment drops every AWS_* key).",
		name: 'AWS_ENDPOINT_URL',
		owner: 'aws',
		secret: false,
		where: 'local',
	},
	{
		description: 'AWS region; set by ECS/Lambda, declared only off AWS.',
		name: 'AWS_REGION',
		owner: 'aws',
		secret: false,
		where: 'runtime',
	},
	{
		description:
			"Secret of AWS_ACCESS_KEY_ID the AWS SDK signs with off AWS — the local emulator's (`test`) on a developer machine; on a stage the task or function role signs and the secret is never set.",
		name: 'AWS_SECRET_ACCESS_KEY',
		owner: 'aws',
		secret: true,
		where: 'local',
	},
	{
		description: 'Amplify app the blueprint is deployed to.',
		name: 'BLUEPRINT_AMPLIFY_APP_ID',
		owner: 'infra',
		secret: false,
		where: 'deploy',
	},
	{
		description: 'The shared password of the blueprint.',
		name: 'BLUEPRINT_PASSWORD',
		owner: 'project',
		secret: true,
		where: 'blueprint',
	},
	{
		description: 'Signs the blueprint session cookie.',
		name: 'BLUEPRINT_SESSION_SECRET',
		owner: 'project',
		secret: true,
		where: 'blueprint',
	},
	{
		description: 'Public URL of the deployed blueprint.',
		name: 'BLUEPRINT_URL',
		owner: 'infra',
		secret: false,
		where: 'deploy',
	},
	{
		description: 'The S3 bucket objects are stored in.',
		name: 'BUCKET_NAME',
		owner: '@turystack/nestjs-storage',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Public base URL objects are served from, when behind a CDN.',
		name: 'CDN_BASE_URL',
		owner: '@turystack/nestjs-storage',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'Postgres itself, past the pooler, for the migration: on a stage whose database runs on the host DATABASE_URL names PgBouncer (transaction pooling) and this names Postgres; unset — locally, or on RDS — the migration uses DATABASE_URL.',
		name: 'DATABASE_DIRECT_URL',
		owner: '@turystack/infra',
		secret: true,
		where: 'deploy · local',
	},
	{
		description: 'Host port the local Postgres container listens on.',
		name: 'DATABASE_PORT',
		owner: 'project',
		secret: false,
		where: 'local',
	},
	{
		description: 'Postgres connection string.',
		name: 'DATABASE_URL',
		owner: '@turystack/nestjs-database',
		secret: true,
		where: 'api · workers · deploy',
	},
	{
		description: 'Discord webhook of #alerts, in SSM by stage.',
		name: 'DISCORD_WEBHOOK_ALERTS',
		owner: 'infra',
		secret: true,
		where: 'deploy',
	},
	{
		description: 'Discord webhook of #budget, in SSM by project.',
		name: 'DISCORD_WEBHOOK_BUDGET',
		owner: 'infra',
		secret: true,
		where: 'deploy',
	},
	{
		description: 'Discord webhook of #deploys, a GitHub secret.',
		name: 'DISCORD_WEBHOOK_DEPLOYS',
		owner: 'pipeline',
		secret: true,
		where: 'deploy',
	},
	{
		description: 'Discord webhook of #pipeline, a GitHub secret.',
		name: 'DISCORD_WEBHOOK_PIPELINE',
		owner: 'pipeline',
		secret: true,
		where: 'deploy',
	},
	{
		description: 'Discord webhook of #production, a GitHub secret.',
		name: 'DISCORD_WEBHOOK_PRODUCTION',
		owner: 'pipeline',
		secret: true,
		where: 'deploy',
	},
	{
		description: 'DynamoDB endpoint override for a local emulator.',
		name: 'DYNAMODB_ENDPOINT',
		owner: '@turystack/nestjs-database',
		secret: false,
		where: 'local',
	},
	{
		description: 'Prefix of every DynamoDB table name.',
		name: 'DYNAMODB_TABLE_PREFIX',
		owner: '@turystack/nestjs-database',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Postgres the end-to-end tests migrate, seed and run against.',
		name: 'E2E_DATABASE_URL',
		owner: 'project',
		secret: true,
		where: 'local',
	},
	{
		description: 'Comma-separated static IPs outbound traffic leaves from.',
		name: 'EGRESS_IPS',
		owner: 'infra',
		secret: false,
		where: 'deploy',
	},
	{
		description: 'Elasticsearch API key the logger or search uses.',
		name: 'ELASTICSEARCH_API_KEY',
		owner: '@turystack/nestjs-logger',
		secret: true,
		where: 'api · workers',
	},
	{
		description: 'Elasticsearch node the logger or search uses.',
		name: 'ELASTICSEARCH_NODE',
		owner: '@turystack/nestjs-logger',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'The sender of the email the API sends: an address of the stage SES identity.',
		name: 'EMAIL_FROM',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'The EventBridge bus events are published to; unset on a developer machine, where events are delivered in-process.',
		name: 'EVENT_BUS_NAME',
		owner: '@turystack/nestjs-events',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Facebook app id; unset refuses every token.',
		name: 'FACEBOOK_APP_ID',
		owner: '@turystack/nestjs-social-auth',
		secret: false,
		where: 'api',
	},
	{
		description: 'Facebook app secret; ties each token to this app.',
		name: 'FACEBOOK_APP_SECRET',
		owner: '@turystack/nestjs-social-auth',
		secret: true,
		where: 'api',
	},
	{
		description:
			'JSON key of the Firebase service account FCM HTTP v1 pushes are sent with; unset sends no Android push.',
		name: 'FCM_SERVICE_ACCOUNT',
		owner: '@turystack/nestjs-notifications',
		secret: true,
		where: 'api · workers',
	},
	{
		description: 'Timeout of one file transfer, in milliseconds.',
		name: 'FILE_TRANSFER_TIMEOUT_MILLISECONDS',
		owner: '@turystack/nestjs-file-transfer',
		secret: false,
		where: 'workers',
	},
	{
		description:
			'Gemini API key of the content translator (TRANSLATION_PROVIDER=gemini).',
		name: 'GEMINI_API_KEY',
		owner: '@turystack/nestjs-database',
		secret: true,
		where: 'workers',
	},
	{
		description: 'Google sign-in client id; unset refuses every token.',
		name: 'GOOGLE_CLIENT_ID',
		owner: '@turystack/nestjs-social-auth',
		secret: false,
		where: 'api',
	},
	{
		description:
			'API key of the Kapso project WhatsApp messages leave through; needed only with WHATSAPP_DELIVERY=kapso.',
		name: 'KAPSO_API_KEY',
		owner: '@turystack/nestjs-notifications',
		secret: true,
		where: 'api · workers',
	},
	{
		description:
			'The lowest level written; `debug` lines are dropped at `info`.',
		name: 'LOG_LEVEL',
		owner: '@turystack/nestjs-logger',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'CloudWatch namespace metrics are published under.',
		name: 'METRICS_NAMESPACE',
		owner: '@turystack/nestjs-observability',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Microsoft sign-in client id; unset refuses every token.',
		name: 'MICROSOFT_CLIENT_ID',
		owner: '@turystack/nestjs-social-auth',
		secret: false,
		where: 'api',
	},
	{
		description: 'Microsoft sign-in tenant; unset allows any tenant.',
		name: 'MICROSOFT_TENANT_ID',
		owner: '@turystack/nestjs-social-auth',
		secret: false,
		where: 'api',
	},
	{
		description: 'Runtime mode of the process.',
		name: 'NODE_ENV',
		owner: 'project',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'OpenAI API key of the content translator (TRANSLATION_PROVIDER=openai).',
		name: 'OPENAI_API_KEY',
		owner: '@turystack/nestjs-database',
		secret: true,
		where: 'workers',
	},
	{
		description: 'OpenSearch domain endpoint the search indexes live on.',
		name: 'OPENSEARCH_NODE',
		owner: '@turystack/nestjs-search',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Port the HTTP server listens on.',
		name: 'PORT',
		owner: '@turystack/nestjs-server',
		secret: false,
		where: 'api',
	},
	{
		description:
			'Where pushes go: local (default when unset) keeps them in the local outbox and never calls APNs or FCM, live sends them.',
		name: 'PUSH_DELIVERY',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'AppSync Events HTTP endpoint realtime events are published to with IAM, http:// or https:// ending in /event (the AWS host, or the local emulator); unset keeps them in the local outbox.',
		name: 'REALTIME_EVENTS_ENDPOINT',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'AppSync Events channel namespaces, comma-separated (user,chat): a person’s channel lives in user, the rooms in the others.',
		name: 'REALTIME_EVENTS_NAMESPACES',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'Region realtime publishes are signed for; unset, it is read from the AWS host of REALTIME_EVENTS_ENDPOINT, so any other host (the local emulator) needs it.',
		name: 'REALTIME_EVENTS_REGION',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'AppSync Events WebSocket endpoint the apps subscribe to, handed to them by the API.',
		name: 'REALTIME_EVENTS_WEBSOCKET_ENDPOINT',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'Redis connection string.',
		name: 'REDIS_URL',
		owner: '@turystack/nestjs-cache',
		secret: true,
		where: 'api · workers',
	},
	{
		description: 'SES configuration set emails are sent with.',
		name: 'SES_CONFIGURATION_SET',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			'Milliseconds a shutdown waits for the requests in flight; below the ECS stop timeout.',
		name: 'SHUTDOWN_TIMEOUT_MILLISECONDS',
		owner: '@turystack/nestjs-server',
		secret: false,
		where: 'api',
	},
	{
		description:
			'The SMTP server emails are sent through, user and password in it; unset, SES sends them.',
		name: 'SMTP_URL',
		owner: '@turystack/nestjs-notifications',
		secret: true,
		where: 'workers',
	},
	{
		description:
			'The stage: dev, stg or prd set by the pipeline; a developer’s own (joao) on their machine.',
		name: 'STAGE',
		owner: 'infra',
		secret: false,
		where: 'api · workers · deploy',
	},
	{
		description: 'Opens the test audience to the E2E suite; unset closes it.',
		name: 'TEST_API_KEY',
		owner: '@turystack/nestjs-testing',
		secret: true,
		where: 'api',
	},
	{
		description:
			'Postgres server the tests make a disposable database on, copied per test file.',
		name: 'TEST_DATABASE_URL',
		owner: '@turystack/nestjs-testing',
		secret: true,
		where: 'local',
	},
	{
		description: 'The domain every test tenant address is created under.',
		name: 'TEST_EMAIL_DOMAIN',
		owner: '@turystack/nestjs-testing',
		secret: false,
		where: 'api',
	},
	{
		description:
			'The bucket the stage test inbox receives into; unset keeps the mailbox in memory.',
		name: 'TEST_INBOX_BUCKET',
		owner: '@turystack/nestjs-testing',
		secret: false,
		where: 'api',
	},
	{
		description:
			'Model id the content translator calls; required unless TRANSLATION_PROVIDER=none or local.',
		name: 'TRANSLATION_MODEL',
		owner: '@turystack/nestjs-database',
		secret: false,
		where: 'workers',
	},
	{
		description:
			'LLM of the content translator: anthropic (default when unset), openai, gemini, local (no LLM: "[<locale>] <text>", for local and E2E stages), or none to turn it off.',
		name: 'TRANSLATION_PROVIDER',
		owner: '@turystack/nestjs-database',
		secret: false,
		where: 'workers',
	},
	{
		description: 'Base URL the browser calls the API at.',
		name: 'VITE_API_BASE_URL',
		owner: 'project',
		secret: false,
		where: 'site',
	},
	{
		description:
			'System user token the WhatsApp Cloud API is called with; needed only with WHATSAPP_DELIVERY=meta.',
		name: 'WHATSAPP_ACCESS_TOKEN',
		owner: '@turystack/nestjs-notifications',
		secret: true,
		where: 'api · workers',
	},
	{
		description:
			'Where WhatsApp messages go: local (default when unset) keeps them in the local inbox and never calls Meta, meta sends them through the Cloud API, kapso through Kapso.',
		name: 'WHATSAPP_DELIVERY',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description:
			"Meta's language codes the one-time password template was approved in, comma-separated, the fallback first (pt_BR,en_US,es); required with WHATSAPP_DELIVERY=meta and kapso.",
		name: 'WHATSAPP_OTP_TEMPLATE_LANGUAGES',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'workers',
	},
	{
		description:
			"Name in WhatsApp Manager of the one-time password template (Meta's authentication category); required with WHATSAPP_DELIVERY=meta and kapso.",
		name: 'WHATSAPP_OTP_TEMPLATE_NAME',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'workers',
	},
	{
		description:
			'Id of the WhatsApp business number messages leave from; the webhook records only its statuses.',
		name: 'WHATSAPP_PHONE_NUMBER_ID',
		owner: '@turystack/nestjs-notifications',
		secret: false,
		where: 'api · workers',
	},
	{
		description: 'IAM role the workers Lambdas run as.',
		name: 'WORKERS_ROLE_ARN',
		owner: '@turystack/nestjs-events',
		secret: false,
		where: 'deploy',
	},
	{
		description: 'Comma-separated security groups of the workers Lambdas.',
		name: 'WORKERS_VPC_SECURITY_GROUPS',
		owner: '@turystack/nestjs-events',
		secret: false,
		where: 'deploy',
	},
	{
		description: 'Comma-separated subnets the workers Lambdas run in.',
		name: 'WORKERS_VPC_SUBNETS',
		owner: '@turystack/nestjs-events',
		secret: false,
		where: 'deploy',
	},
]

const aliases = [
	[
		'API_BASE_URL',
		'VITE_API_BASE_URL',
	],
	[
		'AUTH_SECRET',
		'BLUEPRINT_SESSION_SECRET',
	],
	[
		'AZURE_TENANT_ID',
		'MICROSOFT_TENANT_ID',
	],
	[
		'DATA_TRANSFER_E2E_DATABASE_URL',
		'E2E_DATABASE_URL',
	],
	[
		'EVENTBUS_NAME',
		'EVENT_BUS_NAME',
	],
	[
		'JWT_SECRET',
		'ACCESS_SECRET',
	],
	[
		'POSTGRES_URL',
		'DATABASE_URL',
	],
	[
		'REDIS_HOST',
		'REDIS_URL',
	],
	[
		'S3_BUCKET',
		'BUCKET_NAME',
	],
	[
		'STORAGE_BUCKET',
		'BUCKET_NAME',
	],
	[
		'VITE_API_URL',
		'VITE_API_BASE_URL',
	],
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Env catalog
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One spelling per environment variable. Libs, CLI templates, infra and
					the pipeline all spell names from here.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Import</h2>
				<CodeBlock
					code={`import {
  ENV,            // one entry per name
  ENV_ALIASES,    // old spellings → the catalog name
  envSchema,      // catalogued keys for a config schema
  originEnvName,  // 'back-office' → BACK_OFFICE_ORIGIN
  ORIGIN_SCHEMA,  // the validator of every <AUDIENCE>_ORIGIN
  streamEnvName,  // 'order_item' → STREAM_ORDER_ITEM
  isCatalogued,   // a key of ENV, an origin or a stream
} from '@turystack/nestjs-config/env'`}
					filename="env.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The root entry <code>@turystack/nestjs-config</code> re-exports all of
					it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">EnvEntry</h2>
				<CodeBlock
					code={`type EnvWhere = 'api' | 'workers' | 'site' | 'blueprint' | 'deploy' | 'local' | 'runtime'

type EnvEntry = {
  owner: string           // the package that reads it, or project · infra · pipeline · aws
  secret: boolean         // stored as an SSM SecureString when true
  where: readonly EnvWhere[]
  description: string     // one line
  schema: ZodType         // the validator a config schema uses for it
}`}
					filename="env.catalog.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ENV</h2>
				<p className="text-muted-foreground">
					{catalog.length} names. A name outside this table fails the{' '}
					<code>env-names</code> gate.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full text-sm">
						<thead className="border-border border-b bg-muted/40">
							<tr>
								<th className="p-3 text-left font-medium">Name</th>
								<th className="p-3 text-left font-medium">Owner</th>
								<th className="p-3 text-left font-medium">Secret</th>
								<th className="p-3 text-left font-medium">Where</th>
								<th className="p-3 text-left font-medium">Description</th>
							</tr>
						</thead>
						<tbody>
							{catalog.map((entry) => (
								<tr
									className="border-border border-b last:border-0"
									key={entry.name}
								>
									<td className="p-3 align-top font-medium">
										<code className="text-xs">{entry.name}</code>
									</td>
									<td className="p-3 align-top">
										<code className="text-muted-foreground text-xs">
											{entry.owner}
										</code>
									</td>
									<td className="p-3 align-top text-muted-foreground">
										{entry.secret ? 'yes' : '—'}
									</td>
									<td className="p-3 align-top text-muted-foreground">
										{entry.where}
									</td>
									<td className="p-3 align-top text-muted-foreground">
										{entry.description}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="text-muted-foreground text-sm">
					<code>where</code>: an app, the deploy step, a developer machine
					(local) or the runtime itself.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">envSchema(...)</h2>
				<p className="text-muted-foreground">
					A config schema takes catalogued keys through <code>envSchema</code>:
					spelling and validator both come from <code>ENV</code>.
				</p>
				<CodeBlock
					code={`import { defineConfigSchema } from '@turystack/nestjs-config'
import { envSchema, ORIGIN_SCHEMA } from '@turystack/nestjs-config/env'
import { z } from 'zod'

export const configSchema = defineConfigSchema({
  ...envSchema('PORT', 'DATABASE_URL', 'REDIS_URL'),
  BACK_OFFICE_ORIGIN: ORIGIN_SCHEMA, // an <AUDIENCE>_ORIGIN
  SENTRY_DSN: z.string().nullable().default(null), // a key the project owns
})`}
					filename="config.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					An optional entry reads <code>KEY=</code> as unset, so a copied{' '}
					<code>.env.example</code> line never fails.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Pattern-named families
				</h2>
				<p className="text-muted-foreground">
					Two families are patterns, not entries. Each has a function that
					spells the name.
				</p>
				<CodeBlock
					code={`originEnvName('back-office')  // BACK_OFFICE_ORIGIN — validated by ORIGIN_SCHEMA
originEnvName('site')         // SITE_ORIGIN

streamEnvName('order')        // STREAM_ORDER — a DynamoDB stream ARN in SSM
streamEnvName('orderItem')    // STREAM_ORDER_ITEM

isCatalogued('STREAM_ORDER')  // true
isCatalogued('CORS_ORIGIN')   // true, yet the gate flags it: no apps/cors`}
					filename="families.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ENV_ALIASES</h2>
				<p className="text-muted-foreground">
					Old or wrong spellings, mapped to the catalog name so the gate can
					name the fix.
				</p>
				<CodeBlock
					code={aliases
						.map(([alias, name]) => `${alias.padEnd(32)}→ ${name}`)
						.join('\n')}
					filename="env.aliases.ts"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					gate:env-names (ARC-TOP-8)
				</h2>
				<p className="text-muted-foreground">
					Judges a project against the catalog it has installed. Without one it
					reports skipped, never pass.
				</p>
				<CodeBlock
					code={`npx --package @turystack/proof-mode-gates@^3.0.0 turystack-proof structure --only env-names`}
					language="bash"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An alias anywhere it scans: <code>STORAGE_BUCKET</code> → use{' '}
							<code>BUCKET_NAME</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A <code>.env.example</code> key neither catalogued nor declared by
							the app.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A catalogued key in <code>config.schema.ts</code> written by hand,
							not via <code>envSchema</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An uncatalogued name in infra or the pipeline: they own no keys.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An <code>{'<X>_ORIGIN'}</code> that names no folder in{' '}
							<code>apps/</code>, like <code>CONSOL_ORIGIN</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A <code>{'STREAM_<X>'}</code> that matches no DynamoDB table of
							the project.
						</span>
					</li>
				</ul>
				<p className="text-muted-foreground text-sm">
					A project may own extra keys, declared where its app reads env, never
					under an alias.
				</p>
			</div>
		</div>
	)
}
