/**
 * @turystack/native-i18n, read from its files on disk — never retyped here.
 *
 * `keys.json` names the labels the native kit reads, `extra-labels.en.json`
 * the ones react-i18n does not have, and the generated iOS string catalogue
 * (`Localizable.xcstrings`) holds the words that actually ship, in every
 * language. The package is not a dependency of the showcase (it has no
 * JavaScript), so the files are read as text by relative path; Vite's
 * `server.fs.allow: ['..']` lets the dev server reach them.
 *
 * A catalogue entry is one of two shapes. A plain text is a `stringUnit`; a
 * counted text (a key with `plural` in keys.json) is `variations.plural`, one
 * `stringUnit` per CLDR category the language has. Reading every entry as the
 * first shape broke the whole page the day the generator learnt plurals.
 */
import extraEnRaw from '../../../native-i18n/extra-labels.en.json?raw'
import xcstringsRaw from '../../../native-i18n/ios/Sources/NativeI18n/Resources/Localizable.xcstrings?raw'
import keysRaw from '../../../native-i18n/keys.json?raw'

type ArgType = 'int' | 'string'

type KeySpec = {
	args?: Record<string, ArgType>
	plural?: string
	values?: string[]
}

/** The forms a String Catalog plural can hold; `zero` is the exact form of 0. */
export type PluralForm = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other'

type StringUnit = {
	stringUnit: {
		value: string
	}
}

type Localization =
	| StringUnit
	| {
			variations: {
				plural: Partial<Record<PluralForm, StringUnit>>
			}
	  }

type Catalogue = {
	strings: Record<
		string,
		{
			localizations?: Record<string, Localization>
		}
	>
}

type ExtraTree = {
	[name: string]: string | ExtraTree
}

/** The languages the package ships, as the catalogue tags them (`pt` mirrors `pt-BR`). */
export const nativeLocales = [
	{
		label: 'en',
		tag: 'en',
		word: 'en',
	},
	{
		label: 'pt-br',
		tag: 'pt-BR',
		word: 'ptBr',
	},
	{
		label: 'es',
		tag: 'es',
		word: 'es',
	},
	{
		label: 'fr',
		tag: 'fr',
		word: 'fr',
	},
	{
		label: 'de',
		tag: 'de',
		word: 'de',
	},
] as const

export type NativeLocaleTag = (typeof nativeLocales)[number]['tag']

export type NativeWords = Record<(typeof nativeLocales)[number]['word'], string>

export type NativeLabel = NativeWords & {
	key: string
	args: {
		name: string
		type: ArgType
	}[]
	/** The counted argument, for a key that ships plural forms. */
	plural?: string
	source: 'react-i18n' | 'extra'
}

export type NativeErrorWords = NativeWords & {
	key: string
}

/** A counted text's raw forms per language, `%1$lld` still in place. */
export type NativeCountedLabel = {
	key: string
	arg: string
	forms: Record<NativeLocaleTag, Partial<Record<PluralForm, string>>>
}

const keySpecs = Object.entries(
	JSON.parse(keysRaw) as Record<string, KeySpec>,
).filter(([key]) => !key.startsWith('$'))

const keys = keySpecs.map(([key, spec]) => ({
	args: Object.entries(spec.args ?? {}).map(([name, type]) => ({
		name,
		type,
	})),
	key,
	plural: spec.plural,
}))

/** `transfer.rowError.too_small`…: each value of a lookup key ships as its own entry. */
const valueKeys = new Set(
	keySpecs.flatMap(([key, spec]) =>
		(spec.values ?? []).map((value) => `${key}.${value}`),
	),
)

const catalogue = JSON.parse(xcstringsRaw) as Catalogue

function flatten(tree: ExtraTree, prefix = ''): string[] {
	return Object.entries(tree).flatMap(([name, value]) => {
		const key = prefix ? `${prefix}.${name}` : name
		return typeof value === 'string'
			? [
					key,
				]
			: flatten(value, key)
	})
}

const extraKeys = new Set(flatten(JSON.parse(extraEnRaw) as ExtraTree))

/** `Slide %1$lld of %2$lld` back to `Slide {index} of {total}`, as react-i18n writes it. */
function readable(format: string, args: NativeLabel['args']): string {
	if (args.length === 0) {
		return format
	}
	return format
		.replace(
			/%(\d+)\$(lld|@)/g,
			(_, index: string) => `{${args[Number(index) - 1]?.name}}`,
		)
		.replaceAll('%%', '%')
}

function localizationOf(key: string, tag: string): Localization | undefined {
	return catalogue.strings[key]?.localizations?.[tag]
}

/** Every form of an entry in one language: a plain text is its `other`. */
function formsOf(
	key: string,
	tag: string,
): Partial<Record<PluralForm, string>> {
	const localization = localizationOf(key, tag)
	if (!localization) {
		return {}
	}
	if ('stringUnit' in localization) {
		return {
			other: localization.stringUnit.value,
		}
	}
	return Object.fromEntries(
		Object.entries(localization.variations.plural).map(([form, unit]) => [
			form,
			unit?.stringUnit.value ?? '',
		]),
	)
}

/** The text a table shows: a counted text reads as its `other` form. */
function wordsOf(key: string, args: NativeLabel['args'] = []): NativeWords {
	const value = (tag: string) => readable(formsOf(key, tag).other ?? '', args)
	return {
		de: value('de'),
		en: value('en'),
		es: value('es'),
		fr: value('fr'),
		ptBr: value('pt-BR'),
	}
}

/** Every label the native kit reads, in keys.json's order, with the words that ship. */
export const nativeLabels: NativeLabel[] = keys.map((entry) => ({
	...entry,
	...wordsOf(entry.key, entry.args),
	source: extraKeys.has(entry.key) ? 'extra' : 'react-i18n',
}))

/** The library error codes: every catalogue entry that is neither a label nor a lookup's value. */
export const nativeErrorWords: NativeErrorWords[] = Object.keys(
	catalogue.strings,
)
	.filter(
		(key) => !keys.some((entry) => entry.key === key) && !valueKeys.has(key),
	)
	.sort()
	.map((key) => ({
		key,
		...wordsOf(key),
	}))

/** The labels that ship plural forms, with each language's raw forms. */
export const nativeCountedLabels: NativeCountedLabel[] = keys
	.filter(
		(
			entry,
		): entry is typeof entry & {
			plural: string
		} => !!entry.plural,
	)
	.map((entry) => ({
		arg: entry.plural,
		forms: Object.fromEntries(
			nativeLocales.map(({ tag }) => [
				tag,
				formsOf(entry.key, tag),
			]),
		) as NativeCountedLabel['forms'],
		key: entry.key,
	}))

export const nativeLabelGroups = [
	...new Set(nativeLabels.map((label) => label.key.split('.')[0])),
]

export const nativeExtraCount = nativeLabels.filter(
	(label) => label.source === 'extra',
).length

export const nativeValueCount = valueKeys.size

/** What each language ships, counted from the catalogue: an entry is complete when no form is empty. */
export const nativeCoverage = nativeLocales.map(({ label, tag }) => {
	const entries = Object.keys(catalogue.strings)
	const complete = entries.filter((key) => {
		const forms = Object.values(formsOf(key, tag))
		return forms.length > 0 && forms.every((form) => form.trim() !== '')
	}).length
	return {
		complete,
		counted: nativeCountedLabels.filter(
			(entry) => Object.keys(entry.forms[tag]).length > 0,
		).length,
		entries: entries.length,
		label,
		tag,
	}
})
