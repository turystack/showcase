import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/audit')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Audit stamping
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Records who performed a write, without passing the principal down.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Opting in is declaring the column
				</h2>
				<p className="text-muted-foreground">
					No configuration. A table that declares <code>created_by</code> or{' '}
					<code>updated_by</code> gets them stamped.
				</p>
				<CodeBlock
					filename="database.schema.ts"
					language="ts"
					tabs={[
						{
							code: `import { defineDatabaseSchema } from '@turystack/nestjs-database'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  // stamped
  order: schema.table({
    order_id: schema.id('ord'),
    status: schema.text('status').notNull(),
    created_by: schema.text('created_by'),  // insert, insertMany, upsert, upsertMany
    updated_by: schema.text('updated_by'),  // updateById, updateMany, upsert, upsertMany
  }),

  // not stamped — nothing changes
  country: schema.table({
    country_id: schema.id('cty'),
    name: schema.text('name').notNull(),
  }),
}))`,
							label: 'PostgreSQL',
						},
						{
							code: `import { defineDynamoDatabaseSchema } from '@turystack/nestjs-database'

export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  // stamped
  order: t.table({
    attributes: {
      user_id: t.string(),
      order_id: t.id('ord'),
      status: t.string(),
      created_by: t.string().optional(),  // insert, insertMany, upsert
      updated_by: t.string().optional(),  // updateById, upsert
    },
    key: { partition: 'user_id', sort: 'order_id' },
  }),

  // not stamped — nothing changes
  country: t.table({
    attributes: { code: t.string(), name: t.string() },
    key: { partition: 'code' },
  }),
}))`,
							label: 'DynamoDB',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					On DynamoDB, upsert keeps the first created_by and stamps updated_by.
					Soft delete and restore stamp <code>updated_by</code> too.
				</p>
				<p className="text-muted-foreground text-sm">
					Only these two columns. A <code>deleted_by</code> or a reason is
					domain data, passed explicitly.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Where the value comes from
				</h2>
				<CodeBlock
					code={`AuthGuard verifies the JWT
      ↓
publishes the profile into the operation's context   (@turystack/nestjs-access)
      ↓
created_by / updated_by = context.actor.id             (this package)`}
					filename="chain"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					@turystack/nestjs-context pushes the reader in through{' '}
					<code>registerAuditActor</code>. This package never imports it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Overriding a single write
				</h2>
				<p className="text-muted-foreground">An explicit value always wins.</p>
				<CodeBlock
					code={`// stamped with the authenticated actor
await this.orderRepository.insert({ status: 'new' })

// stamped with what you passed
await this.orderRepository.insert({ status: 'new', created_by: 'system' })`}
					filename="create-order.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					When nothing is stamped
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>The table does not declare the column</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The operation is unauthenticated — a scheduled job, a migration, a
							public endpoint
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							@turystack/nestjs-context is not registered in the application
						</span>
					</li>
				</ul>
				<p className="text-muted-foreground text-sm">
					The write proceeds; the column is left alone.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					registerAuditActor
				</h2>
				<p className="text-muted-foreground">
					The seam, for an app that resolves the principal another way.
				</p>
				<CodeBlock
					code={`import {
  type AuditActorReader,
  currentAuditActor,
  registerAuditActor,
} from '@turystack/nestjs-database'

const reader: AuditActorReader = () => myOwnRequestScope()?.userId
registerAuditActor(reader) // undefined unregisters it

currentAuditActor() // the id stamped right now, or undefined`}
					filename="bootstrap.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Test rows: is_test
				</h2>
				<p className="text-muted-foreground">
					Every table gets an <code>is_test</code> column from the schema
					builder. Nobody declares it.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							PostgreSQL: <code>boolean not null default false</code>, last
							column.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							DynamoDB: a required boolean attribute. An item without it reads
							as false.
						</span>
					</li>
				</ul>
				<CodeBlock
					code={`import { runInTest } from '@turystack/nestjs-context'

await orderRepository.insert({ status: 'new' })  // is_test = false

await runInTest({ runId }, () =>
  orderRepository.insert({ status: 'new' }),     // is_test = true
)

await orderRepository.insert({ status: 'new', is_test: true })
// throws: "order" was given is_test, which no caller writes`}
					filename="create-order.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Stamped on insert, insertMany, upsert and upsertMany.</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Never changed after. An upsert conflict keeps the first mark.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>A caller value in data or set throws, before any query.</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Declaring <code>is_test</code> by hand fails to compile and to
							boot.
						</span>
					</li>
				</ul>
				<p className="text-muted-foreground text-sm">
					DynamoDB insertMany is a batch put. It overwrites the item, the mark
					included.
				</p>
				<p className="text-muted-foreground">
					Outside a test, a test row does not exist: no read answers it, no
					write lands on it, on every environment.
				</p>
				<CodeBlock
					code={`// a provider's webhook arrives with no mark: ask the row it names
const isTest = await orderRepository.isTestRow({
  where: (order, { eq }) => eq(order.payment_id, paymentId),
})

// only SQL written by hand filters by itself
sql\`select count(*) from "order" where not is_test\``}
					filename="settle-payment.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The database reads the mark from ContextModule of
					@turystack/nestjs-context: the API and the workers import it.
				</p>
			</div>
		</div>
	)
}
