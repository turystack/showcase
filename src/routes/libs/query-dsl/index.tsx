import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/')({
	component: Page,
})

const filters = [
	{
		description: 'Numbers: >=10;<=50, =42',
		name: 'RangeSchema',
		type: 'Range',
	},
	{
		description: 'Integer cents, same grammar',
		name: 'MoneyRangeSchema',
		type: 'MoneyRange',
	},
	{
		description: 'Days, instants, now-30d, now/M; resolved later',
		name: 'DateRangeSchema',
		type: 'DateRange',
	},
	{
		description: 'IANA zone for dates; UTC when absent',
		name: 'TimezoneSchema',
		type: 'Timezone',
	},
	{
		description: 'Allow-listed values; ! excludes',
		name: 'ListSchema(values)',
		type: 'List<T>',
	},
	{
		description: 'Table ids (usr_…), one prefix or any; ! excludes',
		name: 'IdsSchema(options)',
		type: 'Ids',
	},
	{
		description: 'Array column: any, all:, ! none',
		name: 'TagsSchema(options)',
		type: 'Tags<T>',
	},
	{
		description: 'true / false',
		name: 'BooleanSchema',
		type: 'boolean',
	},
	{
		description: 'search + search_in, with a mode',
		name: 'SearchSchema(options)',
		type: 'Search<F>',
	},
	{
		description: 'JSON:API sort, -field for descending',
		name: 'SortSchema(fields, options)',
		type: 'Sort<F>',
	},
	{
		description: 'page / limit / next_cursor / previous_cursor',
		name: 'PaginationSchema(options)',
		type: 'Pagination',
	},
]

function Page() {
	return (
		<div className="space-y-8">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/query-dsl
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Zod schemas for list query params, one param per filter. The API
					parses with them; the frontend writes the URL with them.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/query-dsl zod',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/query-dsl zod',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/query-dsl zod',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/query-dsl zod',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Schemas</h2>
				<PropsTable props={filters} />
				<p className="text-muted-foreground">
					Range, money, date, list, ids and tags also take <code>empty</code>{' '}
					(IS NULL) and <code>present</code> (IS NOT NULL).
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import {
  ListSchema,
  MoneyRangeSchema,
  PaginationSchema,
  QuerySchema,
  SortSchema,
} from '@turystack/query-dsl'

export const OrderQuerySchema = QuerySchema({
  status: ListSchema(['pending', 'paid', 'cancelled']),
  amount: MoneyRangeSchema,
  sort: SortSchema(['created_at', 'amount'], {
    default: [{ direction: 'desc', field: 'created_at' }],
  }),
  pagination: PaginationSchema({ maxLimit: 50 }),
})

OrderQuerySchema.parse({ status: '!cancelled', amount: '>=1000', page: '2' })
// { status: { operator: 'not_in', values: [ 'cancelled' ] }, amount: { operator: 'range', greaterThanOrEqual: 1000 },
//   sort: [ { direction: 'desc', field: 'created_at' } ],
//   pagination: { limit: 10, mode: 'page', page: 2 } }`}
					filename="order-query.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The URL side of the same shape is on{' '}
					<Link
						className="underline underline-offset-4"
						to="/libs/query-dsl/query-schema"
					>
						QuerySchema & codec
					</Link>
					.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<p className="text-muted-foreground">
					Lib issues are Zod <code>custom</code> issues with an empty message
					and a stable <code>params.code</code> for i18n.
				</p>
			</div>
		</div>
	)
}
