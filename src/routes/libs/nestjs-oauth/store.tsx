import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-oauth/store')({
	component: Page,
})

/** Read from `nestjs-oauth/src/OAUTH.md`, "PostgreSQL". */
const postgresqlColumns = [
	{
		description: '<kind>:<sha256> of the id, code or token hash',
		name: 'oauth_store_record_id',
		type: 'text primary key',
	},
	{
		description: 'transaction, authorization_code, revoked_refresh_token',
		name: 'kind',
		type: 'text not null',
	},
	{
		description: 'The record, as the store hands it back',
		name: 'payload',
		type: 'jsonb not null',
	},
	{
		description: 'Indexed: oauth_store_record_expires_at_index',
		name: 'expires_at',
		type: 'timestamptz not null',
	},
	{
		description: 'Default now()',
		name: 'created_at',
		type: 'timestamptz not null',
	},
	{
		description: 'Default false. The schema builder adds it, never declare it',
		name: 'is_test',
		type: 'boolean not null',
	},
]

/** Read from `nestjs-oauth/src/OAUTH.md`, "PostgreSQL". */
const postgresqlGuarantees = [
	'Every read filters expires_at > now: no expired row comes back',
	'takeCode is one DELETE … RETURNING: of two tasks, exactly one wins',
	'Each write sweeps 100 expired rows, SKIP LOCKED: it never waits',
	'deleteExpired() deletes them all, for a scheduled job',
]

/** Read from `nestjs-oauth/src/OAUTH.md`, "Redis". */
const redisGuarantees = [
	'Each record expires in Redis at its own expires_at (PXAT); a read checks it again',
	'A code is taken with GETDEL: of two tasks redeeming it, exactly one gets it',
	'Keys are oauth:<transaction|code|revoked>:<sha256>: no value to replay',
	'A Redis failure fails the request: it uses the raw client, not CacheService',
]

function Guarantees({ entries }: { entries: string[] }) {
	return (
		<ul className="space-y-2 text-muted-foreground">
			{entries.map((entry) => (
				<li
					className="flex items-start gap-2"
					key={entry}
				>
					<span className="mt-1 text-lib">→</span>
					<span>{entry}</span>
				</li>
			))}
		</ul>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					The store
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Where transactions, codes and signed-out refresh tokens live. The
					default is this process's memory: one process only.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					More than one task
				</h2>
				<p className="text-muted-foreground">
					On two processes a code from one cannot be redeemed on the other: a
					login fails for about half the users. Pass a shared store.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					PostgresqlOAuthCodeStore
				</h2>
				<p className="text-muted-foreground">
					Rows of oauth_store_record, a table your schema declares. Your
					migrations create it; the lib ships none.
				</p>
				<CodeBlock
					code={`import {
  oauthStoreTables,
  PostgresqlOAuthCodeStore,
} from '@turystack/nestjs-oauth/postgresql'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...oauthStoreTables(schema),
}))

OAuthModule.register((config) => ({
  clients,
  signInUrl: config.get('AUTH_APP_URL'),
  store: PostgresqlOAuthCodeStore,
})),`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={postgresqlColumns} />
				<Guarantees entries={postgresqlGuarantees} />
				<p className="text-muted-foreground text-sm">
					Its own entry point: importing it asks DatabaseModule for the table,
					so a project without it imports only the root.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					RedisOAuthCodeStore
				</h2>
				<p className="text-muted-foreground">
					Keys in the Redis CacheModule already connects to. Install
					@turystack/nestjs-cache and ioredis; the root entry loads neither.
				</p>
				<CodeBlock
					code={`import { RedisOAuthCodeStore } from '@turystack/nestjs-oauth/redis'

CacheModule.register((config) => ({
  adapter: 'redis',
  redis: { url: config.get('REDIS_URL') },
})),
OAuthModule.register((config) => ({
  clients,
  signInUrl: config.get('AUTH_APP_URL'),
  store: RedisOAuthCodeStore,
})),`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Its own entry point, like /postgresql. Register both modules in the
					same root.
				</p>
				<Guarantees entries={redisGuarantees} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Another store</h2>
				<p className="text-muted-foreground">
					Another shared storage implements OAuthCodeStore and is passed the
					same way. Records arrive snake_case.
				</p>
				<p className="text-muted-foreground text-sm">
					A revocation only has to outlive its expires_at: a TTL key is enough.
				</p>
			</div>
		</div>
	)
}
