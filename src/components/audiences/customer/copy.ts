/**
 * The Customer app's words that carry a number. A sentence never concatenates
 * a count, an amount or a "(s)": a count picks its form from the locale's
 * plural rules, ICU-style (`one` / `other`, with `#` where the number goes),
 * and numbers, money, distances and times are written by the platform
 * formatter in the app's one locale. The interface speaks English, and so do
 * its figures: the account is Brazilian, which makes the currency BRL — the
 * symbol changes, the separators do not.
 */

export const LOCALE = 'en-GB'

const pluralRules = new Intl.PluralRules(LOCALE)
const numberFormat = new Intl.NumberFormat(LOCALE)
const moneyFormat = new Intl.NumberFormat(LOCALE, {
	currency: 'BRL',
	style: 'currency',
})
const compactFormat = new Intl.NumberFormat(LOCALE, {
	maximumFractionDigits: 1,
	notation: 'compact',
})
const ratingFormat = new Intl.NumberFormat(LOCALE, {
	maximumFractionDigits: 1,
	minimumFractionDigits: 1,
})
const distanceFormat = new Intl.NumberFormat(LOCALE, {
	maximumFractionDigits: 1,
	style: 'unit',
	unit: 'kilometer',
})
const minutesFormat = new Intl.NumberFormat(LOCALE, {
	style: 'unit',
	unit: 'minute',
})
const timeFormat = new Intl.DateTimeFormat(LOCALE, {
	hour: '2-digit',
	minute: '2-digit',
})
const dayFormat = new Intl.DateTimeFormat(LOCALE, {
	day: 'numeric',
	month: 'short',
})
const monthYearFormat = new Intl.DateTimeFormat(LOCALE, {
	month: 'long',
	year: 'numeric',
})

/** The forms of one message, keyed by plural category. */
export type PluralForms = {
	one: string
	other: string
	zero?: string // `=0`: a sentence of its own, not "0 things"
}

/**
 * `plural(3, { one: '# item', other: '# items' })` → "3 items".
 * The `#` is the count written by the locale's number format.
 */
export function plural(value: number, forms: PluralForms): string {
	if (value === 0 && forms.zero !== undefined) {
		return forms.zero
	}
	const form = pluralRules.select(value) === 'one' ? forms.one : forms.other

	return form.replaceAll('#', numberFormat.format(value))
}

/** A count on its own: "1,284". */
export function count(value: number): string {
	return numberFormat.format(value)
}

/** A count, short: "2.1K". */
export function compactCount(value: number): string {
	return compactFormat.format(value)
}

/** An amount in integer cents: "R$54.90". */
export function money(cents: number): string {
	return moneyFormat.format(cents / 100)
}

/** A rating out of five: "4.9". */
export function rating(value: number): string {
	return ratingFormat.format(value)
}

/** A distance in metres, as kilometres: "0.8 km". */
export function distance(metres: number): string {
	return distanceFormat.format(metres / 1000)
}

/** A delivery window in minutes: "15–25 min". */
export function minutesRange(
	range: readonly [
		number,
		number,
	],
): string {
	return `${numberFormat.format(range[0])}–${minutesFormat.format(range[1])}`
}

/** A clock time, 24-hour: "12:40". */
export function time(value: Date): string {
	return timeFormat.format(value)
}

/** A day: "12 Sep". */
export function day(value: Date): string {
	return dayFormat.format(value)
}

/** A month and year: "March 2023". */
export function monthYear(value: Date): string {
	return monthYearFormat.format(value)
}

/** Today at `hours:minutes`, so a time of day reads the same on any date. */
export function todayAt(hours: number, minutes = 0): Date {
	const at = new Date()
	at.setHours(hours, minutes, 0, 0)
	return at
}

/**
 * A phone as the account stores it (E.164, "+5511987654321"), written for a
 * person: "+55 11 98765-4321" — the grouping every phone in the app uses.
 */
export function phoneNumber(e164: string): string {
	const digits = e164.replace(/\D/g, '')
	if (
		e164.startsWith('+55') &&
		(digits.length === 12 || digits.length === 13)
	) {
		const subscriber = digits.slice(4)
		const split = subscriber.length - 4

		return `+55 ${digits.slice(2, 4)} ${subscriber.slice(0, split)}-${subscriber.slice(split)}`
	}

	return e164
}
