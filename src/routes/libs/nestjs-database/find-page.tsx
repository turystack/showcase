import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/find-page')({
	component: Page,
})

const options = [
	{
		description: 'Scope from context: a predicate or column equalities',
		name: 'where',
		required: false,
		type: 'Where | Partial<Row>',
	},
	{
		description: 'Relations to load, as in findMany',
		name: 'with',
		required: false,
		type: 'With',
	},
	{
		description: 'query-dsl values keyed by column, typed per column',
		name: 'filter',
		required: false,
		type: 'PageFilter',
	},
	{
		description: 'query-dsl Search, its fields mapped to text columns',
		name: 'search',
		required: false,
		type: '{ fields, mode, term }',
	},
	{
		description: 'Sortable columns; the primary key is appended last',
		name: 'sort',
		required: false,
		type: '{ field, direction }[]',
	},
	{
		description: 'Page or cursor, as query-dsl parsed it',
		name: 'pagination',
		required: true,
		type: 'PagePagination | CursorPagination',
	},
	{
		default: "'UTC'",
		description: 'Zone DateRange filters resolve in',
		name: 'timeZone',
		required: false,
		type: 'string',
	},
	{
		default: 'new Date()',
		description: 'Instant relative dates resolve from',
		name: 'now',
		required: false,
		type: 'Date',
	},
	{
		description: 'Includes soft-deleted rows',
		name: 'withDeleted',
		required: false,
		type: 'boolean',
	},
]

const filters = [
	{
		description: 'Bounds; MoneyRange is the same type, in cents',
		name: 'integer · numeric · bigint',
		type: 'Range · MoneyRange',
	},
	{
		description: 'Resolved with now and timeZone',
		name: 'timestamp',
		type: 'DateRange',
	},
	{
		description: 'in / not_in over the column values',
		name: 'text · schema.id · enum · uuid',
		type: 'List · Ids',
	},
	{
		description: 'any (&&), all (@>), none (NOT &&)',
		name: 'text[]',
		type: 'Tags',
	},
	{
		description: 'Equality',
		name: 'boolean',
		type: 'boolean',
	},
	{
		description: 'IS NULL / IS NOT NULL',
		name: 'any column',
		type: 'empty · present',
	},
	{
		description: 'No DateRange: a zone-free day is not an instant',
		name: 'date',
		type: 'empty · present',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					findPage
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One page of a list. query-dsl's parsed values in, its{' '}
					<code className="text-lib">PaginatedResponse</code> out.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="text-muted-foreground">
					The use-case maps each API param to a column, one line per field. The
					controller returns the result as is.
				</p>
				<CodeBlock
					code={`// the API's names → the table's columns; the values are never touched
const COLUMN = {
  amount: 'total_cents',
  created_at: 'created_at',
  customer_email: 'email',
  number: 'number',
} as const

@Injectable()
export class ListOrdersUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  // organization_id: the controller fills it from the profile, never the query
  execute({ organization_id, query }: ListOrdersInput) {
    return this.orderRepository.findPage({
      where: { organization_id }, // throws on undefined: never every tenant
      filter: {
        status: query.status,
        total_cents: query.amount,
        created_at: query.created_at,
      },
      search: query.search && {
        ...query.search,
        fields: query.search.fields.map((field) => COLUMN[field]),
      },
      sort: query.sort.map((term) => ({ ...term, field: COLUMN[term.field] })),
      pagination: query.pagination,
      timeZone: query.tz,
    })
  }
}`}
					filename="list-orders.ts"
					language="ts"
				/>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Filters are typed per column
				</h2>
				<p className="text-muted-foreground">
					A value the column cannot take does not compile.
				</p>
				<PropsTable props={filters} />
				<p className="text-muted-foreground text-sm">
					<code>not_in</code> and tags <code>none</code> keep rows with no
					value.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Search and sort</h2>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>search</code> ORs <code>ILIKE</code> across text columns;{' '}
							<code>%</code>, <code>_</code> and <code>\</code> are escaped
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Modes: <code>contains</code>, <code>starts_with</code>,{' '}
							<code>exact</code> (case-insensitive equality)
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>sort</code> takes any column but JSON and arrays; NULLs sort
							last
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							No sort means the key ascending: creation order with a{' '}
							<code>schema.id</code> key
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Columns of another table:{' '}
							<code>searchCondition(columns, search)</code> from{' '}
							<code>/postgresql</code>, inside an <code>exists</code>
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The response</h2>
				<CodeBlock
					filename="PaginatedResponse"
					language="ts"
					tabs={[
						{
							code: `{
  data: OrderEntity[],
  meta: {
    mode: 'page',
    limit: 20,
    page: 2,
    total_items: 134,
    total_pages: 7,
  },
}`,
							label: 'page',
						},
						{
							code: `{
  data: OrderEntity[],
  meta: {
    mode: 'cursor',
    limit: 20,
    has_more: true,
    next_cursor: 'eyJ2IjoxLCJ0Ijoib3JkZXIiLCJzIjoi…',
    previous_cursor: 'eyJ2IjoxLCJ0Ijoib3JkZXIiLCJzIjoi…',
  },
}`,
							label: 'cursor',
						},
					]}
				/>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<strong>page</strong>: <code>limit</code>/<code>offset</code> plus
							a <code>count(*)</code> of the same predicate
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<strong>cursor</strong>: keyset over the sort plus the key;{' '}
							<code>previous</code> walks back
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>has_more</code> means a next page exists; each cursor is
							absent at its end
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The cursor</h2>
				<p className="text-muted-foreground">
					base64url JSON of the boundary row's sort values, or of its key when
					those are too long. Opaque to the client.
				</p>
				<CodeBlock
					code={`// value cursor: the usual one
{
  version: 1,
  table: 'order',
  signature: 'created_at:desc,order_id:asc', // sort, key appended
  values: ['2026-10-23T14:02:11.482913Z', '0192…'], // boundary values
}

// reference cursor: when the values would pass 4096 characters
{ version: 1, table: 'order', signature: 'note:asc,order_id:asc', reference: '0192…' }`}
					filename="cursor (decoded)"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A <code>timestamp</code> travels as the database's own text, so
					microseconds survive.
				</p>
				<p className="text-muted-foreground text-sm">
					A cursor from another table or column type is a 400{' '}
					<code>database.invalid_cursor</code>; another sort,{' '}
					<code>database.cursor_sort_mismatch</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					Not signed: a forged one only moves the boundary inside the same scope
					and filters.
				</p>
				<p className="text-muted-foreground text-sm">
					Never past query-dsl's <code>maxCursorLength</code>, so every cursor
					issued passes <code>CursorPaginationSchema</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					A reference reads its row's values back by key, under the same{' '}
					<code>where</code> and soft-delete rule as the page.
				</p>
				<p className="text-muted-foreground text-sm">
					It follows the row: if its sort value is edited between pages, rows
					repeat or are skipped. A value cursor does neither.
				</p>
				<p className="text-muted-foreground text-sm">
					Row gone, soft deleted or out of scope:{' '}
					<code>database.cursor_expired</code>, the same answer for all three.
					Restart from page one.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					DynamoDB: cursor only
				</h2>
				<p className="text-muted-foreground">
					<code>mode: 'page'</code> does not compile: a total would cost a walk
					of the partition.
				</p>
				<CodeBlock
					code={`return this.auditEventRepository.findPage({
  partition: profile.organization_id,
  direction: 'desc',
  filter: { occurred_at: query.occurred_at }, // the path's sort key only
  pagination: query.pagination,               // CursorPaginationSchema
  timeZone: query.tz,
})`}
					filename="list-audit-events.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>filter</code> reaches only the sort key of the path read, as a
					key condition.
				</p>
				<p className="text-muted-foreground text-sm">
					The cursor is bound to table, index, order, partition and filter by a
					digest, so a long partition or filter never lengthens it.
				</p>
				<p className="text-muted-foreground text-sm">
					A resume key still past 4096 characters throws when issued, never as a
					cursor the API would refuse.
				</p>
			</div>
		</div>
	)
}
