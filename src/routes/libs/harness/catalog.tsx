import { createFileRoute, Link } from '@tanstack/react-router'
import { Search, X } from 'lucide-react'
import { type ReactNode, useMemo, useState } from 'react'

import {
	type CatalogEntry,
	type CatalogLevel,
	catalogApprovals,
	catalogAreas,
	catalogEntries,
	catalogLevels,
} from '@/data/library-catalog'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/libs/harness/catalog')({
	component: Page,
})

type LevelFilter = CatalogLevel | 'all'

const LEVELS = Object.keys(catalogLevels) as CatalogLevel[]

const LEVEL_TONE: Record<CatalogLevel, string> = {
	always: 'border-tury-green/40 bg-tury-green/10 text-tury-green',
	'when-needed':
		'border-[var(--library-sky)]/40 bg-[var(--library-sky)]/10 text-[var(--library-sky)]',
	'with-approval':
		'border-[var(--library-orange)]/40 bg-[var(--library-orange)]/10 text-[var(--library-orange)]',
}

/** Anything that costs carries the tone of the ok, whatever the library's level. */
const APPROVAL_TEXT = 'text-[var(--library-orange)]'

/**
 * A library can be used freely and have one part that asks, so the filter
 * "With an ok" answers both: the level, and the approvals of the others.
 */
function asksAt(entry: CatalogEntry, level: LevelFilter) {
	const hasApproval = level === 'with-approval' && entry.approvals.length > 0

	return level === 'all' || entry.level === level || hasApproval
}

function textOf(entry: CatalogEntry) {
	return [
		entry.useWhen,
		`@turystack/${entry.library}`,
		entry.purpose,
		entry.instead,
		entry.requires,
		entry.area,
		catalogLevels[entry.level].label,
		...entry.approvals.flatMap(({ name, reason }) => [
			name,
			reason,
		]),
	]
		.join(' ')
		.toLowerCase()
}

/** The cards write code between backticks, as their own Markdown table does. */
function CardText({ children }: { children: string }) {
	return children.split('`').map((part, index) =>
		index % 2 === 1 ? (
			<code
				className="font-mono text-[0.9em]"
				key={part}
			>
				{part}
			</code>
		) : (
			part
		),
	)
}

function LevelBadge({ level }: { level: CatalogLevel }) {
	return (
		<span
			className={cn(
				'inline-block whitespace-nowrap border px-2 py-0.5 font-medium text-xs',
				LEVEL_TONE[level],
			)}
		>
			{catalogLevels[level].label}
		</span>
	)
}

/** A cell with its column's name beside it on the phone, where a row is a card. */
function Cell({ children, label }: { children: ReactNode; label: string }) {
	return (
		<td className="block px-4 pb-3 text-muted-foreground lg:table-cell lg:py-3.5">
			<span className="mb-0.5 block font-medium text-foreground/70 text-xs lg:hidden">
				{label}
			</span>
			{children}
		</td>
	)
}

function AreaTable({ entries }: { entries: CatalogEntry[] }) {
	return (
		<table className="block w-full border border-border text-sm lg:table lg:table-fixed">
			<thead className="hidden lg:table-header-group">
				<tr className="border-border border-b bg-muted/50 text-left text-muted-foreground">
					<th className="w-[25%] px-4 py-3 font-medium">The need</th>
					<th className="w-[25%] px-4 py-3 font-medium">Library</th>
					<th className="w-[8rem] px-4 py-3 font-medium">Level</th>
					<th className="px-4 py-3 font-medium">Not it, or start here</th>
					<th className="px-4 py-3 font-medium">Needs</th>
				</tr>
			</thead>
			<tbody className="block lg:table-row-group">
				{entries.map((entry) => (
					<tr
						className="block border-border border-b last:border-b-0 lg:table-row lg:align-top"
						key={entry.library}
					>
						<td className="block px-4 pt-4 pb-3 font-medium text-base text-foreground lg:table-cell lg:py-3.5 lg:text-sm">
							<CardText>{entry.useWhen}</CardText>
						</td>
						<Cell label="Library">
							<Link
								className="break-words font-medium font-mono text-lib text-sm underline-offset-4 hover:underline"
								to={entry.href}
							>
								{entry.library}
							</Link>
							<span className="mt-1 block">
								<CardText>{entry.purpose}</CardText>
							</span>
						</Cell>
						<Cell label="Level">
							<LevelBadge level={entry.level} />
						</Cell>
						<Cell label="Not it, or start here">
							<CardText>{entry.instead}</CardText>
						</Cell>
						<Cell label="Needs">
							<CardText>{entry.requires}</CardText>
							{entry.approvals.map(({ name }) => (
								<span
									className={cn('mt-1 block font-medium', APPROVAL_TEXT)}
									key={name}
								>
									{name}, with an ok
								</span>
							))}
						</Cell>
					</tr>
				))}
			</tbody>
		</table>
	)
}

function Page() {
	const [query, setQuery] = useState('')
	const [level, setLevel] = useState<LevelFilter>('all')

	const found = useMemo(() => {
		const terms = query.trim().toLowerCase().split(/\s+/)

		return catalogEntries.filter((entry) => {
			const text = textOf(entry)

			return asksAt(entry, level) && terms.every((term) => text.includes(term))
		})
	}, [
		level,
		query,
	])

	const clear = () => {
		setQuery('')
		setLevel('all')
	}

	return (
		<div className="space-y-12">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Catalog
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Start from the need. The catalog says which library answers it,
					whether to ask before using it, and what to try first.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Three levels</h2>
				<dl className="grid gap-3 md:grid-cols-3">
					{LEVELS.map((name) => (
						<div
							className="border border-border bg-card p-4"
							key={name}
						>
							<dt>
								<LevelBadge level={name} />
							</dt>
							<dd className="mt-3 text-muted-foreground text-sm leading-relaxed">
								{catalogLevels[name].meaning}
							</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What asks for an ok
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A library can be free to use and still have one part that waits for a
					person. The yes is recorded in the project's decisions.
				</p>
				<dl className="border border-border text-sm">
					{catalogApprovals().map(({ name, sources }) => (
						<div
							className="grid gap-2 border-border border-b p-4 last:border-b-0 md:grid-cols-[12rem_1fr] md:gap-4"
							key={name}
						>
							<dt className={cn('font-medium', APPROVAL_TEXT)}>{name}</dt>
							<dd className="space-y-2">
								{sources.map(({ entry, reason }) => (
									<p
										className="text-muted-foreground"
										key={entry.library}
									>
										<Link
											className="mr-2 font-mono text-lib underline-offset-4 hover:underline"
											to={entry.href}
										>
											{entry.library}
										</Link>
										<CardText>
											{`${reason.charAt(0).toUpperCase()}${reason.slice(1)}`}
										</CardText>
									</p>
								))}
							</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="space-y-6">
				<h2 className="font-display font-semibold text-xl">By need</h2>

				<div className="flex flex-col gap-3 lg:flex-row lg:items-center">
					<div className="flex flex-1 items-center gap-2 border border-border bg-muted/50 px-3 focus-within:border-lib">
						<Search
							aria-hidden="true"
							className="shrink-0 text-muted-foreground"
							size={16}
						/>
						<input
							aria-label="Search the catalog"
							className="h-11 w-full min-w-0 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground lg:text-sm"
							onChange={(event) => setQuery(event.target.value)}
							placeholder="A need: photo, retry, chart"
							type="text"
							value={query}
						/>
						{query && (
							<button
								aria-label="Clear the search"
								className="shrink-0 p-1 text-muted-foreground hover:text-foreground"
								onClick={() => setQuery('')}
								type="button"
							>
								<X size={16} />
							</button>
						)}
					</div>
					<fieldset className="flex flex-wrap gap-2">
						<legend className="sr-only">Level</legend>
						{(
							[
								'all',
								...LEVELS,
							] as LevelFilter[]
						).map((name) => (
							<button
								aria-pressed={level === name}
								className={cn(
									'h-11 border px-3 text-sm transition-colors',
									level === name
										? 'border-lib bg-lib/10 font-medium text-lib'
										: 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
								)}
								key={name}
								onClick={() => setLevel(name)}
								type="button"
							>
								{name === 'all' ? 'All' : catalogLevels[name].label}
							</button>
						))}
					</fieldset>
				</div>

				<p
					aria-live="polite"
					className="text-muted-foreground text-sm"
				>
					{found.length} of {catalogEntries.length} libraries
				</p>

				{found.length === 0 ? (
					<div className="border border-border p-6">
						<p className="font-medium">No library answers that.</p>
						<p className="mt-2 max-w-2xl text-muted-foreground text-sm leading-relaxed">
							An outside provider goes behind a port of the domain that needs
							it. A piece of the screen is solved with what react-ui has.
						</p>
						<button
							className="mt-4 font-medium text-lib text-sm underline-offset-4 hover:underline"
							onClick={clear}
							type="button"
						>
							Show every library
						</button>
					</div>
				) : (
					<div className="space-y-10">
						{catalogAreas(found).map(({ area, entries }) => (
							<div
								className="space-y-3"
								key={area}
							>
								<h3 className="font-display font-semibold text-lg">{area}</h3>
								<AreaTable entries={entries} />
							</div>
						))}
					</div>
				)}
			</section>

			<p className="text-muted-foreground text-sm">
				Each line comes from the card the library carries in its{' '}
				<code>package.json</code>. How an agent uses the catalog is in{' '}
				<Link
					className="text-lib underline-offset-4 hover:underline"
					params={{
						section: '06-catalog',
					}}
					to="/libs/harness/$section"
				>
					the harness skill
				</Link>
				.
			</p>
		</div>
	)
}
