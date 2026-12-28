import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import {
	nativeLabelGroups,
	nativeLabels,
	nativeLocales,
} from '@/data/native-i18n'

export const Route = createFileRoute('/libs/native-i18n/labels')({
	component: Page,
})

/** Read from TuryMessagesLocale.swift and TuryMessagesResources.kt. */
const resolution = [
	{
		android: 'values',
		ios: 'en',
		locale: 'en, en-GB',
	},
	{
		android: 'values-pt',
		ios: 'pt-BR',
		locale: 'pt-BR',
	},
	{
		android: 'values-pt',
		ios: 'pt',
		locale: 'pt-PT',
	},
	{
		android: 'values-es',
		ios: 'es',
		locale: 'es, es-AR, es-MX',
	},
	{
		android: 'values-fr',
		ios: 'fr',
		locale: 'fr, fr-CA, fr-BE',
	},
	{
		android: 'values-de',
		ios: 'de',
		locale: 'de, de-AT, de-CH',
	},
	{
		android: 'values',
		ios: 'en',
		locale: 'it, ja, any other',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Labels</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					TuryMessages
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The words the components say on their own: {nativeLabels.length}{' '}
					strings in {nativeLabelGroups.length} groups and{' '}
					{nativeLocales.length} languages, react-i18n's paths.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Override what you need
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					TuryProvider's messages change only the keys they name. Everything
					else keeps the package's words.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `TuryProvider(messages: { $0.common.cancel = "Fechar" }) {
    RootView()
}`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `TuryProvider(messages = { it.copy(common = it.common.copy(cancel = "Fechar")) }) {
    RootView()
}`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Which language is read
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					TuryFormat.locale when the app sets one, the system's otherwise. A
					region reads its language; an unknown language reads English.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[32rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Locale
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									iOS localization
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Android resources
								</th>
							</tr>
						</thead>
						<tbody>
							{resolution.map((row, index) => (
								<tr
									className={
										index < resolution.length - 1
											? 'border-border border-b'
											: ''
									}
									key={row.locale}
								>
									<td className="px-4 py-3">{row.locale}</td>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{row.ios}</code>
									</td>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{row.android}</code>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground text-sm">
					iOS ships pt beside pt-BR so pt-PT does not fall back to English.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Reading them directly
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Outside a provider, ask for a locale. A label with arguments is a
					function, as in react-i18n.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `import NativeI18n

let messages = TuryMessages.resolved(for: Locale(identifier: "pt-PT"))  // pt
messages.common.cancel                     // "Cancelar"
messages.carousel.slide(index: 2, total: 5)  // "Slide 2 de 5"

TuryMessages.defaults  // the system's language`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `import com.turystack.nativei18n.TuryMessages
import com.turystack.nativei18n.fromResources

val messages = TuryMessages.fromResources(context, Locale.forLanguageTag("es-AR"))  // values-es
messages.common.cancel           // "Cancelar"
messages.carousel.slide(2, 5)    // "Diapositiva 2 de 5"

TuryMessages.English  // outside any provider`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>
		</div>
	)
}
