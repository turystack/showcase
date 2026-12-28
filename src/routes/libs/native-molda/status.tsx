import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { moldaSamples } from '@/data/molda-samples'

export const Route = createFileRoute('/libs/native-molda/status')({
	component: Page,
})

/** Read from native-molda/conformance/README.md, one heading per file. */
const conformance = [
	{
		file: 'validation.json',
		role: 'Rules and the exact Zod issues they report',
	},
	{
		file: 'messages.json · fields.json',
		role: "An issue's messageKey; only and the paths kept",
	},
	{
		file: 'query.json · form.json',
		role: 'Query strings, url-encoded forms and multipart bodies',
	},
	{
		file: 'datetime.json · bytes.json',
		role: 'Date-times and bytes on the wire',
	},
	{
		file: 'error-body.json · retry.json',
		role: 'Error answers as ApiError, and when to retry',
	},
	{
		file: 'logging.json',
		role: 'Log records and what they redact',
	},
	{
		file: 'query-scenarios.json',
		role: "The query cache's timelines",
	},
	{
		file: 'query-persistence.json',
		role: 'Offline persistence and the inspector',
	},
	{
		file: 'labels.json',
		role: 'Label keys, read by both end-to-end gates',
	},
]

/** Read from roadmap/23 (status of 2026-11-23). */
const status = [
	'P0 and P1, done 2026-11-22: core, types, validation, client, server state, labels, options',
	'P2, done 2026-11-23: formatter hook, logging with redaction, offline cache, inspector, timings',
	'Example app: native-molda/examples/customer, SwiftUI and Compose over a generated API',
	'Publication pending: @turystack/native-molda is not on npm; the runtimes are a local package and build',
]

/** Read from native-molda/README.md "Current limits". */
const limits = [
	'A read sent with a body, such as a search as a POST, has no query helper yet',
	'head, options and trace operations and cookie parameters are ignored',
	'The ipv4, ipv6, duration, byte and binary formats have no validation rule',
	'Server variables stay as {name} in servers; the app fills them',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Conformance and status
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Two runtimes, one behaviour: both read the same cases, so nothing
					drifts on one platform only.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Conformance</h2>
				<p className="max-w-3xl text-muted-foreground">
					native-molda/conformance holds JSON cases. The Swift and the Kotlin
					runtime tests both read them, one test per case.
				</p>
				<div className="overflow-hidden rounded-lg border border-border">
					{conformance.map((entry, index) => (
						<div
							className={`flex flex-col gap-1 px-4 py-3 text-sm lg:flex-row lg:gap-6 ${
								index < conformance.length - 1 ? 'border-border border-b' : ''
							}`}
							key={entry.file}
						>
							<code className="shrink-0 break-all text-lib lg:w-[18rem]">
								{entry.file}
							</code>
							<span className="text-muted-foreground">{entry.role}</span>
						</div>
					))}
				</div>
				<p className="max-w-3xl text-muted-foreground">
					The parity gate generates every fixture for both platforms and holds
					the two public surfaces equal.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Gates</h2>
				<CodeBlock
					code={moldaSamples.gates}
					filename="native-molda/"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					A fixture that takes more than 10 s to generate fails the Swift and
					Kotlin gates before they build.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Status</h2>
				<ul className="space-y-2 text-muted-foreground">
					{status.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{entry}</span>
						</li>
					))}
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Current limits</h2>
				<ul className="space-y-2 text-muted-foreground">
					{limits.map((limit) => (
						<li
							className="flex items-start gap-2"
							key={limit}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{limit}</span>
						</li>
					))}
				</ul>
			</section>
		</div>
	)
}
