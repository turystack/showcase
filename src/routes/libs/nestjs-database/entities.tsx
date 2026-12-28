import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/entities')({
	component: Page,
})

const registration = [
	{
		description: 'Built with new Entity(row) on every whole-row result',
		name: 'entity',
		required: false,
		type: 'new (row) => object',
	},
	{
		description: 'Column that marks a row removed; PostgreSQL only',
		name: 'softDelete',
		required: false,
		type: 'column name',
	},
]

const softDeleteMethods = [
	{
		description: 'Marks a live row removed; a removed one is not found',
		name: 'softDeleteById(id)',
		type: 'Promise<Entity>',
	},
	{
		description: 'Marks every live row matching where',
		name: 'softDeleteMany({ where })',
		type: 'Promise<Entity[]>',
	},
	{
		description: 'Clears the mark and restamps updated_by',
		name: 'restoreById(id)',
		type: 'Promise<Entity>',
	},
	{
		description: 'Removes the row for good; returns the count',
		name: 'purgeById(id)',
		type: 'Promise<number>',
	},
	{
		description: 'Removes matching rows for good, any state',
		name: 'purgeMany({ where })',
		type: 'Promise<number>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Entities & soft delete
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Each domain registers its tables: the entity rows hydrate into, and
					the soft-delete column.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineDatabaseTables
				</h2>
				<p className="text-muted-foreground">
					Checked against the schema: an unknown table or column does not
					compile.
				</p>
				<CodeBlock
					code={`import {
  defineDatabaseTables,
  type InferDatabaseTables,
} from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'

export const orderTables = defineDatabaseTables(databaseSchema, {
  order_item: { entity: OrderItemEntity },
  order: { entity: OrderEntity, softDelete: 'deleted_at' },
})

declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof orderTables> {}
}`}
					filename="domains/order/src/database.tables.ts"
					language="ts"
				/>
				<PropsTable props={registration} />
				<p className="text-muted-foreground text-sm">
					Each domain augments <code>DatabaseTableRegistry</code> for its own
					tables; the declarations merge.
				</p>
				<p className="text-muted-foreground text-sm">
					The app passes every domain's result to{' '}
					<code>DatabaseModule.register(options, {'{ tables }'})</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Hydration</h2>
				<p className="text-muted-foreground">
					A whole row comes back as <code>new OrderEntity(row)</code>. The
					constructor is the mapping.
				</p>
				<CodeBlock
					code={`export class OrderEntity {
  readonly order_id: string
  readonly status: OrderStatus

  constructor(row: OrderRow) {
    this.order_id = row.order_id
    this.status = row.status
  }
}

const order = await this.orderRepository.findById(order_id)
//    ^? OrderEntity | undefined

const partial = await this.orderRepository.findById(order_id, {
  columns: { order_id: true, status: true },
})
//    ^? { order_id: string; status: string } | undefined

const placed = await this.orderRepository.findById(order_id, {
  with: { items: { with: { product: true } } },
})
//    ^? (OrderEntity & {
//         items: (OrderItemEntity & { product: ProductEntity | null })[]
//       }) | undefined`}
					filename="order.entity.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>columns</code> or <code>returning</code> picking a subset
							keeps the partial row
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Rows loaded through <code>with</code> hydrate by their own table's
							entity and ride on their parent, at every depth, in one SQL
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A table without an entity (a pivot, a log) returns the row
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>query</code> and <code>raw</code> return rows;{' '}
							<code>toEntity(row)</code> hydrates them
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A relation the row always has
				</h2>
				<p className="text-muted-foreground">
					<code>required: true</code> reads a <code>one</code> relation as never
					null. A row without it fails the read.
				</p>
				<CodeBlock
					code={`const invoices = await this.invoiceRepository.findMany({
  with: { buyer: { required: true } },
})

invoices[0].buyer.name // BuyerEntity, never null
// none: DatabaseRelationMissingError, with table and relation`}
					filename="list-invoices.use-case.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Soft delete
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground">
					Every read adds <code>&lt;softDelete column&gt; IS NULL</code>.{' '}
					<code>{'{ withDeleted: true }'}</code> opts out.
				</p>
				<CodeBlock
					code={`await this.orderRepository.softDeleteById(order_id)

await this.orderRepository.findById(order_id) // undefined
await this.orderRepository.findById(order_id, { withDeleted: true }) // OrderEntity

await this.orderRepository.restoreById(order_id)

// Physical removal is explicit, and returns how many rows went.
await this.orderRepository.purgeMany({
  where: (fields, { lt }) => lt(fields.deleted_at, retentionCutoff),
})

await this.orderRepository.deleteById(order_id)
// ✗ Property 'deleteById' does not exist on type Repository<'order'>`}
					filename="archive-order.ts"
					language="ts"
				/>
				<PropsTable props={softDeleteMethods} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What soft delete changes
				</h2>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>deleteById</code>, <code>deleteMany</code> and{' '}
							<code>deleteManyByIds</code> are absent from the type
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Updates, <code>upsert</code> and <code>upsertMany</code> included,
							only reach live rows
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The soft-delete column is not in update data: restore first
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A <code>many</code> relation drops removed rows; a{' '}
							<code>one</code> pointing at one comes back <code>null</code>
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>query</code> and <code>raw</code> add no filter
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">On DynamoDB</h2>
				<p className="text-muted-foreground text-sm">
					Tables register an <code>entity</code> only. <code>softDelete</code>{' '}
					is refused: a filter there runs after the read is paid.
				</p>
				<CodeBlock
					code={`import {
  defineDynamoDatabaseTables,
  type InferDatabaseTables,
} from '@turystack/nestjs-database'

export const auditTables = defineDynamoDatabaseTables(databaseSchema, {
  audit_event: { entity: AuditEventEntity },
})

declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof auditTables> {}
}`}
					filename="database.tables.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
