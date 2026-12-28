import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-search/')({
	component: Page,
})

const features = [
	'One contract: PostgreSQL, OpenSearch, Elasticsearch, memory',
	'Indexes declared in the domain, checked at boot',
	'Every query and write scoped by a required tenant',
	'Filters, sort and pagination from @turystack/query-dsl',
	'Disjunctive facets on keyword fields',
	'Several indexes in one query, merged by score',
	'Reindex into a new version behind an alias',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-search
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Full-text search behind one contract. PostgreSQL is the default: no
					new service, the index lives on the domain's own table.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-search',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-search',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-search',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-search',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					In a Turystack repository, the CLI writes the index, its test and the
					registration.
				</p>
				<CodeBlock
					code="turystack add search-index catalog product"
					language="bash"
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { defineIndex, SearchModule } from '@turystack/nestjs-search'

export const productIndex = defineIndex('product', {
  schema: productDocument,
  tenant: 'organization_id',
  fields: {
    name: { type: 'text', boost: 3 },
    description: 'text',
    brand: 'keyword',
  },
  language: 'pt-br',
})

@Module({
  imports: [
    SearchModule.register((config) => ({
      adapter: 'postgres',
      postgres: { url: config.get('DATABASE_URL') },
      indexes: [productIndex],
    })),
  ],
})
export class AppModule {}

const page = await this.searchService.query(productIndex, {
  tenant: scope.organization_id,
  search: query.search,
  facets: ['brand'],
})`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
