import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { moldaSamples } from '@/data/molda-samples'

export const Route = createFileRoute('/libs/native-molda/logging')({
	component: Page,
})

/** Read from native-molda/README.md "Offline cache and the inspector". */
const persistence = [
	'shouldPersist is required: the app names what goes to disk',
	'buster names the build: a file written under another one is dropped whole',
	'maxAge (24 h) drops an older answer; throttle (1 s) groups the writes',
	'Only answers are written: never an error, a placeholder or a mutation',
	'clear(), on sign-out, removes the file at once',
	'persistNow() writes at once, when the app goes to the background',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Use</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Logging and offline cache
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					A record per call with secrets masked, and a cache that outlives the
					app.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Logging</h2>
				<p className="max-w-3xl text-muted-foreground">
					LoggingMiddleware hands the app one record per call: method, path as
					written, status, duration and request id.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftLogging,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinLogging,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					Headers and bodies only on request. Tokens, cookies and passwords then
					read [REDACTED].
				</p>
				<p className="max-w-3xl text-muted-foreground">
					So do a request's OAuth code and state and every query value. An
					error's code stays readable.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The masking is a list: a name in a body is logged unless redactedKeys
					has it. So bodies are off by default.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Offline cache and the inspector
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Given a QueryPersistence, the QueryClient writes its answers to a file
					and reads them back, stale, at start.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftOfflineCache,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinOfflineCache,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<ul className="space-y-2 text-muted-foreground">
					{persistence.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground">
					inspect() is a read-only picture of the cache. There is no ready-made
					debug screen: its lines are one.
				</p>
			</section>
		</div>
	)
}
