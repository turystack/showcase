import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/libs/i18n/api')({
	component: Page,
})

type Entry = {
	description: string
	name: string
	signature: string
}

const FUNCTIONS: Entry[] = [
	{
		description: 'The supported locale serving a reader, or fallback.',
		name: 'resolveLocale',
		signature:
			'<L extends string>(candidates: LocaleCandidates, supported: readonly L[], fallback: L) => L',
	},
	{
		description: 'One candidate against the list, or undefined.',
		name: 'matchLocale',
		signature:
			'<L extends string>(candidate: string, supported: readonly L[]) => L | undefined',
	},
	{
		description: 'Header tags, best first, refusals dropped.',
		name: 'parseAcceptLanguage',
		signature: '(header: string | null | undefined) => string[]',
	},
	{
		description: 'Trimmed, lower case, - between subtags.',
		name: 'normalizeLocale',
		signature: '(tag: string) => string',
	},
	{
		description: 'The language subtag: pt for pt-br.',
		name: 'languageOf',
		signature: '(tag: string) => string',
	},
	{
		description: 'A locale vs the base: keys, ICU, arguments.',
		name: 'checkMessages',
		signature: '(base: MessageTree, target: MessageTree) => MessageProblem[]',
	},
]

const TYPES: Entry[] = [
	{
		description: 'One tag, a list, or nothing.',
		name: 'LocaleCandidates',
		signature:
			'string | null | undefined | readonly (string | null | undefined)[]',
	},
	{
		description: "Another locale's shape: T's keys, string leaves.",
		name: 'LocaleMessages<T>',
		signature:
			'{ readonly [K in keyof T]: T[K] extends string ? string : LocaleMessages<T[K]> }',
	},
	{
		description: 'One problem: key and kind, never the text.',
		name: 'MessageProblem',
		signature:
			'{ key: string; kind: MessageProblemKind; expected?: string[]; actual?: string[] }',
	},
	{
		description: 'What checkMessages can report.',
		name: 'MessageProblemKind',
		signature:
			"'missing' | 'extra' | 'invalid' | 'arguments' | 'branch' | 'key'",
	},
	{
		description: 'Nested messages, ICU strings at the leaves.',
		name: 'MessageTree',
		signature: '{ readonly [key: string]: unknown }',
	},
]

function Table({ entries, title }: { entries: Entry[]; title: string }) {
	return (
		<section className="space-y-4">
			<h2 className="font-display font-semibold text-xl">{title}</h2>
			<div className="overflow-x-auto rounded-lg border border-border">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-border border-b bg-muted/50">
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								Name
							</th>
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								Signature
							</th>
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								Description
							</th>
						</tr>
					</thead>
					<tbody>
						{entries.map((entry, index) => (
							<tr
								className={
									index < entries.length - 1 ? 'border-border border-b' : ''
								}
								key={entry.name}
							>
								<td className="px-4 py-3 align-top">
									<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
										{entry.name}
									</code>
								</td>
								<td className="px-4 py-3 align-top">
									<code className="whitespace-pre-line text-lib text-xs">
										{entry.signature}
									</code>
								</td>
								<td className="px-4 py-3 align-top text-muted-foreground">
									{entry.description}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					API
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Everything the package exports, from one entry point.
				</p>
			</div>

			<Table
				entries={FUNCTIONS}
				title="Functions"
			/>
			<Table
				entries={TYPES}
				title="Types"
			/>
		</div>
	)
}
