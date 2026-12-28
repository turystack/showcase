import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { nativeErrorWords, nativeLocales } from '@/data/native-i18n'

export const Route = createFileRoute('/libs/native-i18n/error-text')({
	component: Page,
})

/** Read from TuryErrorText.swift and TuryErrorText.kt. */
const rules = [
	{
		input: 'access.forbidden',
		reads: 'access.errors.forbidden: the prefix is the namespace',
	},
	{
		input: 'FORBIDDEN',
		reads: 'app.errors.forbidden: no prefix, the app owns it',
	},
	{
		input: 'a code with no entry',
		reads: "the API's own message, never the key",
	},
	{
		input: 'not an API exception',
		reads: 'errorText.unexpected: a network failure has no code',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Errors</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					TuryErrorText
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The one place an API error becomes words, as react-i18n's
					useErrorText.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					From a code to words
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					An app's error type adopts TuryApiException (code, message, metadata).
					Metadata fills {'{name}'} in the words.
				</p>
				<div className="overflow-hidden rounded-lg border border-border">
					{rules.map((rule, index) => (
						<div
							className={`flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:gap-6 ${
								index < rules.length - 1 ? 'border-border border-b' : ''
							}`}
							key={rule.input}
						>
							<code className="w-48 shrink-0 text-lib">{rule.input}</code>
							<span className="text-muted-foreground">{rule.reads}</span>
						</div>
					))}
				</div>
				<CodeBlock
					tabs={[
						{
							code: `@Environment(\\.turyErrorText) private var errorText

errorText(TuryApiError(code: "access.forbidden", message: "Forbidden"))
// "You do not have permission to do this."

errorText.reasonOf(allowed: false, reason: "iam.out_of_scope")
// the code's words, or unprocessableEntity when it has none`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `val errorText = TuryTheme.errorText

errorText(TuryApiError(code = "access.forbidden", message = "Forbidden"))
// "You do not have permission to do this."

errorText.reasonOf(allowed = false, reason = "iam.out_of_scope")
// the code's words, or unprocessableEntity when it has none`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					reasonOf gives a disabledReason: nil while allowed, never unexpected
					on a refusal.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Denied or failed: LoadState
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					denied tells a refusal from a failure, as useDataOutcomeConfig.
					native-ui's LoadState reads it.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `// access.forbidden, FORBIDDEN or an app denial code → .denied(reason:)
// anything else → .failed(error:), in errorText's words
documents = LoadState(result, errorText: errorText)`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `// access.forbidden, FORBIDDEN or an app denial code → Denied(reason)
// anything else → Failed(error), in errorText's words
documents.value = LoadState.ofList(result, errorText)`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The app's own codes
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					adding merges them over the library's; an app entry wins. TuryProvider
					takes them as errorMessages.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `let errorText = TuryErrorText.resolved(for: locale).adding(
    ["iam.errors.out_of_scope": String(localized: "Fora do seu escopo")],
    denialCodes: ["iam.out_of_scope"]
)`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `val errorText = TuryErrorText.fromResources(context).adding(
    mapOf("iam.errors.out_of_scope" to getString(R.string.out_of_scope)),
    denialCodes = setOf("iam.out_of_scope"),
)`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Library error codes
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					{nativeErrorWords.length} codes from react-i18n's
					library-error-messages, as the generated table ships them.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[88rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Key
								</th>
								{nativeLocales.map(({ tag }) => (
									<th
										className="px-4 py-3 font-medium text-muted-foreground"
										key={tag}
									>
										{tag}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{nativeErrorWords.map((entry, index) => (
								<tr
									className={
										index < nativeErrorWords.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={entry.key}
								>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{entry.key}</code>
									</td>
									{nativeLocales.map(({ tag, word }) => (
										<td
											className="px-4 py-3 text-muted-foreground"
											key={tag}
										>
											{entry[word]}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}
