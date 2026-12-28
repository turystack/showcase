import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import {
	StorageBullets,
	StorageSection,
} from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-idempotency/stores')({
	component: Page,
})

const claimInput = [
	{
		description: 'The stored key, prefix included.',
		name: 'key',
		required: true,
		type: 'string',
	},
	{
		description: 'Fingerprint of the payload the claim is taken with.',
		name: 'fingerprint',
		required: true,
		type: 'string',
	},
	{
		description:
			'How long the claim blocks other callers before it can be retaken.',
		name: 'leaseMilliseconds',
		required: true,
		type: 'number',
	},
	{
		description: 'How long the completed record is remembered.',
		name: 'timeToLiveSeconds',
		required: true,
		type: 'number',
	},
	{
		description:
			"How long to wait for another caller's live claim; 0 does not wait.",
		name: 'waitTimeoutMilliseconds',
		required: true,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Stores
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Where keys live. One port, three adapters: DynamoDB, the default,
					Redis and memory.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The port — IdempotencyStore
				</h2>
				<p className="text-muted-foreground">
					<code>IdempotencyService</code> talks to one method: an atomic claim
					per key. Every adapter implements it, so the service answers the same
					on all of them.
				</p>
				<CodeBlock
					code={`interface IdempotencyStore {
  claim(input: IdempotencyClaimInput): Promise<IdempotencyClaim>
}

type IdempotencyClaim =
  | { status: 'done'; record: IdempotencyRecord }
  | { status: 'in_flight' }
  | {
      status: 'claimed'
      complete(record: IdempotencyRecord): Promise<void>
      release(): Promise<void>
    }`}
					filename="idempotency.types.ts"
					language="ts"
				/>
				<StorageBullets
					items={[
						<>
							<code>done</code> — the key already completed; <code>record</code>{' '}
							is what it stored
						</>,
						<>
							<code>in_flight</code> — another caller holds a live claim and did
							not finish within the wait
						</>,
						<>
							<code>claimed</code> — this caller holds the key until it calls
							exactly one of <code>complete</code> (the effect happened) or{' '}
							<code>release</code> (it did not, retry allowed)
						</>,
					]}
				/>
				<PropsTable props={claimInput} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Choosing the adapter
				</h2>
				<CodeBlock
					code={`IdempotencyModule.register({
  dynamodb: { tablePrefix: 'dev-acme-' }, // the default: dev-acme-idempotent-requests
})
IdempotencyModule.register({
  adapter: 'redis',
  redis: { url: 'redis://localhost:6379' },
})
IdempotencyModule.register({ adapter: 'memory' }) // this process only, for tests`}
					filename="app.module.ts"
					language="ts"
				/>
				<StorageBullets
					items={[
						'Every store keeps one entry per key, first the claim and then the record',
						<>
							Results are kept as JSON, so a <code>Date</code> replays as a
							string
						</>,
						<>
							<code>complete</code> overwrites: the effect already happened.{' '}
							<code>release</code> removes only the caller's own claim
						</>,
						'A caller waiting on a live claim looks again at most every 250 ms',
						<>
							A result whose JSON exceeds 350 000 bytes is not stored, and its
							replay throws <code>IdempotencyResultUnavailableError</code>
						</>,
					]}
				/>
			</div>

			<StorageSection
				definition={{
					constant: 'IDEMPOTENCY_TABLE',
					resolver: 'idempotencyTableName',
					resource: 'RequestIdempotency',
				}}
				item={`Item            pk (the key), status (in_flight | done), token,
                lease_until (N, epoch ms), expires_at, fingerprint,
                result (S, JSON) or result_omitted (BOOL)`}
				library="nestjs-idempotency"
				permissions={
					<>
						<code>GetItem</code>, <code>PutItem</code> and{' '}
						<code>DeleteItem</code>
					</>
				}
				redisPrefix="idempotency:"
				table="idempotent-requests"
			>
				<StorageBullets
					items={[
						<>
							A claim is one conditional <code>PutItem</code>: it wins when the
							key is absent, expired, or held by a lease that ran out
						</>,
						'An in-flight item never expires before its lease ends',
						<>
							DynamoDB deletes expired items up to 48 h late, so an item past{' '}
							<code>expires_at</code> counts as absent
						</>,
						<>
							A key over 1024 bytes is stored as{' '}
							<code>&lt;text before the first ':'&gt;:sha256:&lt;hex&gt;</code>
						</>,
					]}
				/>
			</StorageSection>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Not the table of nestjs-events
				</h2>
				<p className="text-muted-foreground">
					<code>@turystack/nestjs-events</code> creates{' '}
					<code>&lt;stage&gt;-&lt;project&gt;-idempotency-table</code>, for the
					messages its consumers already ran. The two are never the same one: do
					not hand its name to <code>IdempotencyModule</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Outside Nest</h2>
				<p className="text-muted-foreground">
					The module provides its store under <code>IDEMPOTENCY_STORE</code>. A
					Lambda or a script imports <code>/runner</code> instead, with no Nest
					module and no Redis client in its bundle.
				</p>
				<CodeBlock
					code={`import {
  createIdempotencyStore,
  IdempotencyService,
} from '@turystack/nestjs-idempotency/runner'

const store = await createIdempotencyStore({
  adapter: 'dynamodb', // or 'memory'
  dynamodb: { tablePrefix: 'dev-acme-' },
})

const idempotency = new IdempotencyService(store, { timeToLiveSeconds: 86_400 })`}
					filename="worker.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>createIdempotencyStore</code> does not look for the table first:
					a function that starts for every message would pay for it each time.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<p className="text-muted-foreground">
					Each error is a <code>ConflictError</code> of{' '}
					<code>@turystack/exceptions</code> with a catalogue code. It keeps the
					resolved key in full on <code>key</code>, logged, never in the body.
				</p>
				<CodeBlock
					code={`IdempotencyInFlightError            409  idempotency.in_flight
  Another caller holds a live claim and did not finish within the wait.
  The operation was not run, so a retry later is safe.

IdempotencyResultUnavailableError   409  idempotency.result_unavailable
  The key completed, but its result was too large to store: a replay has
  nothing to answer with. The operation is not run again.

IdempotencyKeyReusedError           409  idempotency.key_reused
  The key was reused with a different payload — a bug, not a retry.`}
					filename="errors"
					language="text"
				/>
			</div>
		</div>
	)
}
