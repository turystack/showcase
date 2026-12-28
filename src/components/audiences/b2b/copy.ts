/**
 * The CRM's words that carry a number. A sentence never concatenates a count,
 * an amount or a "(s)": a count picks its form from the locale's plural rules,
 * ICU-style (`one` / `other`, with `#` where the number goes), and the number
 * and the money are written by the platform formatter in the app's one locale
 * — the same one the shell's FormatProvider gives every Text formatter. Words
 * and figures share it: BRL changes the symbol, never the separators, and the
 * compact and the full amount come from the same locale.
 */

export const LOCALE = 'en-GB'

const pluralRules = new Intl.PluralRules(LOCALE)
const numberFormat = new Intl.NumberFormat(LOCALE)
const moneyFormat = new Intl.NumberFormat(LOCALE, {
	currency: 'BRL',
	style: 'currency',
})
const compactMoneyFormat = new Intl.NumberFormat(LOCALE, {
	currency: 'BRL',
	maximumFractionDigits: 1,
	minimumFractionDigits: 0,
	notation: 'compact',
	style: 'currency',
})

/** The forms of one message, keyed by plural category. */
export type PluralForms = {
	one: string
	other: string
	zero?: string // `=0`: a sentence of its own, not "0 things"
}

/**
 * `plural(3, { one: '# deal', other: '# deals' })` → "3 deals".
 * The `#` is the count written by the locale's number format.
 */
export function plural(count: number, forms: PluralForms): string {
	if (count === 0 && forms.zero !== undefined) {
		return forms.zero
	}
	const form = pluralRules.select(count) === 'one' ? forms.one : forms.other

	return form.replaceAll('#', numberFormat.format(count))
}

/** A count on its own, in the locale's digits: "1,284". */
export function count(value: number): string {
	return numberFormat.format(value)
}

/** An amount in integer cents, for a string a component takes as text. */
export function money(cents: number): string {
	return moneyFormat.format(cents / 100)
}

const percentFormat = new Intl.NumberFormat(LOCALE, {
	maximumFractionDigits: 0,
	style: 'percent',
})

/** A whole percentage given as 0–100: "40%". */
export function percent(value: number): string {
	return percentFormat.format(value / 100)
}

/** An amount in integer cents, short: "R$1.1M" — for an axis or a hint. */
export function compactMoney(cents: number): string {
	return compactMoneyFormat.format(cents / 100)
}

const dayFormat = new Intl.DateTimeFormat(LOCALE, {
	day: 'numeric',
	month: 'short',
})

const longDayFormat = new Intl.DateTimeFormat(LOCALE, {
	day: 'numeric',
	month: 'long',
	weekday: 'long',
})

/** A day ("29 Sep"), for a hint or a sentence a component takes as text. */
export function day(value: Date): string {
	return dayFormat.format(value)
}

/** A day spelled out ("Friday 25 September"), for a page's subtitle. */
export function longDay(value: Date): string {
	return longDayFormat.format(value)
}

const DAY_MS = 86_400_000

/** Whole days from `from` to `to`, negative when `to` is earlier. */
export function daysBetween(from: Date, to: Date): number {
	return Math.round((to.getTime() - from.getTime()) / DAY_MS)
}

const monthFormat = new Intl.DateTimeFormat(LOCALE, {
	month: 'short',
	timeZone: 'UTC',
})

/** A month on its own ("Sept"), for a chart axis — the same words as `day`. */
export function month(year: number, index: number): string {
	return monthFormat.format(new Date(Date.UTC(year, index, 1)))
}

/**
 * The zones this CRM's customers work in, each with the city it is named
 * after: IANA spells "Sao_Paulo", a person reads "São Paulo".
 */
export const TIME_ZONES = [
	{
		city: 'São Paulo',
		zone: 'America/Sao_Paulo',
	},
	{
		city: 'Manaus',
		zone: 'America/Manaus',
	},
	{
		city: 'Recife',
		zone: 'America/Recife',
	},
	{
		city: 'New York',
		zone: 'America/New_York',
	},
	{
		city: 'Lisbon',
		zone: 'Europe/Lisbon',
	},
	{
		city: 'Coordinated Universal Time',
		zone: 'UTC',
	},
] as const

/**
 * The one way a time zone reads in this CRM, on every screen that picks one:
 * "(GMT−03:00) São Paulo" — the offset from the formatter, the city by name.
 */
export function timeZoneLabel(zone: string): string {
	const offset = new Intl.DateTimeFormat(LOCALE, {
		timeZone: zone,
		timeZoneName: 'longOffset',
	})
		.formatToParts(new Date())
		.find((part) => part.type === 'timeZoneName')
		?.value.replace('-', '−')
	const city =
		TIME_ZONES.find((entry) => entry.zone === zone)?.city ??
		zone.split('/').at(-1)?.replace(/_/g, ' ') ??
		zone

	return offset ? `(${offset === 'GMT' ? 'GMT+00:00' : offset}) ${city}` : city
}

/** The zones as a Select's options, labelled by `timeZoneLabel`. */
export const TIME_ZONE_OPTIONS = TIME_ZONES.map(({ zone }) => ({
	label: timeZoneLabel(zone),
	value: zone,
}))

/**
 * A phone as `user.phone` stores it (E.164, "+5511987654321"), written for a
 * person: "+55 11 98765-4321". Brazilian numbers group as area code and
 * subscriber; any other country keeps its code apart from the rest.
 */
export function phoneNumber(e164: string): string {
	const digits = e164.replace(/\D/g, '')
	if (!e164.startsWith('+')) {
		return e164
	}
	if (
		digits.startsWith('55') &&
		(digits.length === 12 || digits.length === 13)
	) {
		const area = digits.slice(2, 4)
		const subscriber = digits.slice(4)
		const split = subscriber.length - 4

		return `+55 ${area} ${subscriber.slice(0, split)}-${subscriber.slice(split)}`
	}
	if (digits.startsWith('1') && digits.length === 11) {
		return `+1 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`
	}

	return e164
}
