import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { moldaSamples } from '@/data/molda-samples'

export const Route = createFileRoute('/libs/native-molda/validation')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Use</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Validation and labels
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The schema's rules, checked on the device, with Zod's issue codes and
					the web's words.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Validation</h2>
				<p className="max-w-3xl text-muted-foreground">
					Validation.safeParse checks a value against its schema and reports
					Zod's issues, each with its path.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftValidation,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinValidation,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					With validateRequests: true (off by default), the client checks every
					body before sending it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Form fields</h2>
				<p className="max-w-3xl text-muted-foreground">
					only judges one step of a form; issues(for:) gives one field's issues
					by its dotted path.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftFormFields,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinFormFields,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					messageKey is the key react-i18n's transfer.rowError(code) reads, so
					the web's words serve the app too.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Labels and native-ui options
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every enum value has a key, order.enums.OrderStatus.shipped. A value
					this build does not know reads molda.enums.unknown.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftLabels,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinLabels,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					With nativeUI: true, options(including:) adds an unknown current value
					last, so the picker still draws it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Words through native-i18n
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					With nativeI18n: true, label and message read native-i18n's TuryWords.
					The app registers its own words once.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftWords,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinWords,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					The app's words win over native-i18n's for any key. Without the
					option, no generated file imports native-i18n.
				</p>
			</section>
		</div>
	)
}
