import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-events/testing')({
	component: Page,
})

/** Read from `src/EVENTS.md`, "Testing — invoke a handler". */
const targets = [
	{
		description: "In process: the entry's Serverless.create(Module)",
		name: 'local',
		type: 'functions[<Handler>](event, context)',
	},
	{
		description: 'lambda:Invoke of <stage>-<project>-<domain>-<handler>-fn',
		name: 'stage',
		type: 'client, or a LambdaClient',
	},
]

/** Read from `src/EVENTS.md`, "In unit and integration tests — PublisherTestingModule". */
const published = [
	{
		description: 'Every publication, in order: name, data',
		name: 'all()',
		type: 'RecordedPublication[]',
	},
	{
		description: 'The event names, in publish order',
		name: 'names()',
		type: 'string[]',
	},
	{
		description: 'The payloads of one event, typed by its schema',
		name: 'of(event)',
		type: 'EventPayload<E>[]',
	},
	{
		description: 'How many times the event was published',
		name: 'count(event)',
		type: 'number',
	},
	{
		description: 'Forgets every record: between tests',
		name: 'clear()',
		type: 'void',
	},
]

/** Read from `src/EVENTS.md`, the source table. */
const events = [
	{
		description: "The bus event; detail is the publisher's envelope",
		name: 'eventbridge',
		type: 'payload',
	},
	{
		description: 'An SQS batch of one record holding that bus event',
		name: 'eventbridge-sqs',
		type: 'payload',
	},
	{
		description: 'An SQS batch of one record holding the aws.s3 event',
		name: 's3',
		type: 'S3Object',
	},
	{
		description: "Scheduler's input: payload plus scope, plain JSON",
		name: 'schedule',
		type: 'payload · scope',
	},
]

/** Read from `HandlerInvocation` in `src/testing/testing.types.ts`. */
const answer = [
	{
		description: 'failed when it threw or reported a batch item failure',
		name: 'status',
		type: "'succeeded' | 'failed'",
	},
	{
		description: "The function's response, through JSON",
		name: 'result',
		type: 'unknown',
	},
	{
		description: 'Set when the function threw',
		name: 'error',
		type: '{ message, type }',
	},
	{
		description: 'The batch items the handler reported failed',
		name: 'batch_item_failures',
		type: 'BatchItemFailure[]',
	},
	{
		description: 'Wall time of the call',
		name: 'duration_milliseconds',
		type: 'number',
	},
	{
		description: 'The deployed name on a stage, the class name locally',
		name: 'function_name',
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Testing</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Invoking handlers
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					An E2E suite proves a handler by invoking it, never by publishing on
					the bus: only that handler runs.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { createHandlerInvoker } from '@turystack/nestjs-events/testing'

const handlers = createHandlerInvoker({
  handlers: {
    'order.reserve-stock': { domain: 'ord', event: 'order.created', handler: 'ReserveStockHandler', source: 'eventbridge-sqs' },
    'user.send-birthday': { domain: 'usr', handler: 'SendBirthdayHandler', source: 'schedule' },
  },
  project: 'acme', stage: 'stg', target: 'stage',
})
await handlers.invoke('order.reserve-stock', { payload: { order_id } })
await handlers.invoke('user.send-birthday', { scope: { user_ids: [user.id] } })`}
					filename="reserve-stock.handler.e2e.test.ts"
					language="ts"
				/>
				<PropsTable props={targets} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					A stage needs @aws-sdk/client-lambda unless you pass client. Local
					runs one handler per test file.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Never prd</h2>
				<p className="max-w-3xl text-muted-foreground">
					On prd every invoke throws ProductionInvocationRefusal before anything
					leaves. A synthetic event is proved on stg.
				</p>
				<CodeBlock
					code={`import { ProductionInvocationRefusal } from '@turystack/nestjs-events/testing'

createHandlerInvoker({ handlers, project: 'acme', stage: 'prd', target: 'stage' })
  .invoke('order.reserve-stock', { payload }) // rejects: ProductionInvocationRefusal`}
					filename="the production edge"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The event sent</h2>
				<p className="max-w-3xl text-muted-foreground">
					The event its real source would send, built by the same code the AWS
					adapter reads.
				</p>
				<PropsTable props={events} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					schedule requires scope with at least one id; any other source refuses
					it. dynamodb-stream is not invokable yet.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The answer</h2>
				<PropsTable props={answer} />
				<p className="max-w-3xl text-muted-foreground">
					It returns when the handler returns. Read later effects with
					eventually of @turystack/nestjs-testing/e2e.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What a unit test published
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					With <code>PublisherTestingModule.register({'{ project }'})</code>,{' '}
					<code>publishedEvents(app)</code> reads every publication, in order.
					Nothing reaches a bus. A running app never has it: locally it
					publishes to the emulator.
				</p>
				<PropsTable props={published} />
			</section>
		</div>
	)
}
