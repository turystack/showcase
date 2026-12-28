import { createFileRoute } from '@tanstack/react-router'
import { parseAcceptLanguage, resolveLocale } from '@turystack/i18n'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/i18n/resolution')({
	component: Page,
})

const SUPPORTED = [
	'en',
	'pt-br',
	'es',
] as const

/**
 * Computed by the real function on every render, so the table cannot say
 * something the package does not do.
 */
const CASES = [
	'pt-BR',
	'pt_br',
	'pt',
	'pt-PT',
	'es-MX',
	'en-GB',
	'de-DE',
	'pt-PT, en;q=0.8',
	'en;q=0.5, es',
	'pt;q=0, de',
].map((input) => ({
	input,
	result: resolveLocale(parseAcceptLanguage(input), SUPPORTED, 'en'),
	tags: parseAcceptLanguage(input),
}))

const rules = [
	'Same tag, ignoring case and _ — pt-BR → pt-br',
	'Subtags dropped from the right — en-GB → en',
	'Another region of the language — pt-PT → pt-br',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Locales</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Resolution
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					One answer to "which supported locale serves this reader", on the
					server and in the browser.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">resolveLocale</h2>
				<p className="max-w-3xl text-muted-foreground">
					Each candidate tries three matches, in order. The first candidate that
					matches wins; nothing matching gives the fallback.
				</p>
				<ol className="list-decimal space-y-1 pl-6 text-muted-foreground">
					{rules.map((rule) => (
						<li key={rule}>{rule}</li>
					))}
				</ol>
				<CodeBlock
					code={`resolveLocale(candidates, supported, fallback)

resolveLocale('pt-BR', ['en', 'pt-br'], 'en')          // 'pt-br'
resolveLocale(['de', 'es-AR'], ['en', 'es'], 'en')     // 'es'
resolveLocale(undefined, ['en', 'pt-br'], 'pt-br')     // 'pt-br'`}
					filename="resolve.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The result is spelled as supported spells it, so it indexes the
					generated maps directly.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					parseAcceptLanguage
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Sorts by q, keeps header order on ties, drops q=0, * and bad weights.
					A lone tag comes back as itself.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Live, against en · pt-br · es
				</h2>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50">
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Input
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Tags, best first
								</th>
								<th className="px-4 py-3 text-left font-medium text-muted-foreground">
									Resolved
								</th>
							</tr>
						</thead>
						<tbody>
							{CASES.map((row, index) => {
								const tagText = row.tags.join(' › ')

								return (
									<tr
										className={
											index < CASES.length - 1 ? 'border-border border-b' : ''
										}
										key={row.input}
									>
										<td className="px-4 py-3 align-top">
											<code className="text-xs">{row.input}</code>
										</td>
										<td className="px-4 py-3 align-top text-muted-foreground">
											<code className="text-xs">{tagText || '—'}</code>
										</td>
										<td className="px-4 py-3 align-top">
											<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-lib text-xs">
												{row.result}
											</code>
										</td>
									</tr>
								)
							})}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}
