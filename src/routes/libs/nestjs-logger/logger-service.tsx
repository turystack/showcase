import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-logger/logger-service')({
	component: Page,
})

const methods = [
	{
		description: 'Logs a debug-level message.',
		name: 'debug',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
	{
		description: 'Logs an info-level message.',
		name: 'info',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
	{
		description: 'Logs a message (default level).',
		name: 'log',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
	{
		description: 'Logs a warn-level message.',
		name: 'warn',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
	{
		description: 'Logs an error-level message.',
		name: 'error',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
	{
		description: "Adapter's fatal when it has one, else error.",
		name: 'fatal',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
	{
		description: 'Sent to the adapter as debug.',
		name: 'verbose',
		required: false,
		type: '(message: LogMessage, metadata?: unknown): void',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					LoggerService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Injectable service that extends NestJS ConsoleLogger. Each line is
					masked, enriched with context, then sent to the adapter.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Methods</h2>
				<CodeBlock
					code={`debug(message: LogMessage, metadata?: unknown): void

info(message: LogMessage, metadata?: unknown): void

log(message: LogMessage, metadata?: unknown): void

warn(message: LogMessage, metadata?: unknown): void

error(message: LogMessage, metadata?: unknown): void

fatal(message: LogMessage, metadata?: unknown): void

verbose(message: LogMessage, metadata?: unknown): void`}
					filename="logger-service.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>LogMessage</code> is <code>string | Error</code>. An Error logs
					its message as the text and itself under <code>error</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					An object from Nest's <code>Logger</code> is the payload. Its string{' '}
					<code>message</code> is the text, else its class name.
				</p>
				<p className="text-muted-foreground text-sm">
					A log call never throws. A payload that cannot be masked is dropped:
					the line keeps its context and a <code>log_error</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`@Injectable()
class OrdersService {
  constructor(private readonly loggerService: LoggerService) {}

  async create(data: CreateOrderDto) {
    this.loggerService.info('Creating order', { data })
  }
}`}
					filename="orders.service.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Inject it: a <code>new LoggerService()</code> masks the defaults but
					has no adapter.
				</p>
			</div>

			<div className="space-y-4">
				<PropsTable props={methods} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">LogMetadata</h2>
				<p className="text-muted-foreground">
					A key-value record type for structured log metadata. Pass as the
					second argument to any log method.
				</p>
				<CodeBlock
					code={`interface LogMetadata {
  [key: string]: unknown
}`}
					filename="logger.types.d.ts"
					language="ts"
				/>
				<CodeBlock
					code={`this.logger.info('Order created', { order_id: '123', total: 99.9 })`}
					filename="orders.service.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
