import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/native-i18n/generator')({
	component: Page,
})

/** Read from scripts/generate.mjs (outputs, LOCALES). */
const outputs = [
	{
		path: 'ios/Sources/NativeI18n/Resources/Localizable.xcstrings',
		role: 'en, pt-BR, pt, es, fr and de',
	},
	{
		path: 'ios/Sources/NativeI18n/Generated/*.swift',
		role: 'TuryMessages and the library error keys',
	},
	{
		path: 'android/nativei18n/src/main/res/values{,-pt,-es,-fr,-de}/tury_labels.xml',
		role: 'en, pt, es, fr and de string resources',
	},
	{
		path: 'android/nativei18n/src/main/kotlin/…/generated/*.kt',
		role: 'TuryMessages and TuryLibraryErrors',
	},
]

/** Read from scripts/generate.mjs (the throws) and scripts/generate.test.mjs. */
const failures = [
	'A generated file differs from what react-i18n says now',
	'A key is in extra-labels and react-i18n has it too',
	'A key is in neither react-i18n nor extra-labels',
	'A function label branches on its argument',
	'An extra label is not named in keys.json',
	'A locale lacks a library error code that en has',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Generator and divergence
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The native words are never typed twice: a script writes them from
					react-i18n's sources.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Where the words come from
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					generate.mjs reads component-messages.&lt;locale&gt;.ts and
					library-error-messages.&lt;locale&gt;.ts, keeps what keys.json names.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A key react-i18n lacks goes in extra-labels.&lt;locale&gt;.json, an
					argument as {'{name}'}. Once react-i18n has it, delete it there.
				</p>
				<div className="overflow-hidden rounded-lg border border-border">
					{outputs.map((entry, index) => (
						<div
							className={`flex flex-col gap-1 px-4 py-3 text-sm lg:flex-row lg:gap-6 ${
								index < outputs.length - 1 ? 'border-border border-b' : ''
							}`}
							key={entry.path}
						>
							<code className="shrink-0 break-all text-lib lg:w-[30rem]">
								{entry.path}
							</code>
							<span className="text-muted-foreground">{entry.role}</span>
						</div>
					))}
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<CodeBlock
					code={`node scripts/generate.mjs           # write the files       (pnpm generate)
node scripts/generate.mjs --check   # fail if one is stale  (pnpm check:generated)
node --test scripts/*.test.mjs      # divergence tests      (pnpm test)`}
					filename="native-i18n/"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A function label becomes a format: Slide %1$lld of %2$lld on iOS,
					Slide %1$d of %2$d on Android.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What fails the build
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The tests re-read react-i18n: a word changed there and not here is a
					red test, not a stale app.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{failures.map((failure) => (
						<li
							className="flex items-start gap-2"
							key={failure}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{failure}</span>
						</li>
					))}
				</ul>
			</section>
		</div>
	)
}
