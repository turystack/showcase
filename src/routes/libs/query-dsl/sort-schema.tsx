import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/sort-schema')({
	component: Page,
})

const sortOptions = [
	{
		default: '[]',
		description: 'Order applied when sort is absent',
		name: 'default',
		type: 'readonly SortTerm<F>[]',
	},
	{
		default: '3',
		description: 'Most terms one request may carry',
		name: 'max',
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					SortSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The JSON:API <code>sort</code> param: comma-separated fields,{' '}
					<code>-</code> for descending, limited to an allow-list.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<CodeBlock
					code={`const SortSchema: <const F extends string>(
  fields: readonly [F, ...F[]],
  options?: { default?: readonly SortTerm<F>[]; max?: number },
) => z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<Sort<F>, string | undefined>>`}
					filename="sort.d.ts"
					language="ts"
				/>
				<PropsTable props={sortOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?sort=-total,created_at   total desc, then created_at asc
(absent)                  options.default`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { SortSchema } from '@turystack/query-dsl'

const OrderSortSchema = SortSchema(['created_at', 'total'], {
  default: [{ direction: 'desc', field: 'created_at' }],
})

OrderSortSchema.parse(undefined)
// [ { direction: 'desc', field: 'created_at' } ]
OrderSortSchema.parse('-total,created_at')
// [ { direction: 'desc', field: 'total' }, { direction: 'asc', field: 'created_at' } ]
OrderSortSchema.parse('total,total')
// [ { direction: 'asc', field: 'total' } ]

SortSchema(['name']).parse(undefined) // []

type SortDirection = 'asc' | 'desc'
type Sort<F extends string> = { direction: SortDirection; field: F }[]`}
					filename="example.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The database layer appends the primary key as the last tie-breaker;
					the lib does not.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`OrderSortSchema.parse('password')
// params: { allowed: [ 'created_at', 'total' ], code: 'sort_invalid_field' }

OrderSortSchema.parse('total,-total')
// params: { code: 'sort_conflicting_direction' }

SortSchema(['created_at', 'total'], { max: 1 }).parse('total,created_at')
// params: { code: 'sort_too_many_fields', max: 1 }

OrderSortSchema.parse('total,'.repeat(10))
// params: { code: 'sort_too_long', max: 36 } — twice '-created_at,-total'`}
					filename="errors.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Helpers</h2>
				<CodeBlock
					code={`import { sortToQuery } from '@turystack/query-dsl'

sortToQuery([
  { direction: 'desc', field: 'created_at' },
  { direction: 'asc', field: 'total' },
]) // '-created_at,total'`}
					filename="helpers.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
