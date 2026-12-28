import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/dynamodb')({
	component: Page,
})

const options = [
	{
		description: 'The AWS region the tables live in',
		name: 'dynamodb.region',
		required: true,
		type: 'string',
	},
	{
		description: 'Prepended to every table name, one per environment',
		name: 'dynamodb.tablePrefix',
		required: false,
		type: 'string',
	},
	{
		description: 'DynamoDB Local in tests; omit in production',
		name: 'dynamodb.endpoint',
		required: false,
		type: 'string',
	},
	{
		description: 'Omit when the runtime provides a credential chain',
		name: 'dynamodb.credentials',
		required: false,
		type: '{ accessKeyId; secretAccessKey }',
	},
	{
		description: 'Receives the DynamoDB builder, returns the tables',
		name: 'schemaResolver',
		required: true,
		type: '(t: DynamoSchemaBuilder) => Tables',
	},
]

const methods = [
	{
		description: 'One item by its declared partition (and sort) key',
		name: 'findById(key) · exists(key)',
		type: 'Promise<Entity | undefined> · Promise<boolean>',
	},
	{
		description: 'The item that must exist; throws the error you pass',
		name: 'findByIdOrThrow(key, error)',
		type: 'Promise<Entity>',
	},
	{
		description: 'BatchGetItem, 100 per call; order not guaranteed',
		name: 'findManyByKeys(keys)',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'Cursor mode only; query-dsl envelope',
		name: 'findPage({ partition, index?, direction?, filter?, … })',
		type: 'Promise<PaginatedResponse>',
	},
	{
		description: 'The native Query; declared indexes only',
		name: 'query({ index?, partition, sort?, direction?, limit?, cursor? })',
		type: 'Promise<DynamoPage>',
	},
	{
		description: 'One Query in one partition; undercounts past 1 MB',
		name: 'count({ index?, partition, sort? })',
		type: 'Promise<number>',
	},
	{
		description: 'ConflictError on an existing key; in a transaction, at flush',
		name: 'insert(data)',
		type: 'Promise<Entity>',
	},
	{
		description: 'BatchWriteItem, 25 per call; overwrites',
		name: 'insertMany(data[])',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'One UpdateItem; keeps created_by, stamps updated_by',
		name: 'upsert(data)',
		type: 'Promise<Entity>',
	},
	{
		description: 'Plain SET; a missing key is created',
		name: 'updateById(key, data)',
		type: 'Promise<Entity>',
	},
	{
		description: 'Removed item; RecordNotFoundError when absent',
		name: 'deleteById(key)',
		type: 'Promise<Entity>',
	},
	{
		description: 'BatchWriteItem, 25 per call; returns nothing',
		name: 'deleteManyByKeys(keys)',
		type: 'Promise<void>',
	},
	{
		description: 'Hydrates an item read some other way',
		name: 'toEntity(item)',
		type: 'Entity',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					DynamoDB adapter
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A smaller repository, on purpose. You declare access paths and can
					only query those.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Registration</h2>
				<CodeBlock
					code={`DatabaseModule.register(
  (config) => ({
    adapter: 'dynamodb',
    dynamodb: {
      region: config.get('AWS_REGION'),
      tablePrefix: config.get('DYNAMODB_TABLE_PREFIX'),
      endpoint: config.get('DYNAMODB_ENDPOINT'), // DynamoDB Local, in tests
    },
    schemaResolver: databaseSchema,
  }),
  { tables: { ...auditTables } },
)`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground text-sm">
					<code>@aws-sdk/client-dynamodb</code> and{' '}
					<code>@aws-sdk/lib-dynamodb</code> are optional peers, loaded lazily.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The schema declares the read paths
				</h2>
				<p className="text-muted-foreground text-sm">
					No query planner to fall back on: a read walks a declared path, or it
					is not in the type.
				</p>
				<CodeBlock
					code={`export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  audit_event: t.table({
    attributes: {
      actor_id: t.string(),
      audit_event_id: t.string(),
      occurred_at: t.string(),
      organization_id: t.string(),
      metadata: t.map().optional(),
    },
    // the pair that addresses an item
    key: { partition: 'organization_id', sort: 'occurred_at' },
    // every other read path, declared
    indexes: {
      by_actor: { partition: 'organization_id', sort: 'actor_id' },
    },
  }),
}))

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDynamoDatabaseConfig<ReturnType<typeof databaseSchema>> {}
}`}
					filename="database.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A key naming an undeclared attribute throws at boot. Entities register
					with <code>defineDynamoDatabaseTables</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The repository</h2>
				<PropsTable props={methods} />
				<p className="text-muted-foreground text-sm">
					Absent: <code>findMany</code>, <code>findFirst</code>, writes by
					predicate, a table-wide <code>count</code>, soft delete.
				</p>
				<p className="text-muted-foreground text-sm">
					No <code>upsertMany</code>: UpdateItem has no batch form. The bulk
					path is <code>insertMany</code>, which overwrites.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Pagination is cursor-only
				</h2>
				<p className="text-muted-foreground text-sm">
					No page, offset or total: each would cost a walk of the partition.
					Pair with <code>CursorPaginationSchema</code>.
				</p>
				<CodeBlock
					filename="list-audit-events.ts"
					language="ts"
					tabs={[
						{
							code: `const page = await this.auditEventRepository.findPage({
  partition: organization_id,
  direction: 'desc',
  filter: { occurred_at: query.occurred_at }, // DateRange on the sort key
  pagination: query.pagination,
})

page.data                // AuditEventEntity[]
page.meta.next_cursor    // string | undefined
page.meta.has_more       // boolean`,
							label: 'findPage',
						},
						{
							code: `const page = await this.auditEventRepository.query({
  index: 'by_actor',          // declared indexes only
  partition: organization_id,
  sort: { eq: actor_id },
  direction: 'desc',
  limit: 20,
  cursor,
})

page.items        // AuditEventEntity[]
page.next_cursor  // opaque, path-bound; safe to put in a URL
page.has_more     // boolean`,
							label: 'query',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					<code>findPage</code> reads on past the 1 MB stop. <code>query</code>{' '}
					returns one native page.
				</p>
				<p className="text-muted-foreground text-sm">
					A number range on the key must be inclusive on both ends:{' '}
					<code>&gt;=10;&lt;=20</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Batches</h2>
				<p className="text-muted-foreground text-sm">
					<code>findManyByKeys</code>, <code>insertMany</code> and{' '}
					<code>deleteManyByKeys</code> resend unprocessed items with backoff.
				</p>
				<p className="text-muted-foreground text-sm">
					They give up after 30 s per batch call and say how much is left. A
					repeated key is sent once.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Transactions are a batch
				</h2>
				<p className="text-muted-foreground text-sm">
					@Transactional collects the writes and sends one TransactWriteItems
					before returning.
				</p>
				<CodeBlock
					code={`// 1. Reads do not see buffered writes, so these throw inside a transaction.
await this.auditEventRepository.updateById(key, data)
// Error: updateById cannot run inside @Transactional …

// 2. Over 100 buffered writes fails: splitting would not be atomic.

// 3. There are no isolation levels here.
@Transactional('serializable')
// Error: adapter "dynamodb" has no isolation levels …`}
					filename="refusals.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Materializing the schema
				</h2>
				<p className="text-muted-foreground">
					The factories live behind <code className="text-lib">/dynamodb</code>,
					mirroring <code className="text-lib">/postgresql</code>.
				</p>
				<CodeBlock
					code={`import {
  createDynamoSchemaBuilder,
  materializeDynamoSchema,
} from '@turystack/nestjs-database/dynamodb'

import { databaseSchema } from './database.schema'

export const tables = materializeDynamoSchema(
  databaseSchema(createDynamoSchemaBuilder()),
)`}
					filename="database.migration.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>DynamoRepository</code>, from <code>/dynamodb</code>, is the
					runtime class, for instanceof checks.
				</p>
			</div>
		</div>
	)
}
