import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-events/publisher')({
	component: Page,
})

const options = [
	{
		default: "'aws'",
		description:
			'Always the bus (EventBridge). No in-memory transport in a running app; tests use PublisherTestingModule.',
		name: 'adapter',
		required: false,
		type: "'aws'",
	},
	{
		default: '—',
		description: 'The same project the workers app declares.',
		name: 'project',
		required: true,
		type: 'string',
	},
	{
		default: 'project',
		description: 'Event Source; what trigger.sources filters on.',
		name: 'source',
		required: false,
		type: 'string',
	},
	{
		default: 'SDK',
		description: 'AWS_REGION or the profile when unset.',
		name: 'aws.region',
		required: false,
		type: 'string',
	},
	{
		default: 'SDK',
		description: 'The default provider chain when unset.',
		name: 'aws.credentials',
		required: false,
		type: '{ accessKeyId, secretAccessKey }',
	},
	{
		default: 'process.env',
		description:
			"EVENT_BUS_NAME read through ConfigService, when it comes from a .env file that isn't process.env.",
		name: 'aws.busName',
		required: false,
		type: 'string',
	},
	{
		default: '—',
		description:
			"A local AWS emulator (nestjs-events local). Signs with the emulator's test keys; a non-local host fails the boot. Unset on AWS.",
		name: 'aws.emulator',
		required: false,
		type: 'string',
	},
]

const publishArgs = [
	{
		description: 'A contract made by defineEvent.',
		name: 'event',
		required: true,
		type: 'EventContract',
	},
	{
		description: 'A row or entity: only declared fields are sent.',
		name: 'data',
		required: true,
		type: 'PublishInput<typeof event>',
	},
]

const filled = [
	{
		description: "From the operation's context; system without one.",
		name: 'actor',
		required: false,
		type: '{ kind, user_id, … }',
	},
	{
		description: "Now, by the app's ClockService.",
		name: 'occurred_at',
		required: false,
		type: 'Date',
	},
	{
		description: 'When the event declares how to derive it.',
		name: 'identifier',
		required: false,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Publisher
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The API's side: fire-and-forget publishing of contracts onto the
					project bus.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">PublisherModule</h2>
				<CodeBlock
					code={`import { PublisherModule } from '@turystack/nestjs-events/publisher'

@Module({
  imports: [
    PublisherModule.register({ adapter: 'aws', project: 'acme' }),
  ],
})
export class AppModule {}`}
					filename="apps/api/src/app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Global: register it once in the app root. Domain packages just inject{' '}
					<code>PublisherService</code>.
				</p>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The bus</h2>
				<p className="text-muted-foreground">
					Not an option. The workers stack owns it, named{' '}
					<code>&lt;stage&gt;-&lt;project&gt;-bus</code>.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Its name is read from <code>EVENT_BUS_NAME</code>. Boot fails when
							it is unset.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The stack injects it into the lambdas and writes it to SSM for the
							API.
						</span>
					</li>
				</ul>
				<CodeBlock
					code={`EVENT_BUS_NAME=dev-acme-bus   # SSM /dev/acme/EVENT_BUS_NAME`}
					filename="apps/api environment"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					On a developer machine: the local AWS
				</h2>
				<p className="text-muted-foreground">
					A running app always publishes to a bus. Locally that is the emulator{' '}
					<code>nestjs-events local</code> provisioned; there is no in-memory
					fallback.
				</p>
				<CodeBlock
					code={`PublisherModule.registerAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const localEndpoint = configService.get('AWS_ENDPOINT_URL')

    return {
      aws: {
        busName: configService.get('EVENT_BUS_NAME'),
        ...(localEndpoint && {
          emulator: localEndpoint,
          region: configService.get('AWS_REGION'),
        }),
      },
      project: 'acme',
    }
  },
})`}
					filename="apps/api/src/app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The boot fails, naming <code>pnpm docker:up</code> and{' '}
					<code>pnpm infra:local</code>, without <code>EVENT_BUS_NAME</code> or
					when the emulator does not answer for the bus.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					In unit tests: PublisherTestingModule
				</h2>
				<p className="text-muted-foreground">
					<code>PublisherTestingModule</code> (<code>/testing</code>) records
					every publication, in order. It never reaches a bus and never sends
					one twice. Only a test imports it; nothing in the environment selects
					it.
				</p>
				<CodeBlock
					code={`PublisherTestingModule.register({ project: 'acme' }) // @turystack/nestjs-events/testing

const published = publishedEvents(app)
beforeEach(() => published.clear())

await signUp.execute(input)
expect(published.names()).toEqual(['iam.user_signed_up'])
expect(published.of(UserSignedUp)).toEqual([
  expect.objectContaining({ identifier: eventIdentifier(user.user_id) }),
])`}
					filename="sign-up.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A unit test proves the call: event, payload, order. The emulator and a
					deployed stage prove the async path, bus to handler.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">PublisherService</h2>
				<CodeBlock
					code={`import { PublisherService } from '@turystack/nestjs-events/publisher'

publish(event: EventContract, data: PublishInput<typeof event>): void
flush(): Promise<void> // awaits everything in flight`}
					filename="publisher-service.d.ts"
					language="ts"
				/>
				<PropsTable props={publishArgs} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="text-muted-foreground">
					Work, commit the write, then publish. <code>publish()</code> returns{' '}
					<code>void</code>; delivery failures are logged, never thrown.
				</p>
				<CodeBlock
					code={`import { InjectRepository, type Repository } from '@turystack/nestjs-database'
import { PublisherService } from '@turystack/nestjs-events/publisher'
import { OrderCreated } from '@repo/events'

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
    private readonly publisherService: PublisherService,
  ) {}

  async execute(input: CreateOrderInput) {
    const order = await this.orderRepository.insert(input) // the write first, then the event

    this.publisherService.publish(OrderCreated, order)

    return order
  }
}`}
					filename="create-order.use-case.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What the publisher fills
				</h2>
				<p className="text-muted-foreground">
					A field the event requires and the caller leaves out. The payload
					still carries it; a field passed is never replaced.
				</p>
				<PropsTable props={filled} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Validation</h2>
				<p className="text-muted-foreground">
					<code>publish()</code> parses <code>data</code> synchronously and
					throws on invalid input, before anything is sent.
				</p>
				<p className="text-muted-foreground">
					The values sent are the caller's. The consumer parses them once, so
					transforms never run twice.
				</p>
				<p className="text-muted-foreground">
					An event above the bus limit throws <code>EventTooLargeError</code>{' '}
					here, before the commit.
				</p>
				<p className="text-muted-foreground text-sm">
					An entry EventBridge refuses (<code>FailedEntryCount</code>) counts as
					a failed delivery and is logged.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Inside a transaction: the outbox
				</h2>
				<p className="text-muted-foreground">
					Call <code>publish()</code> right after the write, inside the
					transaction. On PostgreSQL the publisher writes the event to{' '}
					<code>outbox_event</code> in that same transaction, then sends it
					after the outermost commit.
				</p>
				<CodeBlock
					code={`@Transactional()
async execute(input: CancelOrderInput) {
  const saved = await this.orderRepository.update(order)

  // Never wrapped in onAfterCommit: that would publish outside the
  // transaction and skip the outbox.
  this.publisherService.publish(OrderCancelled, {
    identifier: eventIdentifier(saved.order_id, 'cancelled'),
    order_id: saved.order_id,
  })
}`}
					filename="cancel-order.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A rollback drops the event with the write. A crash after the commit
					leaves the row unsent, and the relay (every minute) resends it.
				</p>
				<p className="text-muted-foreground text-sm">
					The project writes one line: <code>...eventOutboxTables(schema)</code>{' '}
					in its schema. Outside a transaction the event is sent at once.
				</p>
				<p className="text-muted-foreground text-sm">
					Each row keys on <code>outbox_event_id</code>, a prefixed id (
					<code>obx_…</code>). The <code>obx</code> prefix is reserved for this
					table; the event's <code>identifier</code> stays derived from the
					fact.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">flush</h2>
				<p className="text-muted-foreground">
					Awaits every delivery still in flight. App code never calls it.
				</p>
				<p className="text-muted-foreground text-sm">
					Serverless.create flushes before the lambda freezes; the service
					flushes itself on shutdown.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Who consumes an event
				</h2>
				<p className="text-muted-foreground">
					A workers handler, never a listener in the publishing process. It
					imports the same contract.
				</p>
				<CodeBlock
					code={`import { Handler } from '@turystack/nestjs-events/workers'
import { OrderCreated } from '@repo/events'

@Handler('eventbridge-sqs', { event: OrderCreated }, { queue: { /* … */ } })
export class ReserveStockHandler {
  async execute(event: OrderCreated) {
    // …
  }
}`}
					filename="apps/workers/src/orders/reserve-stock.handler.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
