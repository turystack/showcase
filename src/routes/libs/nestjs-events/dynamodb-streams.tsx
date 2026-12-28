import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-events/dynamodb-streams')({
	component: Page,
})

const streamOptions = [
	{
		description: 'The nestjs-database DynamoDB table definition.',
		name: 'table',
		required: true,
		type: 'StreamTable',
	},
]

const streamInfra = [
	{
		default: 'all three',
		description: 'Becomes the mapping filter: the rest never invokes.',
		name: 'changes',
		required: false,
		type: "('created' | 'updated' | 'deleted')[]",
	},
	{
		default: '100',
		description: 'Records per invocation, 1 to 10000.',
		name: 'batchSize',
		required: false,
		type: 'number',
	},
	{
		default: '512 MB · 30 s · arm64',
		description: 'Same settings as every other handler.',
		name: 'function',
		required: false,
		type: 'FunctionInfra',
	},
]

const changeShapes = [
	{
		description: 'A new item.',
		name: 'created',
		type: 'key · after · at · sequence',
	},
	{
		description: 'changed lists the declared fields that changed.',
		name: 'updated',
		type: 'key · before · after · changed · at · sequence',
	},
	{
		description: "reason is 'expired' for a TTL delete, else 'removed'.",
		name: 'deleted',
		type: 'key · before · reason · at · sequence',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					DynamoDB Streams
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A handler that runs on every write to a DynamoDB table. The only
					source that skips EventBridge.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Handler, type TableChange } from '@turystack/nestjs-events/workers'

import { tables } from '@repo/database' // materializeDynamoSchema(...)

@Handler('dynamodb-stream', { table: tables.order }, {
  changes: ['created', 'updated'], // the mapping's filter: the rest never invokes
})
class IndexOrderHandler {
  execute = async (change: TableChange<Order>) => {
    switch (change.type) {
      case 'created': return index(change.after)
      case 'updated': {
        const renamed = change.changed.includes('name')
        return renamed ? index(change.after) : undefined
      }
      case 'deleted': return unindex(change.key, change.reason) // 'removed' | 'expired'
    }
  }
}`}
					filename="index-order.handler.ts"
					language="ts"
				/>
				<PropsTable props={streamOptions} />
				<p className="text-muted-foreground text-sm">
					The decorator infers <code>TableChange</code> from the table and
					checks <code>execute</code> against it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					TableChange{'<T>'}
				</h2>
				<p className="text-muted-foreground">
					The handler never sees the stream format. It gets one change per
					write, discriminated by <code>type</code>.
				</p>
				<PropsTable props={changeShapes} />
				<CodeBlock
					code={`type TableChange<T, K extends keyof T = never> =
  | { type: 'created'; key: TableKey<T, K>; after: T; at: Date; sequence: string }
  | { type: 'updated'; key: TableKey<T, K>; before: T; after: T; changed: (keyof T)[]; at: Date; sequence: string }
  | { type: 'deleted'; key: TableKey<T, K>; before: T; reason: 'expired' | 'removed'; at: Date; sequence: string }

// the change for a table, keyed by its declared key
type TableChangeOf<Table> = TableChange<RowOf<Table>, KeyOf<Table> & keyof RowOf<Table>>`}
					filename="stream.types.d.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>before</code> and <code>after</code> are plain values,
							checked against the declared attributes.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Undeclared attributes are dropped unread. The first failed record
							stops the batch: later ones on its shard wait out its retries.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An update that changed no declared field never reaches the
							handler.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							DynamoDB has no soft delete: every delete is real, and{' '}
							<code>reason</code> says who did it.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Delivery is at least once. Keep the handler idempotent;{' '}
							<code>sequence</code> is the natural key.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Infra (third argument)
				</h2>
				<PropsTable props={streamInfra} />
				<p className="text-muted-foreground">
					Everything else is fixed: one configuration, AWS's recommended and the
					cheapest.
				</p>
				<CodeBlock
					code={`startingPosition                LATEST
batchSize                       100 (overridable, like function)
maximumBatchingWindowInSeconds  0
functionResponseTypes           ReportBatchItemFailures
bisectBatchOnFunctionError      true
maximumRetryAttempts            3
maximumRecordAgeInSeconds       3600 — older records go to the on-failure queue
destinationConfig.onFailure     the handler's own SQS queue
parallelizationFactor           1 — one batch per shard, order per key holds`}
					filename="event source mapping"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					The table must stream <code>NEW_AND_OLD_IMAGES</code>, so both{' '}
					<code>before</code> and <code>after</code> exist.
				</p>
				<p className="text-muted-foreground text-sm">
					It starts at <code>LATEST</code>: writes made before the mapping
					exists are never delivered.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Failed records</h2>
				<p className="text-muted-foreground">
					The first failed record is reported and the batch stops there. The
					shard is redelivered from it.
				</p>
				<p className="text-muted-foreground text-sm">
					Running the later records would apply a newer change of a key before
					an older one.
				</p>
				<p className="text-muted-foreground text-sm">
					Later records on that shard wait until its 3 retries run out, then it
					goes to the on-failure queue.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The stream ARN comes from SSM
				</h2>
				<p className="text-muted-foreground">
					Until the stack creates tables, it reads each stream ARN from SSM,
					named by <code>streamEnvName</code>.
				</p>
				<CodeBlock
					code={`import { streamEnvName } from '@turystack/nestjs-config/env'

streamEnvName('order')       // STREAM_ORDER
streamEnvName('order_item')  // STREAM_ORDER_ITEM
streamEnvName('orderItem')   // STREAM_ORDER_ITEM

// read at deploy from /<stage>/<project>/STREAM_ORDER (String)`}
					filename="stream-env.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Per function, it reads only its own stream. Under a shared role, one
					policy grants every stream and every DLQ.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Two handlers per table
				</h2>
				<p className="text-muted-foreground">
					AWS recommends at most two consumers per stream, so{' '}
					<code>generate</code> fails on a third.
				</p>
				<p className="text-muted-foreground text-sm">
					Keep one relay that publishes each change inside{' '}
					<code>IdempotencyService.run(change.sequence, …)</code>. React with
					eventbridge handlers.
				</p>
			</div>
		</div>
	)
}
