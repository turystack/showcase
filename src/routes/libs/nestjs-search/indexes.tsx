import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-search/indexes')({
	component: Page,
})

const definition = [
	{
		description: 'Zod object: the indexed document',
		name: 'schema',
		required: true,
		type: 'z.ZodObject',
	},
	{
		description: 'The column that scopes every query and write',
		name: 'tenant',
		required: true,
		type: 'string',
	},
	{
		description: 'How each column is searched, filtered or faceted',
		name: 'fields',
		required: true,
		type: 'Record<string, SearchFieldDefinition>',
	},
	{
		description: 'Analyzer of the text fields',
		name: 'language',
		required: true,
		type: "'pt-br' | 'simple'",
	},
	{
		default: '<name>_id',
		description: 'The document key',
		name: 'id',
		type: 'string',
	},
]

const fieldTypes = [
	{
		description: 'Searched; boost weighs it against the others',
		name: 'text',
		type: '{ type, boost? }',
	},
	{
		description: 'Filter with List · sort · facet',
		name: 'keyword',
		type: 'string',
	},
	{
		description: 'Filter with Range · sort',
		name: 'number',
		type: 'number',
	},
	{
		description: 'Filter with DateRange · sort',
		name: 'date',
		type: 'Date | string',
	},
	{
		description: 'Filter with a boolean · sort',
		name: 'boolean',
		type: 'boolean',
	},
]

const sql = [
	{
		description: 'Extensions; both are on RDS',
		name: 'unaccent · pg_trgm',
		type: 'extension',
	},
	{
		description: 'An immutable unaccent, for generated columns',
		name: 'turystack_search_unaccent',
		type: 'function',
	},
	{
		description: 'Text fields weighted by boost',
		name: 'search_document',
		type: 'tsvector',
	},
	{
		description: 'Unaccented text, for typo matching',
		name: 'search_text',
		type: 'text',
	},
	{
		description: 'Term and trigram lookups',
		name: 'two GIN indexes',
		type: 'index',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Indexes
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					An index lives in the domain that owns the data, like an event. Every
					rule is checked at declaration, so a mistake fails the boot.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">defineIndex</h2>
				<CodeBlock
					code={`import { defineIndex } from '@turystack/nestjs-search'
import { z } from 'zod'

export const productDocument = z.object({
  brand: z.string(),
  created_at: z.date(),
  description: z.string().nullable(),
  name: z.string(),
  organization_id: z.string(),
  price_cents: z.number(),
  product_id: z.string(),
  status: z.string(),
})

export const productIndex = defineIndex('product', {
  schema: productDocument,
  tenant: 'organization_id',
  fields: {
    name: { type: 'text', boost: 3 },
    description: 'text',
    brand: 'keyword',
    status: 'keyword',
    price_cents: 'number',
    created_at: 'date',
  },
  language: 'pt-br',
})`}
					filename="domains/catalog/src/search/product.index.ts"
					language="ts"
				/>
				<PropsTable props={definition} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Field types</h2>
				<PropsTable props={fieldTypes} />
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li>The name is lower snake_case: it is also the table.</li>
					<li>The tenant is never a field: it comes from the token only.</li>
					<li>An index needs at least one text field.</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					PostgreSQL migration
				</h2>
				<p className="text-muted-foreground">
					On PostgreSQL the index is two generated columns on the table.
					searchIndexSql returns the statements for a custom migration.
				</p>
				<CodeBlock
					code={`import { searchIndexSql } from '@turystack/nestjs-search/postgres'

searchIndexSql(productIndex).join(';\\n--> statement-breakpoint\\n')`}
					filename="migration.ts"
					language="ts"
				/>
				<PropsTable props={sql} />
				<p className="text-muted-foreground text-sm">
					A field change is a new migration: dropSearchIndexSql, then
					searchIndexSql. The CLI writes this step for you:
				</p>
				<CodeBlock
					code="pnpm --filter @acme/catalog database:search-index product"
					language="bash"
				/>
			</div>
		</div>
	)
}
