import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-search/adapters')({
	component: Page,
})

const options = [
	{
		description: 'postgres · opensearch · elasticsearch · memory',
		name: 'adapter',
		required: true,
		type: 'SearchAdapterName',
	},
	{
		description: 'Every index the app queries',
		name: 'indexes',
		required: true,
		type: 'SearchIndex[]',
	},
	{
		default: '{ threshold: 0.6 }',
		description: 'Typo match; false turns it off',
		name: 'fuzzy',
		type: 'object | false',
	},
]

const postgres = [
	{
		description: 'Its own pool, or an existing pg Pool',
		name: 'url · client',
		required: true,
		type: 'string · Pool',
	},
	{
		default: 'public',
		description: 'Schema of the tables',
		name: 'schema',
		type: 'string',
	},
	{
		default: 'index name',
		description: 'Table per index',
		name: 'tables',
		type: 'Record<string, string>',
	},
	{
		default: 'public',
		description: 'Schema of unaccent',
		name: 'unaccentSchema',
		type: 'string',
	},
]

const engine = [
	{
		description: 'Cluster endpoint',
		name: 'node',
		required: true,
		type: 'string',
	},
	{
		description: 'SigV4: region, credentials; OpenSearch only',
		name: 'aws',
		type: 'object',
	},
	{
		description: 'apiKey, or username and password; Elasticsearch',
		name: 'auth',
		type: 'object',
	},
	{
		default: "''",
		description: 'Prepended to aliases and indexes',
		name: 'indexPrefix',
		type: 'string',
	},
	{
		default: "'false'",
		description: 'Bulk refresh: false, true, wait_for',
		name: 'refresh',
		type: 'string',
	},
	{
		default: '10000',
		description: 'Per request',
		name: 'timeoutMilliseconds',
		type: 'number',
	},
]

const compared = [
	[
		'Output',
		'same query, page and facets',
		'same',
	],
	[
		'Ranking',
		'ts_rank_cd, weights by boost',
		'BM25, boost per field',
	],
	[
		'Typos',
		'pg_trgm, after full-text hits',
		'fuzziness AUTO, after exact hits',
	],
	[
		'Volume',
		'good to millions of rows per tenant',
		'built for it',
	],
	[
		'Writes',
		'generated column, same transaction',
		'a worker, eventual',
	],
	[
		'Infra',
		'the database you have',
		'one domain per stage',
	],
]

const errors = [
	{
		description: 'No tenant on a query or write · 403',
		name: 'search.tenant_required',
		type: 'SearchTenantRequiredError',
	},
	{
		description: 'Undeclared field, wrong shape, foreign cursor · 400',
		name: 'search.invalid_query',
		type: 'SearchInvalidQueryError',
	},
	{
		description: 'Not registered, no migration, or no reindex yet · 500',
		name: 'search.index_missing',
		type: 'SearchIndexMissingError',
	},
	{
		description: 'Another reindex of the index is running · 409',
		name: 'search.reindex_in_progress',
		type: 'SearchReindexInProgressError',
	},
	{
		description: 'HTTP engine unreachable, 401/403, 429, 5xx · 503',
		name: 'search.unavailable',
		type: 'SearchUnavailableError',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Adapters
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Register once, in the app root. Switching engines changes the adapter
					and a reindex, never a query or a screen.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">SearchModule</h2>
				<CodeBlock
					code={`SearchModule.register((config) => ({
  adapter: 'postgres',
  postgres: { url: config.get('DATABASE_URL') },
  indexes: [productIndex, customerIndex],
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					postgres — the default
				</h2>
				<p className="text-muted-foreground">
					tsvector and pg_trgm on the domain's table. Same output as an engine,
					not the same relevance: no BM25.
				</p>
				<div className="overflow-x-auto">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-border border-b text-left text-muted-foreground text-xs uppercase">
								<th className="py-2 pr-4 font-medium" />
								<th className="py-2 pr-4 font-medium">PostgreSQL</th>
								<th className="py-2 font-medium">OpenSearch · Elastic</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border">
							{compared.map(([row, pg, engineCell]) => (
								<tr key={row}>
									<td className="py-2 pr-4 font-medium">{row}</td>
									<td className="py-2 pr-4 text-muted-foreground">{pg}</td>
									<td className="py-2 text-muted-foreground">{engineCell}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<PropsTable props={postgres} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">memory</h2>
				<p className="text-muted-foreground">
					PostgreSQL's semantics in process, for unit tests: same unaccent,
					stopwords, stemmer and facets.
				</p>
				<CodeBlock
					code={`import { SearchService } from '@turystack/nestjs-search'
import { createMemorySearchAdapter } from '@turystack/nestjs-search/memory'

const search = new SearchService(createMemorySearchAdapter(), {
  indexes: [productIndex],
})
// Created by its first reindex, as on an engine; writes before it fail.
await search.reindex(productIndex, [[product]])
await search.index(productIndex, { ...product, name: 'Renamed' })`}
					filename="product.index.test.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					opensearch · elasticsearch
				</h2>
				<p className="text-muted-foreground">
					REST over fetch, one shared translator. OpenSearch signs with SigV4,
					which needs @smithy/signature-v4.
				</p>
				<CodeBlock
					code={`SearchModule.register((config) => ({
  adapter: 'opensearch',
  opensearch: {
    node: config.get('OPENSEARCH_NODE'),
    aws: { region: config.get('AWS_REGION'), credentials: fromNodeProviderChain() },
    indexPrefix: 'dev-',
  },
  indexes: [productIndex],
}))

SearchModule.register((config) => ({
  adapter: 'elasticsearch',
  elasticsearch: {
    node: config.get('ELASTICSEARCH_NODE'),
    auth: { apiKey: config.get('ELASTICSEARCH_API_KEY') },
  },
  indexes: [productIndex],
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={engine} />
				<p className="text-muted-foreground text-sm">
					On an engine, index, remove and bulk run in a worker, never the
					request (SRC-3).
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<PropsTable props={errors} />
			</div>
		</div>
	)
}
