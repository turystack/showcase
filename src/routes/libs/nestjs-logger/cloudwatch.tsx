import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-logger/cloudwatch')({
	component: Page,
})

const options = [
	{
		description: 'Only stdout; Lambda and ECS ship it to the log group',
		name: 'cloudwatch.mode',
		required: true,
		type: "'stdout'",
	},
	{
		description: 'Written to every line as service',
		name: 'cloudwatch.service',
		required: false,
		type: 'string',
	},
	{
		description: 'Written to every line as stage',
		name: 'cloudwatch.stage',
		required: false,
		type: 'string',
	},
]

const fields = [
	{
		description: 'The method called; verbose is debug, fatal always kept',
		name: 'level',
		type: "'debug' | 'info' | 'warn' | 'error' | 'fatal'",
	},
	{
		description: "The first argument; an Error's own message",
		name: 'message',
		type: 'string',
	},
	{
		description: 'ISO 8601, set when the line is written',
		name: 'timestamp',
		type: 'string',
	},
	{
		description: 'From the cloudwatch block; absent when unset',
		name: 'service · stage',
		type: 'string',
	},
	{
		description: 'From nestjs-context; each absent one is left out',
		name: 'request_id · trace_id · organization_id · actor_id',
		type: 'string',
	},
	{
		description: 'An Error message or argument: name, message, stack',
		name: 'error',
		type: 'object',
	},
	{
		description: 'A non-object argument, kept as it came',
		name: 'value',
		type: 'unknown',
	},
	{
		description: 'Your values for a context or envelope key',
		name: 'caller_fields',
		type: 'object',
	},
	{
		description: 'Why the payload was dropped; the line still goes',
		name: 'log_error',
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					CloudWatch adapter
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One JSON line per log, on stdout. Lambda and ECS carry it to the log
					group: no SDK, no network call.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Registration</h2>
				<CodeBlock
					code={`LoggerModule.register((config) => ({
  adapter: 'cloudwatch',
  cloudwatch: {
    mode: 'stdout',
    service: 'api',
    stage: config.get('STAGE'),
  },
  level: config.get('LOG_LEVEL'),
  redact: ['*.webhookKey'],
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground text-sm">
					<code>service</code> and <code>stage</code> are options: the lib only
					sees what your config schema declares. Only this adapter is loaded.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The line</h2>
				<CodeBlock
					code={`this.logger.info('order paid', { order_id, amount_cents: 4990 })`}
					filename="orders.service.ts"
					language="ts"
				/>
				<CodeBlock
					code={`{"level":"info","message":"order paid","timestamp":"2026-10-23T18:40:12.031Z",
 "service":"api","stage":"prd","request_id":"01J…","trace_id":"1-6718…",
 "organization_id":"01J…","actor_id":"01J…","order_id":"01J…","amount_cents":4990}`}
					filename="stdout"
					language="json"
				/>
				<PropsTable props={fields} />
				<p className="text-muted-foreground text-sm">
					Every key is snake_case: the logger renames the payload's after the
					redact. An envelope or context key moves under{' '}
					<code>caller_fields</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Logs Insights</h2>
				<CodeBlock
					code={`fields @timestamp, message
| filter level in ["error", "fatal"] and organization_id = "01J…"`}
					filename="query"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The lib creates no infra
				</h2>
				<p className="text-muted-foreground text-sm">
					Log group, retention and subscriptions belong to the infra stack. Left
					to Lambda, the group is created with no retention.
				</p>
				<p className="text-muted-foreground text-sm">
					In this mode the Nest console echo is off, so stdout holds only JSON
					lines.
				</p>
			</div>
		</div>
	)
}
