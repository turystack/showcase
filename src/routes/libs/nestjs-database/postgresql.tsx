import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/postgresql')({
	component: Page,
})

const options = [
	{
		description: 'Connection URL; the pool opens lazily',
		name: 'postgresql.url',
		required: true,
		type: 'string',
	},
	{
		description: 'Receives the pg builder, returns the tables',
		name: 'schemaResolver',
		required: true,
		type: '(schema: PgSchemaBuilder) => Tables',
	},
	{
		description: 'Drizzle relations; what `with` reads',
		name: 'relationsResolver',
		required: false,
		type: '(tables, helpers) => Relations',
	},
]

const methods = [
	{
		description: 'By key, by Drizzle relational config, by many keys',
		name: 'findById · findFirst · findMany · findManyByIds',
		type: 'Entity | Entity[]',
	},
	{
		description: 'Throw the error you pass when nothing matches',
		name: 'findByIdOrThrow · findFirstOrThrow',
		type: 'Entity',
	},
	{
		description: 'Page or cursor, over query-dsl filters',
		name: 'findPage',
		type: 'PaginatedResponse',
	},
	{
		description: 'Id made on insert; insertMany chunks, upsertMany never',
		name: 'insert · insertMany · upsert · upsertMany',
		type: 'Entity | Entity[]',
	},
	{
		description: 'By key with optional lock, or by predicate',
		name: 'updateById · updateMany',
		type: 'Entity | Entity[]',
	},
	{
		description: 'Tables without soft delete',
		name: 'deleteById · deleteMany · deleteManyByIds',
		type: 'Entity | Entity[] | number',
	},
	{
		description: 'Tables with soft delete',
		name: 'softDelete* · restoreById · purge*',
		type: 'Entity | number',
	},
	{
		description: 'Drizzle select and SQL on the current transaction',
		name: 'query · raw · toEntity · table',
		type: 'rows',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					PostgreSQL adapter
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Drizzle over node-postgres. You declare columns and the repository
					offers the whole relational surface.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Registration</h2>
				<CodeBlock
					code={`DatabaseModule.register(
  (config) => ({
    adapter: 'postgresql',
    postgresql: { url: config.get('DATABASE_URL') },
    relationsResolver: databaseRelations,
    schemaResolver: databaseSchema,
  }),
  { tables: { ...orderTables } },
)`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground text-sm">
					<code>drizzle-orm</code> and <code>pg</code> are optional peers,
					loaded only when this adapter is registered.
				</p>
				<p className="text-muted-foreground text-sm">
					<code>TableRepository</code>, from <code>/postgresql</code>, is the
					runtime class, for instanceof checks.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The schema declares columns
				</h2>
				<p className="text-muted-foreground text-sm">
					The builder is the whole <code>pg-core</code> column set, plus{' '}
					<code>schema.id</code> and <code>schema.idRef</code> for keys.
					Relations sit beside the tables.
				</p>
				<CodeBlock
					code={`export const databaseSchema = defineDatabaseSchema((schema) => ({
  organization: schema.table({
    organization_id: schema.id('org'),
    name: schema.text().notNull(),
  }),
  order: schema.table({
    order_id: schema.id('ord'),
    organization_id: schema.idRef('org').notNull(),
    status: schema.text().notNull(),
    total_cents: schema.integer().notNull(),
    created_at: schema.timestamp().notNull().defaultNow(),
    deleted_at: schema.timestamp(),
  }),
  order_item: schema.table({
    order_item_id: schema.id('ori'),
    order_id: schema.idRef('ord').notNull(),
    sku: schema.text().notNull(),
  }),
}))

export const databaseRelations = defineDatabaseRelations(
  databaseSchema,
  (tables, { relations }) => ({
    orderRelations: relations(tables.order, ({ many }) => ({
      items: many(tables.order_item),
    })),
  }),
)

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDatabaseConfig<
      ReturnType<typeof databaseSchema>,
      ReturnType<typeof databaseRelations>
    > {}
}`}
					filename="database.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					drizzle-kit generates the migration from the same declaration. See
					Schema Definition.
				</p>
				<p className="text-muted-foreground text-sm">
					Every id column is <code>text COLLATE "C"</code>; see Schema
					Definition › Ids.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The repository</h2>
				<PropsTable props={methods} />
				<p className="text-muted-foreground text-sm">
					Signatures and examples are on the Repositories and findPage pages.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Transactions are an open handle
				</h2>
				<p className="text-muted-foreground text-sm">
					Every repository call in the tree writes through the transaction, and
					reads see its writes.
				</p>
				<CodeBlock
					code={`@Transactional('serializable')
async execute(input: TransferInput) {
  const from = await this.accountRepository.findByIdOrThrow(input.from_id, notFound)
  const to = await this.accountRepository.findByIdOrThrow(input.to_id, notFound)

  from.checkIfBelongsToOrganization(input.organization_id)
  to.checkIfBelongsToOrganization(input.organization_id)

  await this.accountRepository.updateById(from.account_id, {
    balance_cents: from.balance_cents - input.amount_cents,
  })
  await this.accountRepository.updateById(to.account_id, {
    balance_cents: to.balance_cents + input.amount_cents,
  })
}`}
					filename="transfer.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Isolation levels are honoured here only. DynamoDB has none and throws.
				</p>
			</div>
		</div>
	)
}
