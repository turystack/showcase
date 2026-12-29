import{j as e}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";function r(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Transaction hooks"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Attach work and state to the transaction in flight, without passing the handle around."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The same hooks, a different commit"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"On PostgreSQL a before-commit hook writes through the open handle; a rollback discards it."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"On DynamoDB it appends to the unsent batch; a throw before the flush sends nothing."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"After-commit hooks run once the data is durable, on both engines."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import {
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
getCurrentTransaction(): ResolvedDatabase | undefined`,filename:"transaction-context.d.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Outside a transaction they return ",e.jsx("code",{children:"false"})," or"," ",e.jsx("code",{children:"undefined"}),", so the caller can act at once."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"onBeforeCommit"}),e.jsx("p",{className:"text-muted-foreground",children:"Runs on the transaction handle just before the commit, atomic with the rest."}),e.jsx(t,{code:`@Transactional()
async execute(input: CancelOrderInput) {
  const found = await this.orderRepository.findByIdOrThrow(input.order_id, notFound)
  found.checkIfBelongsToOrganization(input.organization_id)

  const order = await this.orderRepository.updateById(found.order_id, { status: 'cancelled' })

  onBeforeCommit(async (transaction) => {
    await insertAuditRow(transaction, toAuditEntry(order))
  })

  return order
}`,filename:"cancel-order.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A hook that throws fails the transaction: the order write does not land either."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"onAfterCommit"}),e.jsx("p",{className:"text-muted-foreground",children:"Runs after a successful commit: warm a cache, drop a stale entry."}),e.jsx(t,{code:`onAfterCommit(() => {
  // Durable now: the next read finds the new row.
  this.cacheService.delete(orderCacheKey(order.order_id))
})`,filename:"usage",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A failure here is swallowed: the commit already happened."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Never for an event: ",e.jsx("code",{children:"publish()"})," inside the transaction already writes the outbox and sends after the commit."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"transactionState"}),e.jsx("p",{className:"text-muted-foreground",children:"Scratch space scoped to the transaction, created on first access."}),e.jsx(t,{code:`const BUFFER = Symbol.for('app.audit.buffer')

const buffer = transactionState(BUFFER, () => {
  const rows = []

  // Registered on first access, so one commit costs one batched insert
  // no matter how many rows the operation produced.
  onBeforeCommit((transaction) => insertAll(transaction, rows))

  return rows
})

buffer?.push(row)`,filename:"usage",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Not instance state: two concurrent operations would mix their rows."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Ordering"}),e.jsx(t,{code:`operation body
   ↓
before-commit hooks   (on the transaction handle)
   ↓
COMMIT
   ↓
after-commit hooks    (failures swallowed, never rethrown)`,filename:"lifecycle",language:"bash"})]})]})}export{r as component};
