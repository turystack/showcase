import { createFileRoute } from '@tanstack/react-router'
import { Pagination } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/pagination/pagination.types.ts`.
 * `PaginationProps` is a discriminated union on `mode`, so the two tables below
 * are two separate shapes — not one table with optional halves.
 */
const offsetProps = [
	{
		description: 'Selects the page-based shape. Nothing else is accepted.',
		name: 'mode',
		required: true,
		type: '"offset"',
	},
	{
		description: 'The current page, one-based.',
		name: 'page',
		required: true,
		type: 'number',
	},
	{
		description: 'Items per page; drives the page count and the selector.',
		name: 'rowsPerPage',
		required: true,
		type: 'number',
	},
	{
		default: '[10, 20, 50, 100]',
		description: 'Page sizes offered by the selector.',
		name: 'rowsPerPageOptions',
		type: 'number[]',
	},
	{
		description: 'Total items across all pages; 0 shows “0-0 of 0”.',
		name: 'total',
		required: true,
		type: 'number',
	},
	{
		description: 'Fires with the requested page.',
		name: 'onPageChange',
		required: true,
		type: '(page: number) => void',
	},
	{
		description: 'Fires alone with the new size; go to page 1 with it.',
		name: 'onRowsPerPageChange',
		required: true,
		type: '(rowsPerPage: number) => void',
	},
]

const cursorProps = [
	{
		description: 'Selects the prev/next shape, for keyset or API-driven lists.',
		name: 'mode',
		required: true,
		type: '"cursor"',
	},
	{
		description: 'Items on a page. Only used as the selector value.',
		name: 'rowsPerPage',
		required: true,
		type: 'number',
	},
	{
		default: '[10, 20, 50, 100]',
		description: 'Page sizes offered by the selector.',
		name: 'rowsPerPageOptions',
		type: 'number[]',
	},
	{
		default: 'undefined',
		description: 'Enables previous. Falsy: inert, says first page.',
		name: 'hasPreviousPage',
		type: 'boolean',
	},
	{
		default: 'undefined',
		description: 'Enables next. Falsy: inert, says last page.',
		name: 'hasNextPage',
		type: 'boolean',
	},
	{
		description: 'Fires when the previous arrow is pressed.',
		name: 'onPreviousPage',
		type: '() => void',
	},
	{
		description: 'Fires when the next arrow is pressed.',
		name: 'onNextPage',
		type: '() => void',
	},
	{
		description: 'Fires with the new page size; omit to hide the control.',
		name: 'onRowsPerPageChange',
		type: '(rowsPerPage: number) => void',
	},
]

const loadMoreProps = [
	{
		description: 'Selects the append shape: one button, no total.',
		name: 'mode',
		required: true,
		type: '"load-more"',
	},
	{
		description: 'False keeps the button, inert, saying all is loaded.',
		name: 'hasMore',
		required: true,
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'A page is in flight: spinner, blocked, keeps focus.',
		name: 'loading',
		type: 'boolean',
	},
	{
		description: 'Fires to fetch and append the next page.',
		name: 'onLoadMore',
		required: true,
		type: '() => void',
	},
]

const usageCode = `import { Pagination } from '@turystack/react-ui'
import { useState } from 'react'

// Offset — you know the total, so you can show page numbers
const [page, setPage] = useState(1)
const [rows, setRows] = useState(20)

<Pagination
  mode="offset"
  onPageChange={setPage}
  onRowsPerPageChange={(next) => {
    setRows(next) // one event: start over from page 1 yourself
    setPage(1)
  }}
  page={page}
  rowsPerPage={rows}
  rowsPerPageOptions={[10, 25, 50]}
  total={248}
/>

// Cursor — no total, so only prev/next
<Pagination
  hasNextPage={Boolean(data.endCursor)}
  hasPreviousPage={Boolean(data.startCursor)}
  mode="cursor"
  onNextPage={() => fetchAfter(data.endCursor)}
  onPreviousPage={() => fetchBefore(data.startCursor)}
  onRowsPerPageChange={setRows}
  rowsPerPage={rows}
/>

// Cursor without the selector — the whole control is dropped
<Pagination
  hasNextPage
  mode="cursor"
  onNextPage={loadMore}
  rowsPerPage={20}
/>

// Load more — a cursor list that appends (feed, notifications)
const { fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery(…)

<Pagination
  hasMore={hasNextPage}
  loading={isFetchingNextPage}
  mode="load-more"
  onLoadMore={fetchNextPage}
/>`

function OffsetExample({ total }: { total: number }) {
	const [page, setPage] = useState(1)
	const [rows, setRows] = useState(20)

	const pages = Math.max(1, Math.ceil(total / rows))

	return (
		<div className="w-full space-y-3">
			<Pagination
				mode="offset"
				onPageChange={setPage}
				onRowsPerPageChange={(next) => {
					setRows(next)
					setPage(1)
				}}
				page={page}
				rowsPerPage={rows}
				total={total}
			/>
			<p className="text-center text-muted-foreground text-xs">
				page <code className="text-foreground">{page}</code> of{' '}
				<code className="text-foreground">{pages}</code> ·{' '}
				<code className="text-foreground">{rows}</code> rows ·{' '}
				<code className="text-foreground">{total}</code> items
			</p>
		</div>
	)
}

function RowsPerPageOptionsExample() {
	const [page, setPage] = useState(1)
	const [rows, setRows] = useState(25)

	return (
		<div className="w-full space-y-3">
			<Pagination
				mode="offset"
				onPageChange={setPage}
				onRowsPerPageChange={(next) => {
					setRows(next)
					setPage(1)
				}}
				page={page}
				rowsPerPage={rows}
				rowsPerPageOptions={[
					25,
					50,
					75,
				]}
				total={300}
			/>
			<p className="text-center text-muted-foreground text-xs">
				rowsPerPageOptions=
				<code className="text-foreground">[25, 50, 75]</code> · page{' '}
				<code className="text-foreground">{page}</code> ·{' '}
				<code className="text-foreground">{rows}</code> rows
			</p>
		</div>
	)
}

function CursorExample() {
	const [cursor, setCursor] = useState(0)
	const [rows, setRows] = useState(20)

	const lastCursor = 3

	return (
		<div className="w-full space-y-3">
			<Pagination
				hasNextPage={cursor < lastCursor}
				hasPreviousPage={cursor > 0}
				mode="cursor"
				onNextPage={() => setCursor((c) => c + 1)}
				onPreviousPage={() => setCursor((c) => c - 1)}
				onRowsPerPageChange={setRows}
				rowsPerPage={rows}
			/>
			<p className="text-center text-muted-foreground text-xs">
				batch <code className="text-foreground">{cursor + 1}</code> ·{' '}
				<code className="text-foreground">{rows}</code> rows · next{' '}
				{cursor < lastCursor ? 'available' : 'exhausted'}
			</p>
		</div>
	)
}

function NarrowExample() {
	const [page, setPage] = useState(4)
	const [rows, setRows] = useState(10)

	return (
		<div className="flex w-full flex-wrap items-start justify-center gap-6">
			<div className="w-full max-w-[20rem] rounded-lg border p-3">
				<p className="mb-2 text-muted-foreground text-xs">
					20rem — a phone column
				</p>
				<Pagination
					mode="offset"
					onPageChange={setPage}
					onRowsPerPageChange={(next) => {
						setRows(next)
						setPage(1)
					}}
					page={page}
					rowsPerPage={rows}
					total={248}
				/>
			</div>
			<div className="w-full max-w-[13rem] rounded-lg border p-3">
				<p className="mb-2 text-muted-foreground text-xs">
					13rem — a side panel
				</p>
				<Pagination
					mode="offset"
					onPageChange={setPage}
					onRowsPerPageChange={(next) => {
						setRows(next)
						setPage(1)
					}}
					page={page}
					rowsPerPage={rows}
					total={248}
				/>
			</div>
		</div>
	)
}

function CursorWithoutSelector() {
	const [cursor, setCursor] = useState(0)

	return (
		<div className="w-full">
			<Pagination
				hasNextPage={cursor < 2}
				hasPreviousPage={cursor > 0}
				mode="cursor"
				onNextPage={() => setCursor((c) => c + 1)}
				onPreviousPage={() => setCursor((c) => c - 1)}
				rowsPerPage={20}
			/>
		</div>
	)
}

const feed = [
	'Order #1042 shipped',
	'Invoice INV-88 paid',
	'New member: Ana Souza',
	'Order #1043 placed',
	'Refund #77 approved',
	'Plan renewed',
	'Order #1044 placed',
	'Export finished',
	'Role changed: Bruno',
]

function LoadMoreExample() {
	const [shown, setShown] = useState(3)
	const [loading, setLoading] = useState(false)

	const hasMore = shown < feed.length

	function loadMore() {
		setLoading(true)
		setTimeout(() => {
			setShown((count) => count + 3)
			setLoading(false)
		}, 800)
	}

	return (
		<div className="w-full max-w-sm space-y-3">
			<ul className="divide-y rounded-lg border text-sm">
				{feed.slice(0, shown).map((entry) => (
					<li
						className="px-3 py-2"
						key={entry}
					>
						{entry}
					</li>
				))}
			</ul>
			<Pagination
				hasMore={hasMore}
				loading={loading}
				mode="load-more"
				onLoadMore={loadMore}
			/>
		</div>
	)
}

function LoadMoreStates() {
	return (
		<div className="flex w-full flex-col gap-4">
			<Pagination
				hasMore
				loading
				mode="load-more"
				onLoadMore={() => undefined}
			/>
			<Pagination
				hasMore={false}
				mode="load-more"
				onLoadMore={() => undefined}
			/>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Navigation
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Pagination
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					One component, three shapes: offset draws page numbers, cursor only
					moves, load-more appends.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						mode
					</code>{' '}
					picks the shape; offset and cursor share only{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						rowsPerPage
					</code>{' '}
					and{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						rowsPerPageOptions
					</code>
					; load-more takes neither.
				</p>
				<h3 className="font-medium text-sm">mode="offset"</h3>
				<PropsTable props={offsetProps} />
				<h3 className="font-medium text-sm">mode="cursor"</h3>
				<PropsTable props={cursorProps} />
				<h3 className="font-medium text-sm">mode="load-more"</h3>
				<PropsTable props={loadMoreProps} />
			</section>

			<SlotsSection slug="pagination" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Offset mode</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The component derives everything from{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						page
					</code>
					,{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						rowsPerPage
					</code>{' '}
					and{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						total
					</code>
					: the range caption, the page count, and which arrow is inert.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					An inert arrow stays focusable; hover or Tab to it and a tooltip says
					you are on the first or last page.
				</p>
				<ComponentPreview title="Under eight pages — every number is shown">
					<OffsetExample total={100} />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					Past seven pages the list collapses around the current page, with
					ellipses over the gaps.
				</p>
				<ComponentPreview title="Many pages — the middle collapses">
					<OffsetExample total={2480} />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						total={'{0}'}
					</code>{' '}
					is not hidden as a special case: a real control, an empty range, both
					arrows inert with their reason.
				</p>
				<ComponentPreview title="total={0} — empty range">
					<OffsetExample total={0} />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						rowsPerPageOptions
					</code>{' '}
					replaces the default 10 / 20 / 50 / 100 list — the selector only ever
					offers what you pass it.
				</p>
				<ComponentPreview title="rowsPerPageOptions={[25, 50, 75]}">
					<RowsPerPageOptionsExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Narrow widths</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A container query: below{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						28rem
					</code>{' '}
					the page numbers hide and the arrows carry navigation. Nothing
					overflows.
				</p>
				<ComponentPreview title="The same pager at 20rem and at 13rem">
					<NarrowExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Cursor mode</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Without a total there is nothing to number, so the control is two
					arrows whose enablement you assert with{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						hasPreviousPage
					</code>{' '}
					and{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						hasNextPage
					</code>
					.
				</p>
				<ComponentPreview title="Prev and next, with the rows selector">
					<CursorExample />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					Leaving{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						onRowsPerPageChange
					</code>{' '}
					off removes the selector entirely; an empty spacer keeps the arrows
					pinned to the right.
				</p>
				<ComponentPreview title="No rows selector">
					<CursorWithoutSelector />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Load-more mode</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A cursor list that grows in place: one button, no total, no page
					numbers, no way back.
				</p>
				<ComponentPreview title="A feed that appends three at a time">
					<LoadMoreExample />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					Loading keeps focus on the button. With nothing left it stays in
					place, inert, and says so on hover or focus.
				</p>
				<ComponentPreview title="loading, then hasMore={false}">
					<LoadMoreStates />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Names for assistive technology
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Every control is named from the{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						pagination
					</code>{' '}
					labels of{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						@turystack/react-i18n
					</code>
					, including the{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						&lt;nav&gt;
					</code>{' '}
					landmark.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Two paginated tables on one screen share a landmark name. Wrap each in
					a{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						TuryMessagesProvider
					</code>{' '}
					with its own{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						pagination.label
					</code>
					.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/pagination')({
	component: Page,
})
