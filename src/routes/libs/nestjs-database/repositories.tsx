import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/repositories')({
	component: Page,
})

const reads = [
	{
		description: 'The record that must exist; throws the error you pass',
		name: 'findByIdOrThrow(id, error, options?)',
		type: 'Promise<Entity>',
	},
	{
		description: 'By primary key, when undefined is an answer',
		name: 'findById(id, options?)',
		type: 'Promise<Entity | undefined>',
	},
	{
		description: 'Many by primary key; order not guaranteed',
		name: 'findManyByIds(ids, options?)',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'Drizzle relational config: where, with, orderBy',
		name: 'findFirst(config?)',
		type: 'Promise<Entity | undefined>',
	},
	{
		description: 'findFirst that throws the error you pass',
		name: 'findFirstOrThrow(config, error)',
		type: 'Promise<Entity>',
	},
	{
		description: 'Plus limit and offset; never a paginated list',
		name: 'findMany(config?)',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'query-dsl in, PaginatedResponse out',
		name: 'findPage(options)',
		type: 'Promise<PaginatedResponse<Entity>>',
	},
	{
		description: 'Slice counts of a list; every value keyed, zero too',
		name: 'countBy({ by, where?, filter?, search?, timeZone? })',
		type: 'Promise<{ total, by: Record<value, number> }>',
	},
	{
		description: 'Aggregates over a predicate',
		name: 'count({ where? }) · exists({ where })',
		type: 'Promise<number> · Promise<boolean>',
	},
]

const writes = [
	{
		description: 'Makes the schema.id key when data leaves it out',
		name: 'insert(data, { returning?, with? })',
		type: 'Promise<Entity>',
	},
	{
		description: 'Chunked under the 65 535 bind-parameter limit',
		name: 'insertMany(data[], { chunkSize?, returning? })',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'By key; RecordNotFoundError when no row',
		name: 'updateById(id, data, { returning?, with? })',
		type: 'Promise<Entity>',
	},
	{
		description: 'By predicate; where is required',
		name: 'updateMany({ where, data, returning? })',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'INSERT … ON CONFLICT DO UPDATE',
		name: 'upsert({ data, target, set?, targetWhere?, where?, … })',
		type: 'Promise<Entity>',
	},
	{
		description: 'Many rows in one statement: all land or none',
		name: 'upsertMany({ data[], target, set?, targetWhere?, where?, returning? })',
		type: 'Promise<Entity[]>',
	},
]

const deletes = [
	{
		description: 'Returns the removed row; tables without soft delete',
		name: 'deleteById(id)',
		type: 'Promise<Entity>',
	},
	{
		description: 'By predicate; tables without soft delete',
		name: 'deleteMany({ where, returning? })',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'Returns the count; tables without soft delete',
		name: 'deleteManyByIds(ids)',
		type: 'Promise<number>',
	},
]

const open = [
	{
		description: 'Drizzle select, already from(<table>), in the transaction',
		name: 'query() · query((columns) => fields)',
		type: 'PgSelect',
	},
	{
		description: 'A sql template on the transaction in flight',
		name: 'raw(sql`…`)',
		type: 'Promise<Row[]>',
	},
	{
		description: 'Hydrates a row from query or raw',
		name: 'toEntity(row)',
		type: 'Entity',
	},
	{
		description: 'The Drizzle table, for joins and conditions',
		name: 'table',
		type: 'Table',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Repositories
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One typed repository per table, injected by name. Its type comes from
					the schema and the table's registration.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Injection</h2>
				<p className="text-muted-foreground">
					A use-case names each table it touches. No module imports: the module
					is global.
				</p>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
    @InjectRepository('order_item')
    private readonly orderItemRepository: Repository<'order_item'>,
  ) {}
}`}
					filename="create-order.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The name is checked against the schema. <code>Repository</code> is
					derived, never written by hand.
				</p>
				<p className="text-muted-foreground text-sm">
					A use-case injects only its own domain's tables; another domain's data
					comes through an orchestrator calling that domain's use-case.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In a unit test</h2>
				<CodeBlock
					code={`import { getRepositoryToken } from '@turystack/nestjs-database'

const module = await Test.createTestingModule({
  providers: [
    CreateOrderUseCase,
    { provide: getRepositoryToken('order'), useValue: fakeOrders },
    { provide: getRepositoryToken('order_item'), useValue: fakeOrderItems },
  ],
}).compile()`}
					filename="create-order.test.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Two engines, two surfaces
				</h2>
				<p className="text-muted-foreground text-sm">
					What DynamoDB could only fake with a scan is absent from its type.
				</p>
				<div className="overflow-x-auto">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-border border-b text-left text-muted-foreground text-xs uppercase">
								<th className="py-2 pr-4 font-medium">Method</th>
								<th className="py-2 pr-4 font-medium">PostgreSQL</th>
								<th className="py-2 font-medium">DynamoDB</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">findById</td>
								<td className="py-2 pr-4">primary key</td>
								<td className="py-2">partition (and sort) attributes</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">
									findManyByIds · findManyByKeys
								</td>
								<td className="py-2 pr-4">findManyByIds</td>
								<td className="py-2">findManyByKeys, 100 per batch</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">
									findMany · findFirst
								</td>
								<td className="py-2 pr-4">Drizzle relational API</td>
								<td className="py-2 text-muted-foreground">absent</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">findPage</td>
								<td className="py-2 pr-4">page or cursor</td>
								<td className="py-2">cursor only</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">query</td>
								<td className="py-2 pr-4">Drizzle select builder</td>
								<td className="py-2">the native Query</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">
									insert · insertMany · upsert
								</td>
								<td className="py-2 pr-4">yes</td>
								<td className="py-2">insert throws ConflictError on a dup</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">upsertMany</td>
								<td className="py-2 pr-4">one statement</td>
								<td className="py-2 text-muted-foreground">absent</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">updateById</td>
								<td className="py-2 pr-4">plain SET</td>
								<td className="py-2">a missing key is created</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">
									updateMany · deleteMany
								</td>
								<td className="py-2 pr-4">by predicate</td>
								<td className="py-2 text-muted-foreground">absent</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">
									deleteManyByIds · deleteManyByKeys
								</td>
								<td className="py-2 pr-4">deleteManyByIds</td>
								<td className="py-2">deleteManyByKeys, 25 per batch</td>
							</tr>
							<tr>
								<td className="py-2 pr-4 font-mono text-xs">count</td>
								<td className="py-2 pr-4">any predicate</td>
								<td className="py-2">one partition</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Reads</h2>
				<PropsTable props={reads} />
				<CodeBlock
					code={`const order = await this.orderRepository.findByIdOrThrow(
  order_id,
  () => new OrderNotFoundError(order_id),
)
order.checkIfBelongsToOrganization(organization_id)

const withItems = await this.orderRepository.findById(order_id, {
  with: { items: true },
})

const open = await this.orderRepository.findMany({
  where: (fields, { eq }) => eq(fields.status, 'open'),
  orderBy: (fields, { desc }) => desc(fields.created_at),
  limit: 50,
})

const picked = await this.orderRepository.findManyByIds(order_ids)`}
					filename="orders.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Pass a factory as <code>error</code>: nothing is built when the row
					exists.
				</p>
				<p className="text-muted-foreground text-sm">
					Both by-id reads take <code>columns</code>, <code>with</code>,{' '}
					<code>reader</code>, <code>withDeleted</code> and <code>lock</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Writes</h2>
				<PropsTable props={writes} />
				<p className="text-muted-foreground text-sm">
					With <code>returning</code> (or <code>columns</code> on a read), the
					result is the partial row, not the entity.
				</p>
				<CodeBlock
					code={`const order = await this.orderRepository.insert({ organization_id, status: 'open' })
// order.order_id === 'ord_00VcSw3dLl22WLbtStzBfjYI' — never written by hand

await this.orderItemRepository.insertMany(rows, { chunkSize: 500 })

await this.orderRepository.updateById(order_id, { status: 'paid' })

await this.orderRepository.updateMany({
  where: (fields, { eq }) => eq(fields.status, 'draft'),
  data: { status: 'expired' },
})

await this.priceRepository.upsert({
  data: { sku, organization_id, amount_cents },
  target: ['sku', 'organization_id'],
  set: { amount_cents },
})`}
					filename="orders.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A <code>schema.id</code> key is the repository's: leave it out of{' '}
					<code>data</code>. One passed anyway must be a well-formed id of the
					table's prefix, or the insert throws.
				</p>
				<p className="text-muted-foreground text-sm">
					Any other key with no default is a natural key, and the row names it.
				</p>
				<p className="text-muted-foreground text-sm">
					<code>upsert</code> without <code>set</code> updates with{' '}
					<code>data</code> minus the key and the target.
				</p>
				<p className="text-muted-foreground text-sm">
					Each <code>insertMany</code> chunk is its own statement. Wrap it in{' '}
					<code>@Transactional()</code> to land it whole.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					upsertMany
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL
					</span>
				</h2>
				<p className="text-muted-foreground">
					One INSERT … VALUES (…), (…) ON CONFLICT DO UPDATE per call, so the
					rows land together or not at all.
				</p>
				<CodeBlock
					code={`const prices = await this.priceRepository.upsertMany({
  data: rows, // every row carries the same columns
  target: ['sku'],
  where: (fields, { eq }) => eq(fields.organization_id, organization_id),
})
// match the result by key: its order is not guaranteed`}
					filename="import-prices.ts"
					language="ts"
				/>
				<CodeBlock
					code={`default set       each row's own values (excluded.*), minus key,
                  target and soft-delete column; rows must match
repeated target   two rows with one target: refused before the query
left-out target   refused (its default may repeat), but the primary key
65 535 params     counted on the built statement; refused, never split
skipped row       removed or outside where: RecordNotCreatedError, rolled back
empty data        [] without a query`}
					filename="rules"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					No chunking: split the rows yourself; each call is its own statement.
					There is no with.
				</p>
				<p className="text-muted-foreground text-sm">
					created_by is stamped on every row, updated_by on the set. A rollback
					inside a transaction uses a savepoint.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Upserts on a tenant-scoped table
				</h2>
				<p className="text-muted-foreground">
					Without set, upsert and upsertMany update every column of data but key
					and target, organization_id included.
				</p>
				<p className="text-muted-foreground">
					A target not unique per tenant would move another tenant's row into
					this one. Always pass the scope as where.
				</p>
				<CodeBlock
					code={`await this.contact.upsertMany({
  data: rows,
  target: ['external_id'],
  where: (fields, { eq }) => eq(fields.organization_id, organizationId),
})`}
					filename="import-contacts.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A conflict outside the scope then updates nothing and fails with
					RecordNotCreatedError; upsertMany writes nothing.
				</p>
				<p className="text-muted-foreground text-sm">
					The scope column in the target, with a matching unique index, does the
					same.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Deletes</h2>
				<p className="text-muted-foreground text-sm">
					On a soft-delete table these are absent: see{' '}
					<a
						className="text-lib underline"
						href="/libs/nestjs-database/entities"
					>
						Entities & soft delete
					</a>
					.
				</p>
				<PropsTable props={deletes} />
				<CodeBlock
					code={`await this.sessionRepository.deleteById(session_id)

await this.sessionRepository.deleteMany({
  where: (fields, { lt }) => lt(fields.expires_at, new Date()),
})

const removed = await this.sessionRepository.deleteManyByIds(session_ids)`}
					filename="sessions.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Open builders
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL
					</span>
				</h2>
				<p className="text-muted-foreground text-sm">
					For joins, aggregates and <code>groupBy</code>. They return rows and
					add no soft-delete filter.
				</p>
				<PropsTable props={open} />
				<CodeBlock
					code={`import { count, sql } from 'drizzle-orm'

const by_status = await this.orderRepository
  .query((columns) => ({ status: columns.status, total: count() }))
  .groupBy(this.orderRepository.table.status)

const rows = await this.orderRepository.raw<OrderRow>(
  sql\`SELECT * FROM "order" WHERE total_cents > \${minimum}\`,
)
const orders = rows.map((row) => this.orderRepository.toEntity(row))`}
					filename="report.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
