import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/query-schema')({
	component: Page,
})

const codecApi = [
	{
		description: 'Zod schema: flat params in, groups nested out',
		name: 'QuerySchema(shape)',
		type: 'z.ZodType',
	},
	{
		description: 'Parses with the server rules; throws ZodError',
		name: 'fromSearchParameters(shape, params)',
		type: 'QueryValue<S>',
	},
	{
		description: 'Writes in shape order; skips absent and defaults',
		name: 'toSearchParameters(shape, value)',
		type: 'URLSearchParams',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					QuerySchema & codec
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One shape per list endpoint: the API validates with it, the frontend
					reads and writes the URL with it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">API</h2>
				<PropsTable props={codecApi} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The shape</h2>
				<CodeBlock
					code={`import {
  DateRangeSchema,
  ListSchema,
  MoneyRangeSchema,
  PaginationSchema,
  QuerySchema,
  SearchSchema,
  SortSchema,
  TimezoneSchema,
} from '@turystack/query-dsl'

export const orderQueryShape = {
  status: ListSchema(['pending', 'paid', 'cancelled']),
  amount: MoneyRangeSchema,
  created_at: DateRangeSchema,
  tz: TimezoneSchema,
  search: SearchSchema({ fields: ['number', 'customer_email'] }),
  sort: SortSchema(['created_at', 'amount'], {
    default: [{ direction: 'desc', field: 'created_at' }],
  }),
  pagination: PaginationSchema({ maxLimit: 50 }),
}

export const OrderQuerySchema = QuerySchema(orderQueryShape)
// input params: status, amount, created_at, tz, search, search_in, sort,
//               limit, next_cursor, page, previous_cursor`}
					filename="order-query.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A filter reads the param named by its key. Search and pagination read
					their own params and nest under their key.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { fromSearchParameters } from '@turystack/query-dsl'

fromSearchParameters(
  orderQueryShape,
  'status=!cancelled&amount=>=1000&created_at=>=now-30d/d&tz=America/Sao_Paulo&search=ana*&search_in=customer_email&sort=-amount&page=2',
)
// {
//   status: { operator: 'not_in', values: [ 'cancelled' ] },
//   amount: { operator: 'range', greaterThanOrEqual: 1000 },
//   created_at: { operator: 'range', greaterThanOrEqual: { kind: 'relative', shift: { amount: -30, unit: 'd' }, round: 'd' } },
//   tz: 'America/Sao_Paulo',
//   sort: [ { direction: 'desc', field: 'amount' } ],
//   search: { fields: [ 'customer_email' ], mode: 'starts_with', term: 'ana' },
//   pagination: { limit: 10, mode: 'page', page: 2 }
// }

fromSearchParameters(orderQueryShape, '')
// { status: undefined, amount: undefined, created_at: undefined, tz: 'UTC',
//   sort: [ { direction: 'desc', field: 'created_at' } ], search: undefined,
//   pagination: { limit: 10, mode: 'page', page: 1 } }`}
					filename="parse.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Accepts a string, <code>URLSearchParams</code> or a record.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Parsed value → URL
				</h2>
				<CodeBlock
					code={`import { toSearchParameters } from '@turystack/query-dsl'

toSearchParameters(orderQueryShape, value).toString()
// 'status=%21cancelled&amount=%3E%3D1000&created_at=%3E%3Dnow-30d%2Fd&tz=America%2FSao_Paulo&search=ana*&search_in=customer_email&sort=-amount&page=2'

toSearchParameters(orderQueryShape, { status: { operator: 'not_in', values: ['cancelled'] } }).toString()
// 'status=%21cancelled'

toSearchParameters(orderQueryShape, fromSearchParameters(orderQueryShape, '')).toString()
// ''  (page 1, default limit, default sort and UTC are omitted)

fromSearchParameters(orderQueryShape, toSearchParameters(orderQueryShape, value)) // deep-equals value`}
					filename="serialize.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Plain Zod fields are written with <code>String()</code>: fine for{' '}
					<code>z.string()</code>, <code>PrefixedIdSchema()</code>,{' '}
					<code>z.enum()</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<CodeBlock
					code={`OrderQuerySchema.safeParse({ status: 'refunded' })
// path: [ 'status' ], params: { allowed: [ 'pending', 'paid', 'cancelled' ], code: 'list_invalid_value' }

OrderQuerySchema.safeParse({ page: '2', next_cursor: 'x' })
// path: [ 'page' ], params: { code: 'pagination_mixed_modes' }

fromSearchParameters(orderQueryShape, 'status=paid&status=pending')
// throws ZodError: [{ code: 'invalid_type', path: [ 'status' ],
//   message: 'Invalid input: expected string, received array' }]

QuerySchema({ a: PaginationSchema(), b: CursorPaginationSchema() })
// throws Error: QuerySchema: param "limit" is declared twice

QuerySchema({ pagination: PaginationSchema().optional() })
// throws Error: QuerySchema: "pagination" wraps a group schema (.optional(), .default()…);
//   pass the schema the lib returned

toSearchParameters({ meta: z.object({ a: z.string() }) }, { meta: { a: 'x' } })
// throws Error: toSearchParameters: "meta" holds a structured value but is not a query-dsl schema`}
					filename="errors.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The codec finds lib schemas by instance: a wrapped one (
					<code>.optional()</code>, <code>.meta()</code>) is a plain field.
				</p>
			</div>
		</div>
	)
}
