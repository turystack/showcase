import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-search/querying')({
	component: Page,
})

const query = [
	{
		description: "From the token's scope, never the body",
		name: 'tenant',
		required: true,
		type: 'string',
	},
	{
		description: 'The term, or a query-dsl Search',
		name: 'search',
		type: 'SearchTerm',
	},
	{
		description: 'query-dsl values per declared field',
		name: 'filters',
		type: 'SearchFilters',
	},
	{
		description: 'Then relevance, then the key',
		name: 'sort',
		type: 'Sort',
	},
	{
		default: 'page 1 of 10',
		description: 'Page or cursor; limit ≤ maxLimit (100)',
		name: 'pagination',
		type: 'Pagination',
	},
	{
		description: 'Keyword fields to count',
		name: 'facets',
		type: 'string[]',
	},
	{
		default: '20',
		description: 'Most buckets per facet',
		name: 'facetLimit',
		type: 'number',
	},
]

const terms = [
	{
		description: 'Every word must match',
		name: 'red shoes',
		type: 'and',
	},
	{
		description: 'Either word',
		name: 'red or blue',
		type: 'or',
	},
	{
		description: 'Without the word',
		name: 'shoes -kids',
		type: 'not',
	},
	{
		description: 'The words in order',
		name: '"running shoes"',
		type: 'phrase',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Querying
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A query takes the list's own query-dsl schemas and answers its
					PaginatedResponse. The frontend does not change.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">query</h2>
				<CodeBlock
					code={`const page = await this.searchService.query(productIndex, {
  tenant: scope.organization_id,
  search: query.search,
  filters: { brand: query.brand, price_cents: query.price },
  sort: query.sort,
  pagination: query.pagination,
  facets: ['brand'],
})
// { data, meta, facets: { brand: [{ value, count }] } }`}
					filename="search-products.ts"
					language="ts"
				/>
				<PropsTable props={query} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The term</h2>
				<PropsTable props={terms} />
				<p className="text-muted-foreground text-sm">
					Accents are ignored. A typo match ranks after every full-text match.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sort and cursor</h2>
				<p className="text-muted-foreground">
					Order is sort, then relevance, then the key; NULLs last. A cursor
					resumes after the last hit and is refused on another query.
				</p>
				<CodeBlock
					code={`const first = await this.searchService.query(productIndex, {
  tenant,
  search: 'shoes',
  sort: [{ field: 'price_cents', direction: 'asc' }],
  pagination: { mode: 'cursor', limit: 20 },
})

const next = await this.searchService.query(productIndex, {
  tenant,
  search: 'shoes',
  sort: [{ field: 'price_cents', direction: 'asc' }],
  pagination: {
    mode: 'cursor',
    limit: 20,
    cursor: { direction: 'next', value: first.meta.next_cursor },
  },
})`}
					filename="cursor.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Facets</h2>
				<p className="text-muted-foreground">
					Facets are disjunctive: a field's counts apply every filter but its
					own, so picking one brand still shows the others.
				</p>
				<CodeBlock
					code={`await this.searchService.query(productIndex, {
  tenant,
  filters: {
    brand: { operator: 'in', values: ['acme'] },
    status: { operator: 'in', values: ['active'] },
  },
  facets: ['brand', 'status'],
})
// facets.brand  → counts with status=active only
// facets.status → counts with brand=acme only`}
					filename="facets.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">queryMany</h2>
				<p className="text-muted-foreground">
					One term over several indexes, merged by score; ties go to the index
					name, then the key. Filters and facets stay per index.
				</p>
				<CodeBlock
					code={`const page = await this.searchService.queryMany([productIndex, customerIndex], {
  tenant: scope.organization_id,
  search: query.search,
  pagination: query.pagination,
})
// data: [{ index: 'product', document }, …]`}
					filename="search-everything.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					PostgreSQL reads n × limit rows per index for page n: prefer cursors.
				</p>
			</div>
		</div>
	)
}
