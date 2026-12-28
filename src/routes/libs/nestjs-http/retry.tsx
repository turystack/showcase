import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-http/retry')({
	component: Page,
})

const retryOptions = [
	{
		default: "['GET', 'HEAD', 'PUT', 'DELETE']",
		description: 'Methods that are retried.',
		name: 'methods',
		required: false,
		type: 'HttpMethod[]',
	},
	{
		default: 'false',
		description: 'Allows POST/PATCH retry without idempotency.',
		name: 'unsafe',
		required: false,
		type: 'boolean',
	},
	{
		default: '3',
		description: 'Total attempts, first one included.',
		name: 'attempts',
		required: false,
		type: 'number',
	},
	{
		default: "'exponential'",
		description: 'Delay growth between attempts.',
		name: 'backoff',
		required: false,
		type: "'exponential' | 'fixed'",
	},
	{
		default: '100',
		description: 'Delay before the second attempt, in ms.',
		name: 'baseDelay',
		required: false,
		type: 'number',
	},
	{
		default: '5000',
		description: 'Ceiling for a single delay, in ms.',
		name: 'maxDelay',
		required: false,
		type: 'number',
	},
	{
		default: 'true',
		description: 'Randomises the delay to avoid a retry storm.',
		name: 'jitter',
		required: false,
		type: 'boolean',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Retry and idempotency
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Retry is safe by default: only idempotent methods, unless a key makes
					a mutation safe.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">HttpRetryOptions</h2>
				<PropsTable props={retryOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What is retried</h2>
				<CodeBlock
					code={`5xx, 408, 429          → retried
timeout, network error → retried
429/503 + Retry-After  → waits that long; over maxDelay, thrown at once
other 4xx              → thrown at once
schema mismatch        → thrown at once
http.invalid_request   → thrown at once
http.url_not_allowed   → thrown at once
stream body            → never: retried only until the headers`}
					filename="transient"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Idempotency keys</h2>
				<p className="text-muted-foreground">
					With auto, each call gets one key, sent unchanged on every attempt. A
					call key overrides it; retry: false turns retry off.
				</p>
				<CodeBlock
					code={`HttpModule.forFeature('stripe', {
  baseUrl: 'https://api.stripe.com/v1',
  idempotency: { header: 'Idempotency-Key', auto: true },
  retry: { methods: ['GET', 'POST'] },
})

await stripe.post('/payment_intents', { body })                      // auto key
await stripe.post('/payment_intents', { body, idempotencyKey: payment.payment_id })
await stripe.post('/refunds', { body, retry: false })`}
					filename="stripe"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Unsafe config fails the boot
				</h2>
				<p className="text-muted-foreground">
					POST or PATCH in methods without idempotency stops the app at boot,
					unless unsafe: true accepts the risk in plain sight.
				</p>
				<CodeBlock
					code={`[HttpModule] client 'carrier' retries POST without idempotency —
set idempotency ({ header, auto }) or retry.unsafe: true in its forFeature options

HttpModule.forFeature('carrier_api', {
  baseUrl: '…',
  retry: { methods: ['GET', 'POST'], unsafe: true }, // provider takes no key
})`}
					filename="boot"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					A POST on a client with idempotency but no auto is retried only when
					the call passes idempotencyKey.
				</p>
			</div>
		</div>
	)
}
