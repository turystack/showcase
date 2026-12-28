import { createFileRoute } from '@tanstack/react-router'
import { componentMessagesEn } from '@turystack/react-i18n'

export const Route = createFileRoute('/libs/react-i18n/api')({
	component: Page,
})

type Entry = {
	name: string
	signature: string
	description: string
}

const FUNCTIONS: Entry[] = [
	{
		description:
			"Serves the use-intl locale's messages to useComponentMessages.",
		name: 'I18nProvider',
		signature:
			'<L extends string = Locale>(props: { componentMessages? }) => ReactNode',
	},
	{
		description: "The active locale's messages, for TuryProvider.",
		name: 'useComponentMessages',
		signature: '() => ComponentMessages',
	},
	{
		description: 'The app set, else the shipped set of the language.',
		name: 'resolveComponentMessages',
		signature:
			'(locale: L, supplied?: Partial<Record<L, ComponentMessages>>) => ComponentMessages',
	},
	{
		description: 'A whole set, or a set plus the strings to change.',
		name: 'defineComponentMessages',
		signature:
			'(messages: ComponentMessages) => ComponentMessages\n(base: ComponentMessages, overrides: PartialComponentMessages) => ComponentMessages',
	},
	{
		description: 'Owns locale and messages; wraps IntlProvider.',
		name: 'LocaleProvider',
		signature: '<TLocale, TMessages>(props) => ReactNode',
	},
	{
		description: 'switchLocale, adoptLocale, adoptTimeZone.',
		name: 'useLocaleSwitch',
		signature: '<TLocale = Locale>() => LocaleSwitch<TLocale>',
	},
	{
		description: 'Stored choice, then browser languages, then base.',
		name: 'initialLocale',
		signature: '(catalog) => TLocale',
	},
	{
		description: 'An error in words; reasonOf for a verdict.',
		name: 'useErrorText',
		signature: '() => ErrorText',
	},
	{
		description: 'DataOutcomeContext value: denied and not_found by code.',
		name: 'useDataOutcomeConfig',
		signature:
			'(options?: { denialCodes?, notFoundCodes? }) => DeniedOutcomeConfig',
	},
	{
		description: "iam.not_found → 'iam.errors.not_found'.",
		name: 'errorKeyOf',
		signature: '(code: string) => string',
	},
	{
		description: 'The refusal an error carries, from the body or itself.',
		name: 'apiExceptionOf',
		signature: '(error: unknown) => ApiException | undefined',
	},
]

const VALUES: Entry[] = [
	{
		description: 'The shipped sets by tag — the six below.',
		name: 'componentMessages',
		signature: "{ de, en, es, fr, it, 'pt-br' }",
	},
	{
		description: 'English. What react-ui renders with no provider.',
		name: 'componentMessagesEn',
		signature: 'ComponentMessages',
	},
	{
		description: 'Brazilian Portuguese.',
		name: 'componentMessagesPtBr',
		signature: 'ComponentMessages',
	},
	{
		description: 'Spanish.',
		name: 'componentMessagesEs',
		signature: 'ComponentMessages',
	},
	{
		description: 'French.',
		name: 'componentMessagesFr',
		signature: 'ComponentMessages',
	},
	{
		description: 'German.',
		name: 'componentMessagesDe',
		signature: 'ComponentMessages',
	},
	{
		description: 'Italian.',
		name: 'componentMessagesIt',
		signature: 'ComponentMessages',
	},
	{
		description: 'Backend library error words by tag.',
		name: 'libraryErrorMessages',
		signature: "{ de, en, es, fr, it, 'pt-br' }",
	},
	{
		description: 'The six sets above, one by one.',
		name: 'libraryErrorMessagesDe · En · Es · Fr · It · PtBr',
		signature: 'LibraryErrorMessages',
	},
	{
		description: 'Codes that always read as denied.',
		name: 'LIBRARY_DENIAL_CODES',
		signature: "['access.forbidden', 'FORBIDDEN']",
	},
	{
		description: 'Codes that read as not_found, besides any *.not_found.',
		name: 'LIBRARY_NOT_FOUND_CODES',
		signature: "['NOT_FOUND']",
	},
	{
		description: 'Suffix of a resource not-found code.',
		name: 'NOT_FOUND_CODE_SUFFIX',
		signature: "'.not_found'",
	},
	{
		description: 'Entry for an error without a code.',
		name: 'UNEXPECTED_ERROR_KEY',
		signature: "'app.errors.unexpected'",
	},
	{
		description: 'Entry for a refused verdict without words.',
		name: 'UNPROCESSABLE_ENTITY_ERROR_KEY',
		signature: "'app.errors.unprocessable_entity'",
	},
	{
		description: 'Browser key of the last chosen locale.',
		name: 'LOCALE_STORAGE_KEY',
		signature: "'locale'",
	},
]

const TYPES: Entry[] = [
	{
		description: `${Object.values(componentMessagesEn).reduce((total, group) => total + Object.keys(group).length, 0)} strings in ${Object.keys(componentMessagesEn).length} groups.`,
		name: 'ComponentMessages',
		signature: 'ComponentMessages',
	},
	{
		description: 'The same tree with every string optional.',
		name: 'PartialComponentMessages',
		signature: 'PartialComponentMessages',
	},
	{
		description: 'The tags this package ships messages for.',
		name: 'ShippedComponentMessagesLocale',
		signature: "'de' | 'en' | 'es' | 'fr' | 'it' | 'pt-br'",
	},
	{
		description: 'The locales of L whose language is not shipped.',
		name: 'UntranslatedComponentMessagesLocale',
		signature: 'UntranslatedComponentMessagesLocale<L>',
	},
	{
		description: 'componentMessages prop: required if one is untranslated.',
		name: 'ComponentMessagesProp',
		signature: 'ComponentMessagesProp<L>',
	},
	{
		description: 'The props of I18nProvider. L defaults to use-intl Locale.',
		name: 'I18nProviderProps',
		signature: 'I18nProviderProps<L = Locale>',
	},
	{
		description: 'locales, baseLocale, localeTags, loadMessages.',
		name: 'LocaleCatalog',
		signature: 'LocaleCatalog<TLocale, TMessages>',
	},
	{
		description: 'The props of LocaleProvider.',
		name: 'LocaleProviderProps',
		signature: 'LocaleProviderProps<TLocale, TMessages>',
	},
	{
		description: 'What useLocaleSwitch returns.',
		name: 'LocaleSwitch',
		signature: 'LocaleSwitch<TLocale = Locale>',
	},
	{
		description: 'The callable useErrorText returns.',
		name: 'ErrorText',
		signature: '((error: unknown) => string) & { reasonOf }',
	},
	{
		description: 'One action: allowed, or the code of its reason.',
		name: 'ActionVerdict',
		signature: '{ allowed: boolean; reason: string | null }',
	},
	{
		description: 'A refusal: code, message, metadata, status.',
		name: 'ApiException',
		signature: 'ApiException',
	},
	{
		description: 'One namespace per backend library.',
		name: 'LibraryErrorMessages',
		signature: 'LibraryErrorMessages',
	},
	{
		description: 'useDataOutcomeConfig result and options.',
		name: 'DeniedOutcomeConfig · DataOutcomeConfigOptions',
		signature: '{ denied, notFound } · { denialCodes?, notFoundCodes? }',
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
				entries={VALUES}
				title="Values"
			/>
			<Table
				entries={TYPES}
				title="Types"
			/>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Platform</h2>
				<p className="max-w-3xl text-muted-foreground">
					Built without the DOM: a stray window or localStorage fails the build,
					not the app at run time.
				</p>
			</section>
		</div>
	)
}
