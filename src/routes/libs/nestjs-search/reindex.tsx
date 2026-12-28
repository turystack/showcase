import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-search/reindex')({
	component: Page,
})

const result = [
	{
		description: 'The adapter that ran it',
		name: 'adapter',
		type: 'string',
	},
	{
		description: 'The version the alias points at now; absent if skipped',
		name: 'version',
		type: 'number | undefined',
	},
	{
		description: 'The version before; absent on the first',
		name: 'previous',
		type: 'number',
	},
	{
		description: 'Documents loaded into the new version',
		name: 'documents',
		type: 'number',
	},
	{
		description: 'Source copies a live write had already replaced',
		name: 'superseded',
		type: 'number | undefined',
	},
	{
		description: 'Old versions deleted (dropOld)',
		name: 'dropped',
		type: 'number[]',
	},
	{
		description: 'true when nothing to rebuild (PostgreSQL)',
		name: 'skipped',
		type: 'boolean',
	},
]

const pending = [
	{
		description: 'Live version written · pending version written too',
		name: 'index / bulk upsert',
		type: 'dual write',
	},
	{
		description: 'Live version deleted · tombstone in pending version',
		name: 'remove',
		type: 'tombstone',
	},
	{
		description: 'Create-only: a live copy or tombstone wins',
		name: 'reindex load',
		type: 'superseded',
	},
]

const writes = [
	{
		description: 'PostgreSQL no-op · engine _bulk via alias',
		name: 'index(index, document)',
		type: 'Promise<void>',
	},
	{
		description: 'PostgreSQL no-op · engine _bulk delete',
		name: 'remove(index, id)',
		type: 'Promise<void>',
	},
	{
		description: 'PostgreSQL no-op · one _bulk, in order',
		name: 'bulk(index, operations)',
		type: 'Promise<void>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Reindex
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A mapping change never edits the live index (SRC-4).
					SearchService.reindex builds a new version and swaps the alias.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					SearchService.reindex
				</h2>
				<CodeBlock
					code={`async function* batchesFromTheSource() {
  // read the source in pages, e.g. by query-dsl cursor
  yield products
}

const result = await this.searchService.reindex(productIndex, batchesFromTheSource(), {
  dropOld: false,
})
// { adapter: 'opensearch', version: 2, previous: 1, documents: 1200,
//   superseded: 3, dropped: [], skipped: false }`}
					filename="reindex-products.ts"
					language="ts"
				/>
				<ol className="list-decimal space-y-2 pl-5 text-muted-foreground">
					<li>Creates name-v(n+1) and marks it pending (name-pending).</li>
					<li>Waits pendingCacheMilliseconds so every writer sees the mark.</li>
					<li>Loads the batches, create-only.</li>
					<li>Purges tombstones, swaps the alias, drops the mark.</li>
				</ol>
				<p className="text-muted-foreground text-sm">
					It is a method, not a CLI command: call it from a script or a worker
					that reads the source.
				</p>
				<PropsTable props={result} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Live writes during a reindex
				</h2>
				<p className="text-muted-foreground">
					Writers keep running on every process. The pending mark is
					engine-side, so none of their writes is lost.
				</p>
				<PropsTable props={pending} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Rules</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li>The first reindex creates v1; writes before it fail.</li>
					<li>A second reindex meanwhile: search.reindex_in_progress.</li>
					<li>Tombstones never match a query, total or facet.</li>
					<li>A failed load drops the new version and the mark.</li>
					<li>The old version stays for a rollback, unless dropOld.</li>
					<li>PostgreSQL: skipped, the source is not read.</li>
					<li>Memory: the same steps and marks, in process.</li>
				</ul>
				<p className="text-muted-foreground text-sm">
					On PostgreSQL a mapping change is a migration: dropSearchIndexSql,
					then searchIndexSql.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Writes</h2>
				<PropsTable props={writes} />
				<p className="text-muted-foreground text-sm">
					On an engine, a refused item throws SearchBulkError (from the engine's
					entry point) with each key, error type and the engine's reason.
				</p>
			</div>
		</div>
	)
}
