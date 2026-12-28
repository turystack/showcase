import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/pagination-schema')({
	component: Page,
})

const paginationOptions = [
	{
		default: '10',
		description: 'limit when the client sends none',
		name: 'defaultLimit',
		type: 'number',
	},
	{
		default: '100',
		description: 'Largest limit the endpoint serves',
		name: 'maxLimit',
		type: 'number',
	},
]

const factories = [
	{
		description: 'page or cursor, never both; starts in page mode',
		name: 'PaginationSchema',
		type: 'PagePagination | Required<CursorPagination>',
	},
	{
		description: 'page and limit only',
		name: 'PagePaginationSchema',
		type: 'PagePagination',
	},
	{
		description: 'First page has no cursor (DynamoDB, worker scans)',
		name: 'CursorPaginationSchema',
		type: 'CursorPagination',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Pagination
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Three factories with per-endpoint limits. Each reads several params
					and returns one object discriminated on <code>mode</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Factories</h2>
				<PropsTable props={factories} />
				<CodeBlock
					code={`const PaginationSchema: (options?: PaginationOptions) => z.ZodPipe<z.ZodObject<{ … }>, …>
const PagePaginationSchema: (options?: PaginationOptions) => z.ZodPipe<z.ZodObject<{ … }>, …>
const CursorPaginationSchema: (options?: PaginationOptions) => z.ZodPipe<z.ZodObject<{ … }>, …>

type PaginationOptions = { defaultLimit?: number; maxLimit?: number }`}
					filename="pagination.d.ts"
					language="ts"
				/>
				<PropsTable props={paginationOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?page=2&limit=25           page mode; trimmed, then digits only
?page=%20                  blank is absent: the default applies
?next_cursor=abc           cursor mode, page after the cursor
?previous_cursor=abc       cursor mode, page before the cursor
(absent)                   page 1, defaultLimit`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import {
  CursorPaginationSchema,
  PagePaginationSchema,
  PaginationSchema,
} from '@turystack/query-dsl'

const pagination = PaginationSchema()

pagination.parse({})                                // { limit: 10, mode: 'page', page: 1 }
pagination.parse({ page: '2', limit: '25' })        // { limit: 25, mode: 'page', page: 2 }
pagination.parse({ next_cursor: 'abc' })
// { limit: 10, mode: 'cursor', cursor: { direction: 'next', value: 'abc' } }
pagination.parse({ previous_cursor: 'abc', limit: '20' })
// { limit: 20, mode: 'cursor', cursor: { direction: 'previous', value: 'abc' } }
pagination.parse({ next_cursor: '' })               // { limit: 10, mode: 'page', page: 1 }

CursorPaginationSchema().parse({})                  // { limit: 10, mode: 'cursor' }
PagePaginationSchema({ maxLimit: 50 }).parse({ page: '3' })
// { limit: 10, mode: 'page', page: 3 }`}
					filename="example.ts"
					language="ts"
				/>
				<CodeBlock
					code={`type PagePagination = { mode: 'page'; page: number; limit: number }

type CursorPagination = {
  mode: 'cursor'
  limit: number
  cursor?: { direction: 'next' | 'previous'; value: string }
}`}
					filename="pagination.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`pagination.parse({ page: '2', next_cursor: 'abc' })
// path: [ 'page' ], params: { code: 'pagination_mixed_modes' }

pagination.parse({ next_cursor: 'a', previous_cursor: 'b' })
// path: [ 'previous_cursor' ], params: { code: 'pagination_conflicting_cursors' }

pagination.parse({ next_cursor: 'a'.repeat(4097) })
// path: [ 'next_cursor' ], params: { code: 'pagination_cursor_too_long', max: 4096 }

pagination.parse({ limit: '9'.repeat(33) })
// path: [ 'limit' ], params: { code: 'pagination_integer_too_long', max: 32 }

pagination.parse({ page: '1e3' })   // also '0x10', '2.5', '-1', 2.5
// path: [ 'page' ], params: { code: 'pagination_integer_invalid' }

// native Zod issues on limit / page:
pagination.parse({ limit: '500' })  // { code: 'too_big', path: [ 'limit' ] }
pagination.parse({ limit: '0' })    // { code: 'too_small', path: [ 'limit' ] }

PaginationSchema({ defaultLimit: 0 })
// throws Error: Pagination: defaultLimit (0) must be between 1 and maxLimit (100)`}
					filename="errors.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					<code>page</code> is capped at{' '}
					<code>floor(MAX_SAFE_INTEGER / maxLimit)</code>: 90071992547409 with
					the default limits. Cursors stay untrimmed, as sent.
				</p>
				<p className="text-muted-foreground">
					Both caps are exported: <code>maxIntegerParameterLength</code> (32)
					and <code>maxCursorLength</code> (4096), which nestjs-database's{' '}
					<code>findPage</code> never exceeds.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Response envelope
				</h2>
				<CodeBlock
					code={`import { PaginatedResponseSchema } from '@turystack/query-dsl'
import z from 'zod'

const OrderListSchema = PaginatedResponseSchema(z.object({ order_id: z.string() }))

OrderListSchema.parse({
  data: [{ order_id: 'o1' }],
  meta: { mode: 'page', page: 1, limit: 10, total_items: 1, total_pages: 1 },
})
// { data: [ { order_id: 'o1' } ], meta: { limit: 10, page: 1, total_items: 1, total_pages: 1, mode: 'page' } }

OrderListSchema.parse({
  data: [{ order_id: 'o1' }],
  meta: { mode: 'cursor', limit: 10, next_cursor: 'b2', previous_cursor: 'a1' },
})
// { data: [ { order_id: 'o1' } ], meta: { has_more: false, limit: 10, next_cursor: 'b2', previous_cursor: 'a1', mode: 'cursor' } }`}
					filename="response.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Single-mode envelopes: <code>PagePaginatedResponseSchema</code> and{' '}
					<code>CursorPaginatedResponseSchema</code>, plus their meta schemas.
				</p>
			</div>
		</div>
	)
}
