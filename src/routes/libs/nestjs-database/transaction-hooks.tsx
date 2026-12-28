import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/transaction-hooks')(
	{
		component: Page,
	},
)

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Transaction hooks
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Attach work and state to the transaction in flight, without passing
					the handle around.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The same hooks, a different commit
				</h2>
				<p className="text-muted-foreground text-sm">
					On PostgreSQL a before-commit hook writes through the open handle; a
					rollback discards it.
				</p>
				<p className="text-muted-foreground text-sm">
					On DynamoDB it appends to the unsent batch; a throw before the flush
					sends nothing.
				</p>
				<p className="text-muted-foreground text-sm">
					After-commit hooks run once the data is durable, on both engines.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import {
  getCurrentTransaction,
  onAfterCommit,
  onBeforeCommit,
  transactionState,
} from '@turystack/nestjs-database'

// receives the transaction handle in flight
onBeforeCommit(hook: (transaction: ResolvedDatabase) => Promise<void> | void): boolean

// takes nothing; the transaction is already gone
onAfterCommit(hook: () => Promise<void> | void): boolean

transactionState<T>(key: symbol, create: () => T): T | undefined
getCurrentTransaction(): ResolvedDatabase | undefined`}
					filename="transaction-context.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Outside a transaction they return <code>false</code> or{' '}
					<code>undefined</code>, so the caller can act at once.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">onBeforeCommit</h2>
				<p className="text-muted-foreground">
					Runs on the transaction handle just before the commit, atomic with the
					rest.
				</p>
				<CodeBlock
					code={`@Transactional()
async execute(input: CancelOrderInput) {
  const found = await this.orderRepository.findByIdOrThrow(input.order_id, notFound)
  found.checkIfBelongsToOrganization(input.organization_id)

  const order = await this.orderRepository.updateById(found.order_id, { status: 'cancelled' })

  onBeforeCommit(async (transaction) => {
    await insertAuditRow(transaction, toAuditEntry(order))
  })

  return order
}`}
					filename="cancel-order.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A hook that throws fails the transaction: the order write does not
					land either.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">onAfterCommit</h2>
				<p className="text-muted-foreground">
					Runs after a successful commit: warm a cache, drop a stale entry.
				</p>
				<CodeBlock
					code={`onAfterCommit(() => {
  // Durable now: the next read finds the new row.
  this.cacheService.delete(orderCacheKey(order.order_id))
})`}
					filename="usage"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A failure here is swallowed: the commit already happened.
				</p>
				<p className="text-muted-foreground text-sm">
					Never for an event: <code>publish()</code> inside the transaction
					already writes the outbox and sends after the commit.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">transactionState</h2>
				<p className="text-muted-foreground">
					Scratch space scoped to the transaction, created on first access.
				</p>
				<CodeBlock
					code={`const BUFFER = Symbol.for('app.audit.buffer')

const buffer = transactionState(BUFFER, () => {
  const rows = []

  // Registered on first access, so one commit costs one batched insert
  // no matter how many rows the operation produced.
  onBeforeCommit((transaction) => insertAll(transaction, rows))

  return rows
})

buffer?.push(row)`}
					filename="usage"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Not instance state: two concurrent operations would mix their rows.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Ordering</h2>
				<CodeBlock
					code={`operation body
   ↓
before-commit hooks   (on the transaction handle)
   ↓
COMMIT
   ↓
after-commit hooks    (failures swallowed, never rethrown)`}
					filename="lifecycle"
					language="bash"
				/>
			</div>
		</div>
	)
}
