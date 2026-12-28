/**
 * The auth app's words that are not plain labels: the dictionary sentence
 * for each error code the API answers with, counts that pick their plural
 * form ICU-style, the resend countdown and the masked address a code went
 * to. A screen never writes an API error by hand (FRM-11, ERR-9): it looks
 * the code up here, and the same code reads the same on every screen.
 */

const pluralRules = new Intl.PluralRules('en')
const numberFormat = new Intl.NumberFormat('en')

/** The forms of one message, keyed by plural category. */
export type PluralForms = {
	one: string
	other: string
}

/**
 * `plural(3, { one: '# second', other: '# seconds' })` → "3 seconds".
 * The `#` is the count written by the locale's number format.
 */
export function plural(value: number, forms: PluralForms): string {
	const form = pluralRules.select(value) === 'one' ? forms.one : forms.other

	return form.replaceAll('#', numberFormat.format(value))
}

/** A wait in seconds as a clock: 50 → "00:50", 95 → "01:35". */
export function countdown(seconds: number): string {
	const minutes = Math.floor(seconds / 60)
	const rest = seconds % 60

	return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
}

/** The codes of the auth API's error catalogue these screens react to. */
export type AuthErrorCode =
	| 'auth.invalid_credentials'
	| 'auth.account_locked'
	| 'auth.code_expired'
	| 'auth.code_invalid'
	| 'invitation.expired'
	| 'invitation.email_mismatch'
	| 'rate_limit.exceeded'

export type ErrorText = {
	title: string
	description: string
}

/**
 * The dictionary's sentence for each code. `auth.invalid_credentials` never
 * says which of the two was wrong: telling "no such email" apart from "wrong
 * password" tells a stranger which addresses have accounts.
 */
export const ERRORS: Record<AuthErrorCode, ErrorText> = {
	'auth.account_locked': {
		description: 'Too many failed sign-in attempts.',
		title: 'Your account is locked',
	},
	'auth.code_expired': {
		description: 'Codes last 10 minutes. Send a new one to continue.',
		title: 'This code has expired',
	},
	'auth.code_invalid': {
		description: 'Check the code in the email and type it again.',
		title: "That code isn't right",
	},
	'auth.invalid_credentials': {
		description: 'Check both and try again.',
		title: 'Email or password is incorrect',
	},
	'invitation.email_mismatch': {
		description: 'Sign out and sign in with the invited address to join.',
		title: 'This invitation is for another account',
	},
	'invitation.expired': {
		description: 'Invitations last 7 days.',
		title: 'This invitation has expired',
	},
	'rate_limit.exceeded': {
		description: 'Try again in a few minutes.',
		title: 'Too many attempts',
	},
}

/** Where a locked account asks for help. */
export const SUPPORT_EMAIL = 'support@acme.com'

/** The UST-12 reason every write carries while the device is offline. */
export const NO_CONNECTION = 'No connection'

/** The offline notice: what was typed stays, nothing is sent by itself. */
export const OFFLINE: ErrorText = {
	description: "What you typed stays here. Send it once you're back online.",
	title: "You're offline",
}
