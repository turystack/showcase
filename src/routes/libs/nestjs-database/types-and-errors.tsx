import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/types-and-errors')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Types & Errors
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The repository errors, the registries, and what the package does not
					let you name.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					RecordNotFoundError
				</h2>
				<p className="text-muted-foreground">
					Code <code>record_not_found</code>. A plain <code>Error</code>, no
					HTTP status.
				</p>
				<p className="text-muted-foreground text-sm">
					PostgreSQL: <code>updateById</code>, <code>deleteById</code>,{' '}
					<code>softDeleteById</code>, <code>restoreById</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					DynamoDB: <code>deleteById</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					For a read, prefer <code>findByIdOrThrow</code> with the domain's own
					error:
				</p>
				<CodeBlock
					code={`const order = await this.orderRepository.findByIdOrThrow(
  order_id,
  () => new OrderNotFoundError(order_id),
)`}
					filename="get-order.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					RecordNotCreatedError
				</h2>
				<p className="text-muted-foreground">
					Code <code>record_not_created</code>. Thrown by{' '}
					<code className="text-lib">insert</code> and{' '}
					<code className="text-lib">upsert</code> when nothing returns, and by{' '}
					<code className="text-lib">upsertMany</code> when a row is skipped.
					Plain <code>Error</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">violatesUnique</h2>
				<p className="text-muted-foreground">
					Tells a write that lost the race to a unique index from any other
					failure.
				</p>
				<CodeBlock
					code={`import { violatesUnique } from '@turystack/nestjs-database'

try {
  return await this.roleRepository.insert(role)
} catch (error) {
  if (violatesUnique(error, 'role_organization_id_name_key')) {
    throw new iamExceptions.roleNameTaken()
  }
  throw error
}`}
					filename="create-role.use-case.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">API errors</h2>
				<p className="text-muted-foreground">
					Subclasses of the <code>@turystack/exceptions</code> categories. The
					body carries no table, key or reason: those sit on the error, logged.
				</p>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>DatabaseDuplicateKeyError</code> (409,{' '}
							<code>database.duplicate_key</code>): DynamoDB insert on an
							existing key; <code>table</code> and the item key in full,{' '}
							<code>key</code>, on the error (logged)
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>DatabaseTransactionConflictError</code> (409,{' '}
							<code>database.transaction_conflict</code>): <code>reasons</code>{' '}
							on the error
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>DatabaseCursorError</code> (400): bad cursor (
							<code>database.invalid_cursor</code>,{' '}
							<code>database.cursor_sort_mismatch</code>,{' '}
							<code>database.cursor_expired</code>); why on <code>detail</code>
						</span>
					</li>
				</ul>
				<CodeBlock
					code={`import { type DatabaseCursorCode, DatabaseDuplicateKeyError } from '@turystack/nestjs-database'

const code: DatabaseCursorCode = 'database.cursor_expired' // or invalid_cursor, cursor_sort_mismatch

// error instanceof DatabaseDuplicateKeyError
error.key // { pk: 'USER#ana@acme.com', sk: 'PROFILE' }, logged as key`}
					filename="errors.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The where callback
				</h2>
				<p className="text-muted-foreground">
					Typed column fields plus Drizzle operators. Inferred at the call site,
					never exported.
				</p>
				<CodeBlock
					filename="conditions.d.ts"
					language="ts"
					tabs={[
						{
							code: `type WhereCallback<TTable> = (
  fields: TableColumns<TTable>,
  operators: WhereOperators,
) => SQL | undefined`,
							label: 'PostgreSQL',
						},
						{
							code: `// DynamoDB has no where callback: a read walks a key path, and the
// only condition it takes is on the sort key.
type SortCondition =
  | { beginsWith: string }
  | { between: [number | string, number | string] }
  | { equal: number | string }
  | { greaterThan: number | string }
  | { greaterThanOrEqual: number | string }
  | { lessThan: number | string }
  | { lessThanOrEqual: number | string }

await this.orderRepository.query({
  partition: user_id,
  sort: { beginsWith: 'paid#' },
})`,
							label: 'DynamoDB',
						},
					]}
				/>
				<p className="text-muted-foreground">Available operators:</p>
				<CodeBlock
					code={`eq, ne, gt, gte, lt, lte,
and, or, not,
inArray, notInArray,
isNull, isNotNull,
exists, notExists,
between, notBetween,
like, notLike, ilike, notIlike,
sql`}
					filename="operators.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					InferDatabaseConfig
				</h2>
				<p className="text-muted-foreground">
					Augments <code className="text-lib">DatabaseServiceRegistry</code>{' '}
					with the schema and the typed client.
				</p>
				<p className="text-muted-foreground text-sm">
					DynamoDB uses{' '}
					<code className="text-lib">InferDynamoDatabaseConfig</code>: schema
					only, no <code>raw</code>.
				</p>
				<CodeBlock
					code={`import type { InferDatabaseConfig } from '@turystack/nestjs-database'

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
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					DatabaseTableRegistry
				</h2>
				<p className="text-muted-foreground">
					Per-table entity and soft delete. Each domain augments it with{' '}
					<code className="text-lib">InferDatabaseTables</code>.
				</p>
				<CodeBlock
					code={`declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof orderTables> {}
}

type OrderRepository = Repository<'order'> // derived from both registries`}
					filename="database.tables.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What is not exported
				</h2>
				<p className="text-muted-foreground">
					The type machinery types every call but has no import.{' '}
					<code className="text-lib">Repository&lt;'order'&gt;</code> is the one
					exception.
				</p>
				<CodeBlock
					code={`CreateInput · UpdateInput · PrimaryKeyInput · ReturningColumns
InsertOptions · InsertManyOptions · UpdateByIdOptions · UpdateManyOptions
UpsertOptions · UpsertManyOptions · FindPageOptions · PageFilter · WhereCallback · WhereOperators

DynamoKeyInput · DynamoQueryInput · DynamoFindPageInput · DynamoPage
SortCondition · InferRow`}
					filename="internal"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					<code>PgSchemaBuilder</code>, <code>ColumnMap</code>,{' '}
					<code>RelationsHelpers</code> and <code>MaterializeSchema</code> are
					exported only so a schema package can emit .d.ts.
				</p>
				<p className="text-muted-foreground text-sm">
					Same for <code>DynamoSchemaBuilder</code>,{' '}
					<code>DynamoTableDefinition</code>, <code>DynamoTableMap</code>,{' '}
					<code>DynamoAttribute</code> and <code>DynamoIndexes</code>.
				</p>
			</div>
		</div>
	)
}
