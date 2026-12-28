import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-events/handler-decorator')({
	component: Page,
})

const eventOptionsProps = [
	{
		description: 'From defineEvent. Validates records, names the rule.',
		name: 'event',
		required: true,
		type: 'EventContract',
	},
]

const handlerOptionsProps = [
	{
		description: 'Validates each record before execute.',
		name: 'schema',
		required: false,
		type: 'ZodSchema',
	},
]

const transforms = [
	{
		description: 'Bus rule straight to the lambda.',
		name: 'eventbridge',
		required: false,
		type: 'event detail',
	},
	{
		description: 'Bus rule → own queue + DLQ → lambda.',
		name: 'eventbridge-sqs',
		required: false,
		type: 'event detail',
	},
	{
		description: 'Bucket file → default bus → own queue → lambda.',
		name: 's3',
		required: false,
		type: 'S3Object',
	},
	{
		description: 'EventBridge Scheduler → lambda.',
		name: 'schedule',
		required: false,
		type: 'event detail',
	},
	{
		description: 'Table stream → event source mapping → lambda.',
		name: 'dynamodb-stream',
		required: false,
		type: 'TableChange',
	},
]

const infraSettings = [
	{
		default: "'512 MB'",
		description: '128 MB to 10240 MB.',
		name: 'function.memory',
		required: false,
		type: 'InfraSize',
	},
	{
		default: "'30 seconds'",
		description: 'Up to 15 minutes.',
		name: 'function.timeout',
		required: false,
		type: 'InfraDuration',
	},
	{
		default: "'arm64'",
		description: 'Lambda CPU architecture.',
		name: 'function.architecture',
		required: false,
		type: "'arm64' | 'x86_64'",
	},
	{
		default: 'unset',
		description: 'reserved must be ≥ queue.maxConcurrency.',
		name: 'function.concurrency',
		required: false,
		type: '{ reserved?, provisioned? }',
	},
	{
		default: '10',
		description: 'Queued sources. Above 10 needs batchWindow ≥ 1 s.',
		name: 'queue.batchSize',
		required: false,
		type: 'number',
	},
	{
		default: 'unset',
		description: 'Up to 5 minutes.',
		name: 'queue.batchWindow',
		required: false,
		type: 'InfraDuration',
	},
	{
		default: '3',
		description: 'Deliveries before the DLQ.',
		name: 'queue.maxReceive',
		required: false,
		type: 'number',
	},
	{
		default: 'unset',
		description: '2 to 1000. Caps the SQS to lambda fan-out.',
		name: 'queue.maxConcurrency',
		required: false,
		type: 'number',
	},
	{
		default: '6× timeout',
		description: 'Never below the function timeout.',
		name: 'queue.visibilityTimeout',
		required: false,
		type: 'InfraLongDuration',
	},
	{
		default: '—',
		description: 'schedule only. rate(...) or cron(...).',
		name: 'trigger.schedule',
		required: true,
		type: 'string',
	},
	{
		default: 'UTC',
		description: 'schedule only. IANA timezone of the cron.',
		name: 'trigger.timezone',
		required: false,
		type: 'string',
	},
	{
		default: '{}',
		description: 'schedule only. Plain JSON, the record body.',
		name: 'trigger.payload',
		required: false,
		type: 'unknown',
	},
	{
		default: 'unset',
		description: 'Bus sources only. Filters on the event Source.',
		name: 'trigger.sources',
		required: false,
		type: '[string, ...string[]]',
	},
	{
		default: '—',
		description: "s3 only. Key prefix in the bucket, e.g. 'avatars/'.",
		name: 'trigger.path',
		required: true,
		type: 'string',
	},
	{
		default: 'unset',
		description: "s3 only. Key suffix, e.g. '.png'.",
		name: 'trigger.suffix',
		required: false,
		type: 'string',
	},
	{
		default: "['Object Created']",
		description: "s3 only. Also 'Object Deleted'.",
		name: 'trigger.events',
		required: false,
		type: 'S3EventName[]',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Handler
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers a class as the lambda's handler. The options type{' '}
					<code>execute(event)</code> at compile time.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The envelope</h2>
				<p className="text-muted-foreground">
					The second argument of <code>execute</code>: who acted, in which
					operation and when. Empty for a schedule or a stream.
				</p>
				<CodeBlock
					code={`async execute(
  event: EventPayload<typeof OrderCreated>,
  { actor, correlation_id, published_at }: EventEnvelope,
) {}`}
					filename="reserve-stock.handler.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import type { EventContract } from '@turystack/nestjs-events'
import { Handler, type HandlerInfra } from '@turystack/nestjs-events/workers'

// eventbridge, eventbridge-sqs
@Handler(source, options: { event: EventContract }, infra?: HandlerInfra<Source>)

// s3, schedule — infra holds their trigger, so it is required
@Handler(source, options: { schema?: ZodSchema } | undefined, infra: HandlerInfra<Source>)

// dynamodb-stream — a nestjs-database DynamoDB table
@Handler('dynamodb-stream', options: { table: StreamTable }, infra?: HandlerInfra<Source>)`}
					filename="handler.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="text-muted-foreground">
					Bus sources take the event from <code>defineEvent</code>, the contract
					the producer publishes with.
				</p>
				<CodeBlock
					code={`import type { EventPayload } from '@turystack/nestjs-events'
import { type S3Object, Handler } from '@turystack/nestjs-events/workers'
import { OrderCreated } from '@repo/events' // defineEvent(...)
import { z } from 'zod'

// eventbridge-sqs — bus rule → own queue + DLQ → lambda
@Handler('eventbridge-sqs', { event: OrderCreated }, {
  queue: { maxConcurrency: 5, maxReceive: 4 },
  function: { timeout: '1 minute', concurrency: { reserved: 5 } },
})
class ReserveStockHandler {
  async execute(event: EventPayload<typeof OrderCreated>) {}
}

// eventbridge — bus rule → lambda, filtered by Source
@Handler('eventbridge', { event: OrderCreated }, {
  trigger: { sources: ['orders-api'] },
})
class AuditOrderHandler {
  async execute(event: EventPayload<typeof OrderCreated>) {}
}

// schedule — takes { schema }; the trigger is required to deploy
const nightly = z.object({ kind: z.literal('nightly') })

@Handler('schedule', { schema: nightly }, {
  trigger: { schedule: 'cron(0 3 * * ? *)', timezone: 'America/Sao_Paulo', payload: { kind: 'nightly' } },
  function: { timeout: '5 minutes' },
})
class NightlyReportHandler {
  async execute(event: z.infer<typeof nightly>) {}
}

// s3 — a .png saved under avatars/ in the project bucket → own queue → lambda
@Handler('s3', {}, {
  trigger: { path: 'avatars/', suffix: '.png', events: ['Object Created'] },
  queue: { maxReceive: 5 },
})
class ResizeAvatarHandler {
  async execute(file: S3Object) {} // { bucket, key, size, eTag }
}`}
					filename="handlers.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One event, or several on one queue
				</h2>
				<p className="text-muted-foreground">
					<code>{'{ event }'}</code> hands <code>execute</code> the payload,
					parsed by the event's schema.
				</p>
				<p className="text-muted-foreground">
					An event can have many handlers. Each gets its own bus rule, queue and
					DLQ.
				</p>
				<CodeBlock
					code={`// 1 event → 3 handlers: three rules, three queues, three DLQs
@Handler('eventbridge-sqs', { event: OrderCreated })
class ReserveStockHandler {
  async execute(event: OrderCreated) {}
}

@Handler('eventbridge-sqs', { event: OrderCreated })
class SendReceiptHandler {
  async execute(event: OrderCreated) {}
}

@Handler('eventbridge', { event: OrderCreated })
class AuditOrderHandler {
  async execute(event: OrderCreated) {}
}`}
					filename="fan-out.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Two events with the same reaction are two thin handlers calling one
					use case.
				</p>
				<CodeBlock
					code={`@Handler('eventbridge-sqs', { event: OrderCreated })
class NotifyOnCreatedHandler {
  constructor(private readonly notifyCustomerUseCase: NotifyCustomerUseCase) {}
  async execute(event: EventPayload<typeof OrderCreated>) {
    await this.notifyCustomerUseCase.execute(event.order_id)
  }
}

@Handler('eventbridge-sqs', { event: OrderCancelled })
class NotifyOnCancelledHandler {
  constructor(private readonly notifyCustomerUseCase: NotifyCustomerUseCase) {}
  async execute(event: EventPayload<typeof OrderCancelled>) {
    await this.notifyCustomerUseCase.execute(event.order_id)
  }
}`}
					filename="same-reaction.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					<code>{'{ events }'}</code>: one rule with every detail-type, one
					queue, one lambda. The single e-mail queue is one.
				</p>
				<CodeBlock
					code={`@Handler('eventbridge-sqs', { events: [UserSignedUp, CodeRequested] })
class SendEmailHandler {
  async execute(event: ReceivedEvent<typeof UserSignedUp | typeof CodeRequested>) {
    // event.name: the detail-type; event.data: the payload as published
  }
}`}
					filename="one-queue.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>data</code> is checked against its event's schema, never
					replaced: the handler parses it, so a transform runs once.
				</p>
				<p className="text-muted-foreground text-sm">
					A record of another event, or that fails its schema, fails: retried,
					then the DLQ.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Every event, one queue — and who acted
				</h2>
				<p className="text-muted-foreground">
					<code>{'{ allEvents: true }'}</code>: one rule matching the bus by
					source alone — the project, or <code>trigger.sources</code> — so every
					event the project publishes reaches one queue and one function. Alone:
					never with <code>{'{ event }'}</code> or <code>{'{ events }'}</code>.
				</p>
				<CodeBlock
					code={`@Handler('eventbridge-sqs', { allEvents: true }, { queue: { maxReceive: 5 } })
class RecordAuditEventHandler {
  async execute(event: DeliveredEvent) {
    // event.name, event.data (as published, unchecked), event.correlation_id,
    // event.actor?.actor_kind, event.published_at, event.actor_rejected
  }
}`}
					filename="all-events.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The handler decides by name what it handles; an event it does not know
					is its to skip, not a failure.
				</p>
				<p className="text-muted-foreground">
					Every envelope carries the actor block beside the correlation id — who
					acted, read by the publisher off the operation's context, never
					written by the caller — and <code>published_at</code>, the instant{' '}
					<code>publish()</code> ran.
				</p>
				<CodeBlock
					code={`"turystack": {
  "version": 2,
  "correlation_id": "...",
  "actor": { "actor_kind": "user", "actor_user_id": "usr_…", "session_id": "ses_…",
             "client": "console", "ip_address": "189.40.12.80", "user_agent": "Mozilla/5.0 …" },
  "published_at": "2026-09-24T16:02:08.000Z"
}`}
					filename="envelope"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					actor_kind is provider (a webhook declared it), operator (a session on
					an operator audience), user, or system (no actor: a consumer, a job, a
					script). Both fields are additive: the envelope stays version 2. A
					malformed block is dropped on read and reaches every handler as{' '}
					<code>actor_rejected: true</code>. The consumer of the whole stream is
					the trail of{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-audit"
					>
						@turystack/nestjs-audit
					</Link>
					.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Input transforms (AWS context)
				</h2>
				<p className="text-muted-foreground">
					Every source but dynamodb-stream goes through EventBridge. Each one
					gets generated infra.
				</p>
				<PropsTable props={transforms} />
				<p className="text-muted-foreground text-sm">
					SQS and EventBridge envelopes are unwrapped. The schema validates the
					final payload.
				</p>
				<p className="text-muted-foreground text-sm">
					A queue only sits behind a rule. dynamodb-stream reads the table's
					stream directly:{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-events/dynamodb-streams"
					>
						DynamoDB Streams
					</Link>
					.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<p className="text-muted-foreground">
					eventbridge and eventbridge-sqs take <code>{'{ event }'}</code>. A
					missing event throws at decoration.
				</p>
				<PropsTable props={eventOptionsProps} />
				<p className="text-muted-foreground">
					s3 and schedule take an optional <code>{'{ schema }'}</code>. s3 has
					no defineEvent: S3 is the producer.
				</p>
				<PropsTable props={handlerOptionsProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Infra (third argument)
				</h2>
				<p className="text-muted-foreground">
					Deploy-only: it never changes runtime behaviour. Optional for the bus
					sources; s3 and schedule need it for their trigger.
				</p>
				<PropsTable props={infraSettings} />
				<p className="text-muted-foreground text-sm">
					<code>queue</code> applies to eventbridge-sqs and s3, the two sources
					delivered through a queue.
				</p>
				<p className="text-muted-foreground">
					<code>reserved</code> caps the lambda for every trigger.{' '}
					<code>maxConcurrency</code> caps only how many invocations SQS starts.
				</p>
				<p className="text-muted-foreground text-sm">
					A <code>reserved</code> below <code>maxConcurrency</code> throttles
					and bounces messages, so generate rejects it.
				</p>
				<p className="text-muted-foreground text-sm">
					How it is generated and deployed:{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-events/infra"
					>
						Infra &amp; CLI
					</Link>
					.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Types</h2>
				<CodeBlock
					code={`// @turystack/nestjs-events — what defineEvent returns
type EventContract<N extends string, S extends ZodType> = Readonly<{
  name: N   // the bus rule DetailType
  schema: S // validated again per record
}>

type EventPayload<E extends EventContract> = z.infer<E['schema']>

// @turystack/nestjs-events/workers

// what an s3 handler receives, per file
type S3Object = { bucket: string; key: string; size?: number; eTag?: string }

// the third argument; never when the source has no infra
type HandlerInfra<Source> = Source extends InfraSource ? InfraSourceMap[Source] : never`}
					filename="workers.types.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					EventHandler{'<T>'}
				</h2>
				<p className="text-muted-foreground">
					The shape every <code>@Handler()</code> class has: one{' '}
					<code>execute(event: T)</code> method.
				</p>
				<CodeBlock
					code={`interface EventHandler<T = unknown> {
  execute(event: T): Promise<void>
}`}
					filename="workers.types.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">EventSource</h2>
				<p className="mb-4 text-muted-foreground">
					Trigger names, typed per adapter through ServerlessSourceMap. With
					only the built-in AWS adapter:
				</p>
				<CodeBlock
					code={`type AwsEventSource =
  | 'eventbridge'      // project bus rule → lambda
  | 'eventbridge-sqs'  // project bus rule → handler queue → lambda
  | 's3'               // project bucket file → default bus → handler queue → lambda
  | 'schedule'         // EventBridge Scheduler → lambda
  | 'dynamodb-stream'  // table stream → event source mapping → lambda`}
					filename="workers.types.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Every record is its own operation
				</h2>
				<p className="text-muted-foreground">
					Each record runs in its own context scope and inherits the correlation
					id the publisher sent.
				</p>
				<CodeBlock
					code={`turystack.correlation_id   inherited from the message body
handler                    the handler class name
attempt                    delivery count, when the source reports it`}
					filename="context attributes"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					They ride on every log line and span of that record, so a fifth
					delivery reads differently from the first.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Delivery attempt</h2>
				<p className="text-muted-foreground">
					SQS reports the delivery count, so a handler can tell the last try
					before the DLQ from the first.
				</p>
				<CodeBlock
					code={`type ParsedRecord = {
  attempt?: number   // 1 on first delivery; absent when the source has no counter
  body: unknown
  recordId?: string
}`}
					filename="workers.adapter.interface.d.ts"
					language="ts"
				/>
				<CodeBlock
					code={`eventbridge-sqs   ApproximateReceiveCount → attempt
s3                same counter — delivered by the handler's queue
eventbridge       no retry counter → attempt is undefined
schedule          no retry counter → attempt is undefined
dynamodb-stream   no retry counter → attempt is undefined`}
					filename="per source"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					Only the queued sources report it. The other three always see{' '}
					<code>undefined</code>.
				</p>
			</div>
		</div>
	)
}
