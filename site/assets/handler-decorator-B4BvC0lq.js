import{j as e,ai as r}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import{P as s}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const n=[{description:"From defineEvent. Validates records, names the rule.",name:"event",required:!0,type:"EventContract"}],a=[{description:"Validates each record before execute.",name:"schema",required:!1,type:"ZodSchema"}],d=[{description:"Bus rule straight to the lambda.",name:"eventbridge",required:!1,type:"event detail"},{description:"Bus rule → own queue + DLQ → lambda.",name:"eventbridge-sqs",required:!1,type:"event detail"},{description:"Bucket file → default bus → own queue → lambda.",name:"s3",required:!1,type:"S3Object"},{description:"EventBridge Scheduler → lambda.",name:"schedule",required:!1,type:"event detail"},{description:"Table stream → event source mapping → lambda.",name:"dynamodb-stream",required:!1,type:"TableChange"}],o=[{default:"'512 MB'",description:"128 MB to 10240 MB.",name:"function.memory",required:!1,type:"InfraSize"},{default:"'30 seconds'",description:"Up to 15 minutes.",name:"function.timeout",required:!1,type:"InfraDuration"},{default:"'arm64'",description:"Lambda CPU architecture.",name:"function.architecture",required:!1,type:"'arm64' | 'x86_64'"},{default:"unset",description:"reserved must be ≥ queue.maxConcurrency.",name:"function.concurrency",required:!1,type:"{ reserved?, provisioned? }"},{default:"10",description:"Queued sources. Above 10 needs batchWindow ≥ 1 s.",name:"queue.batchSize",required:!1,type:"number"},{default:"unset",description:"Up to 5 minutes.",name:"queue.batchWindow",required:!1,type:"InfraDuration"},{default:"3",description:"Deliveries before the DLQ.",name:"queue.maxReceive",required:!1,type:"number"},{default:"unset",description:"2 to 1000. Caps the SQS to lambda fan-out.",name:"queue.maxConcurrency",required:!1,type:"number"},{default:"6× timeout",description:"Never below the function timeout.",name:"queue.visibilityTimeout",required:!1,type:"InfraLongDuration"},{default:"—",description:"schedule only. rate(...) or cron(...).",name:"trigger.schedule",required:!0,type:"string"},{default:"UTC",description:"schedule only. IANA timezone of the cron.",name:"trigger.timezone",required:!1,type:"string"},{default:"{}",description:"schedule only. Plain JSON, the record body.",name:"trigger.payload",required:!1,type:"unknown"},{default:"unset",description:"Bus sources only. Filters on the event Source.",name:"trigger.sources",required:!1,type:"[string, ...string[]]"},{default:"—",description:"s3 only. Key prefix in the bucket, e.g. 'avatars/'.",name:"trigger.path",required:!0,type:"string"},{default:"unset",description:"s3 only. Key suffix, e.g. '.png'.",name:"trigger.suffix",required:!1,type:"string"},{default:"['Object Created']",description:"s3 only. Also 'Object Deleted'.",name:"trigger.events",required:!1,type:"S3EventName[]"}];function h(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Handler"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Registers a class as the lambda's handler. The options type"," ",e.jsx("code",{children:"execute(event)"})," at compile time."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The envelope"}),e.jsxs("p",{className:"text-muted-foreground",children:["The second argument of ",e.jsx("code",{children:"execute"}),": who acted, in which operation and when. Empty for a schedule or a stream."]}),e.jsx(t,{code:`async execute(
  event: EventPayload<typeof OrderCreated>,
  { actor, correlation_id, published_at }: EventEnvelope,
) {}`,filename:"reserve-stock.handler.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import type { EventContract } from '@turystack/nestjs-events'
import { Handler, type HandlerInfra } from '@turystack/nestjs-events/workers'

// eventbridge, eventbridge-sqs
@Handler(source, options: { event: EventContract }, infra?: HandlerInfra<Source>)

// s3, schedule — infra holds their trigger, so it is required
@Handler(source, options: { schema?: ZodSchema } | undefined, infra: HandlerInfra<Source>)

// dynamodb-stream — a nestjs-database DynamoDB table
@Handler('dynamodb-stream', options: { table: StreamTable }, infra?: HandlerInfra<Source>)`,filename:"handler.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsxs("p",{className:"text-muted-foreground",children:["Bus sources take the event from ",e.jsx("code",{children:"defineEvent"}),", the contract the producer publishes with."]}),e.jsx(t,{code:`import type { EventPayload } from '@turystack/nestjs-events'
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
}`,filename:"handlers.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"One event, or several on one queue"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"{ event }"})," hands ",e.jsx("code",{children:"execute"})," the payload, parsed by the event's schema."]}),e.jsx("p",{className:"text-muted-foreground",children:"An event can have many handlers. Each gets its own bus rule, queue and DLQ."}),e.jsx(t,{code:`// 1 event → 3 handlers: three rules, three queues, three DLQs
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
}`,filename:"fan-out.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Two events with the same reaction are two thin handlers calling one use case."}),e.jsx(t,{code:`@Handler('eventbridge-sqs', { event: OrderCreated })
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
}`,filename:"same-reaction.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"{ events }"}),": one rule with every detail-type, one queue, one lambda. The single e-mail queue is one."]}),e.jsx(t,{code:`@Handler('eventbridge-sqs', { events: [UserSignedUp, CodeRequested] })
class SendEmailHandler {
  async execute(event: ReceivedEvent<typeof UserSignedUp | typeof CodeRequested>) {
    // event.name: the detail-type; event.data: the payload as published
  }
}`,filename:"one-queue.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"data"})," is checked against its event's schema, never replaced: the handler parses it, so a transform runs once."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A record of another event, or that fails its schema, fails: retried, then the DLQ."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Every event, one queue — and who acted"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"{ allEvents: true }"}),": one rule matching the bus by source alone — the project, or ",e.jsx("code",{children:"trigger.sources"})," — so every event the project publishes reaches one queue and one function. Alone: never with ",e.jsx("code",{children:"{ event }"})," or ",e.jsx("code",{children:"{ events }"}),"."]}),e.jsx(t,{code:`@Handler('eventbridge-sqs', { allEvents: true }, { queue: { maxReceive: 5 } })
class RecordAuditEventHandler {
  async execute(event: DeliveredEvent) {
    // event.name, event.data (as published, unchecked), event.correlation_id,
    // event.actor?.actor_kind, event.published_at, event.actor_rejected
  }
}`,filename:"all-events.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"The handler decides by name what it handles; an event it does not know is its to skip, not a failure."}),e.jsxs("p",{className:"text-muted-foreground",children:["Every envelope carries the actor block beside the correlation id — who acted, read by the publisher off the operation's context, never written by the caller — and ",e.jsx("code",{children:"published_at"}),", the instant"," ",e.jsx("code",{children:"publish()"})," ran."]}),e.jsx(t,{code:`"turystack": {
  "version": 2,
  "correlation_id": "...",
  "actor": { "actor_kind": "user", "actor_user_id": "usr_…", "session_id": "ses_…",
             "client": "console", "ip_address": "189.40.12.80", "user_agent": "Mozilla/5.0 …" },
  "published_at": "2026-09-24T16:02:08.000Z"
}`,filename:"envelope",language:"json"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["actor_kind is provider (a webhook declared it), operator (a session on an operator audience), user, or system (no actor: a consumer, a job, a script). Both fields are additive: the envelope stays version 2. A malformed block is dropped on read and reaches every handler as"," ",e.jsx("code",{children:"actor_rejected: true"}),". The consumer of the whole stream is the trail of"," ",e.jsx(r,{className:"text-lib underline",to:"/libs/nestjs-audit",children:"@turystack/nestjs-audit"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Input transforms (AWS context)"}),e.jsx("p",{className:"text-muted-foreground",children:"Every source but dynamodb-stream goes through EventBridge. Each one gets generated infra."}),e.jsx(s,{props:d}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"SQS and EventBridge envelopes are unwrapped. The schema validates the final payload."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A queue only sits behind a rule. dynamodb-stream reads the table's stream directly:"," ",e.jsx(r,{className:"text-lib underline",to:"/libs/nestjs-events/dynamodb-streams",children:"DynamoDB Streams"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsxs("p",{className:"text-muted-foreground",children:["eventbridge and eventbridge-sqs take ",e.jsx("code",{children:"{ event }"}),". A missing event throws at decoration."]}),e.jsx(s,{props:n}),e.jsxs("p",{className:"text-muted-foreground",children:["s3 and schedule take an optional ",e.jsx("code",{children:"{ schema }"}),". s3 has no defineEvent: S3 is the producer."]}),e.jsx(s,{props:a})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Infra (third argument)"}),e.jsx("p",{className:"text-muted-foreground",children:"Deploy-only: it never changes runtime behaviour. Optional for the bus sources; s3 and schedule need it for their trigger."}),e.jsx(s,{props:o}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"queue"})," applies to eventbridge-sqs and s3, the two sources delivered through a queue."]}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"reserved"})," caps the lambda for every trigger."," ",e.jsx("code",{children:"maxConcurrency"})," caps only how many invocations SQS starts."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A ",e.jsx("code",{children:"reserved"})," below ",e.jsx("code",{children:"maxConcurrency"})," throttles and bounces messages, so generate rejects it."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["How it is generated and deployed:"," ",e.jsx(r,{className:"text-lib underline",to:"/libs/nestjs-events/infra",children:"Infra & CLI"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Types"}),e.jsx(t,{code:`// @turystack/nestjs-events — what defineEvent returns
type EventContract<N extends string, S extends ZodType> = Readonly<{
  name: N   // the bus rule DetailType
  schema: S // validated again per record
}>

type EventPayload<E extends EventContract> = z.infer<E['schema']>

// @turystack/nestjs-events/workers

// what an s3 handler receives, per file
type S3Object = { bucket: string; key: string; size?: number; eTag?: string }

// the third argument; never when the source has no infra
type HandlerInfra<Source> = Source extends InfraSource ? InfraSourceMap[Source] : never`,filename:"workers.types.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["EventHandler","<T>"]}),e.jsxs("p",{className:"text-muted-foreground",children:["The shape every ",e.jsx("code",{children:"@Handler()"})," class has: one"," ",e.jsx("code",{children:"execute(event: T)"})," method."]}),e.jsx(t,{code:`interface EventHandler<T = unknown> {
  execute(event: T): Promise<void>
}`,filename:"workers.types.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"EventSource"}),e.jsx("p",{className:"mb-4 text-muted-foreground",children:"Trigger names, typed per adapter through ServerlessSourceMap. With only the built-in AWS adapter:"}),e.jsx(t,{code:`type AwsEventSource =
  | 'eventbridge'      // project bus rule → lambda
  | 'eventbridge-sqs'  // project bus rule → handler queue → lambda
  | 's3'               // project bucket file → default bus → handler queue → lambda
  | 'schedule'         // EventBridge Scheduler → lambda
  | 'dynamodb-stream'  // table stream → event source mapping → lambda`,filename:"workers.types.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Every record is its own operation"}),e.jsx("p",{className:"text-muted-foreground",children:"Each record runs in its own context scope and inherits the correlation id the publisher sent."}),e.jsx(t,{code:`turystack.correlation_id   inherited from the message body
handler                    the handler class name
attempt                    delivery count, when the source reports it`,filename:"context attributes",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"They ride on every log line and span of that record, so a fifth delivery reads differently from the first."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Delivery attempt"}),e.jsx("p",{className:"text-muted-foreground",children:"SQS reports the delivery count, so a handler can tell the last try before the DLQ from the first."}),e.jsx(t,{code:`type ParsedRecord = {
  attempt?: number   // 1 on first delivery; absent when the source has no counter
  body: unknown
  recordId?: string
}`,filename:"workers.adapter.interface.d.ts",language:"ts"}),e.jsx(t,{code:`eventbridge-sqs   ApproximateReceiveCount → attempt
s3                same counter — delivered by the handler's queue
eventbridge       no retry counter → attempt is undefined
schedule          no retry counter → attempt is undefined
dynamodb-stream   no retry counter → attempt is undefined`,filename:"per source",language:"bash"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Only the queued sources report it. The other three always see"," ",e.jsx("code",{children:"undefined"}),"."]})]})]})}export{h as component};
