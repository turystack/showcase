/**
 * The Backoffice's words that carry a number. A sentence never concatenates a
 * count, an amount or a "(s)": a count picks its form from the locale's plural
 * rules, ICU-style (`one` / `other`, with `#` where the number goes), and the
 * number and the money are written by the platform formatter in the app's one
 * locale — the same one the shell's FormatProvider gives every Text formatter.
 * Words and figures share it: the account settles in BRL, which changes the
 * symbol, never the separators.
 */

export const LOCALE = 'en-GB'

const pluralRules = new Intl.PluralRules(LOCALE)
const numberFormat = new Intl.NumberFormat(LOCALE)
const moneyFormat = new Intl.NumberFormat(LOCALE, {
	currency: 'BRL',
	style: 'currency',
})

/** The forms of one message, keyed by plural category. */
export type PluralForms = {
	one: string
	other: string
	zero?: string // `=0`: a sentence of its own, not "0 things"
}

/**
 * `plural(3, { one: '# payment', other: '# payments' })` → "3 payments".
 * The `#` is the count written by the locale's number format.
 */
export function plural(count: number, forms: PluralForms): string {
	if (count === 0 && forms.zero !== undefined) {
		return forms.zero
	}
	const form = pluralRules.select(count) === 'one' ? forms.one : forms.other

	return form.replaceAll('#', numberFormat.format(count))
}

const dayFormat = new Intl.DateTimeFormat(LOCALE, {
	day: 'numeric',
	month: 'short',
})

/** A day ("29 Sep"), for a hint or a sentence a component takes as text. */
export function day(value: Date): string {
	return dayFormat.format(value)
}

const compactMoneyFormat = new Intl.NumberFormat(LOCALE, {
	currency: 'BRL',
	maximumFractionDigits: 1,
	notation: 'compact',
	style: 'currency',
})

/** An amount in integer cents, short: "R$1.1M" — for an axis or a hint. */
export function compactMoney(cents: number): string {
	return compactMoneyFormat.format(cents / 100)
}

/** An amount in integer cents, for a string a component takes as text. */
export function money(cents: number): string {
	return moneyFormat.format(cents / 100)
}
