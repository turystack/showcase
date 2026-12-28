import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/nestjs-idempotency/event-deduplication',
)({
	component: Page,
})

function Bullet({ children }: { children: ReactNode }) {
	return (
		<li className="flex items-start gap-2">
			<span className="mt-1 text-lib">→</span>
			<span>{children}</span>
		</li>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Event deduplication
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Every consumer of @turystack/nestjs-events runs each delivery once per
					key. The platform does it in <code>Serverless.create</code>, before{' '}
					<code>execute</code> sees the record — no code in the handler.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Outbox and deduplication
				</h2>
				<p className="text-muted-foreground">
					They solve two halves of one problem. The transactional outbox
					guarantees the event leaves: delivery is at least once. Deduplication
					guarantees its effect happens once.
				</p>
				<CodeBlock
					code={`use-case commit ──► outbox_event row (same transaction)
                         │
                         ▼  sent after commit; the relay resends what was left unsent
                   the bus ──► queue ──► consumer
                                            │
                                            ▼  Serverless.create claims
                                               <function>:<event>:<identifier>
                                            done?     → skipped, counts as a success
                                            claimed   → execute(), remembered 7 days`}
					filename="at least once in, once out"
					language="text"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<Bullet>
						The outbox writes the event in the transaction of the write it
						announces, so it exists exactly when the write does
					</Bullet>
					<Bullet>
						The rare duplicate — a send the bus took but the mark missed, a send
						slower than the relay's wait — reaches the consumer twice, with the
						same name and <code>identifier</code>
					</Bullet>
					<Bullet>
						The consumer's key is built from that name and{' '}
						<code>identifier</code>, so the resend finds the key done and is
						skipped
					</Bullet>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The key</h2>
				<p className="text-muted-foreground">
					Always the handler's own name first — its function's on Lambda (
					<code>AWS_LAMBDA_FUNCTION_NAME</code>), its class name elsewhere — so
					two handlers of one event each run it once.
				</p>
				<CodeBlock
					code={`eventbridge, eventbridge-sqs   <function>:<event name>:<identifier>
  no identifier                <function>:<event name>:delivery:<bus event id>
schedule                       <function>:schedule:<execution id>
dynamodb-stream                <function>:dynamodb-stream:<table>:<sequence number>
s3                             <function>:s3:<event id>`}
					filename="per source"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					The bus event id is stable across the queue's redeliveries, not across
					an outbox resend: the <code>identifier</code> the use-case derives
					from the fact is what makes a resend once. A record with no key at all
					runs as is, with a warning.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The store</h2>
				<p className="text-muted-foreground">
					The keys live in a table <code>nestjs-events</code> creates, reached
					through the <code>dynamodb</code> adapter of this library. It is never
					the table of <code>IdempotencyModule</code>, which keeps requests.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					<Bullet>
						Table <code>&lt;stage&gt;-&lt;project&gt;-idempotency-table</code>,
						reaching each function as <code>IDEMPOTENCY_TABLE_NAME</code>:
						partition key <code>pk</code>, TTL on <code>expires_at</code>
					</Bullet>
					<Bullet>
						The lease is the invocation's remaining time plus 5 s, so a crashed
						attempt's key frees just after its deadline
					</Bullet>
					<Bullet>
						A failure releases the key, so the retry runs. A success is
						remembered 7 days
					</Bullet>
					<Bullet>
						A duplicate is logged and counts as a success. A duplicate still in
						flight elsewhere fails its record and is retried after it
					</Bullet>
					<Bullet>
						A test runner (<code>VITEST</code>, <code>NODE_ENV=test</code>)
						deduplicates in memory. Anywhere else, a function without{' '}
						<code>IDEMPOTENCY_TABLE_NAME</code> does not boot
					</Bullet>
				</ul>
				<p className="text-muted-foreground text-sm">
					The workers app installs <code>@turystack/nestjs-idempotency</code>{' '}
					and <code>@aws-sdk/client-dynamodb</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Opting out</h2>
				<p className="text-muted-foreground">
					Off only with its reason, which the handler's metadata keeps. An empty
					reason throws.
				</p>
				<CodeBlock
					code={`@Handler('eventbridge-sqs', {
  deduplication: { disabled: 'writes absolute state keyed by the row' },
  event: OrderUpdated,
})`}
					filename="order-updated.handler.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Where "once" stops
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<Bullet>
						An event with no <code>identifier</code>: a resend carries a new bus
						event id, so it runs again
					</Bullet>
					<Bullet>
						A consumer that crashes after its effect and before recording it
						runs it again once the claim frees
					</Bullet>
					<Bullet>
						The outbox refuses a repeated publish of a fact only while its row
						is kept (3 days); the consumer remembers it 7 days
					</Bullet>
					<Bullet>
						Outside a transaction, and on a DynamoDB database, there is no
						outbox: a crash between the write and the send still loses the event
					</Bullet>
				</ul>
			</div>
		</div>
	)
}
