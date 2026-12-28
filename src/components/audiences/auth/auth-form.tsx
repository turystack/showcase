import { useInterval } from '@turystack/react-hooks'
import { useCallback, useState } from 'react'

import type { AuthErrorCode } from '@/components/audiences/auth/copy'

/**
 * What every auth form in this audience shares that is not markup: field
 * state with blur validation, the server's answer, and the resend cooldown.
 * The forms themselves are composed in each screen from Form, Input and
 * Button, so the composition is what the reader sees there.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const MIN_PASSWORD = 8

/** A light shape check — the server is the one that knows the address exists. */
export function isEmail(value: string): boolean {
	return EMAIL.test(value.trim())
}

/** The empty-or-malformed message an e-mail field shows, or none. */
export function emailError(value: string): string | undefined {
	if (!value.trim()) {
		return 'Enter your email'
	}
	return isEmail(value)
		? undefined
		: 'Enter a valid email, like name@example.com'
}

/** The rule a new password has to meet, said before it refuses (FRM-12). */
export function newPasswordError(value: string): string | undefined {
	if (!value) {
		return 'Enter a password'
	}
	return value.length < MIN_PASSWORD
		? `Use at least ${MIN_PASSWORD} characters`
		: undefined
}

export type FieldErrors<F extends string> = Partial<Record<F, string>>

/**
 * Values as the API body spells them, validated by `validate`. A field shows
 * its error once it has been left after an edit, or after a submit tried to
 * send the form — never while the person is still typing it. `shown` opens
 * a variant with some fields already left, so a state can be looked at.
 *
 * `invalid` is the whole form's answer, whether shown or not: a short form's
 * primary stays inert with a reason until it is false (UST-8).
 */
export function useFields<F extends string>(
	initial: Record<F, string>,
	validate: (values: Record<F, string>) => FieldErrors<F>,
	shown: F[] = [],
) {
	const [values, setValues] = useState(initial)
	const [dirty, setDirty] = useState<F[]>([])
	const [touched, setTouched] = useState<F[]>(shown)

	const all = validate(values)
	const errors = Object.fromEntries(
		touched
			.filter((field) => all[field])
			.map((field) => [
				field,
				all[field],
			]),
	) as FieldErrors<F>

	const change = (field: F) => (value: string | null) => {
		setValues((current) => ({
			...current,
			[field]: value ?? '',
		}))
		setDirty((current) =>
			current.includes(field)
				? current
				: [
						...current,
						field,
					],
		)
	}

	const blur = (field: F) => () => {
		if (!dirty.includes(field) || touched.includes(field)) {
			return
		}
		setTouched((current) => [
			...current,
			field,
		])
	}

	/** Shows every error at once; answers whether the form may be sent. */
	const check = () => {
		setTouched(Object.keys(values) as F[])
		return Object.values(all).every((message) => !message)
	}

	return {
		blur,
		change,
		check,
		errors,
		invalid: Object.values(all).some(Boolean),
		values,
	}
}

/** What a demo handler returns: a short wait, so the loading state shows. */
export function settle(): Promise<void> {
	return new Promise((resolve) => {
		setTimeout(resolve, 900)
	})
}

/** A handler for a control whose destination is outside the demo. */
export const stay = () => undefined

/**
 * A write with no server behind it. `answer` is the code the server answers
 * every send with (none: it succeeds); `initial` opens the screen with that
 * answer already on it, and `pending` opens it mid-send. A send clears the
 * last answer first, so an error never sits beside a spinner.
 */
export function useSubmit({
	answer,
	initial,
	pending: startPending = false,
}: {
	answer?: AuthErrorCode
	initial?: AuthErrorCode
	pending?: boolean
} = {}) {
	const [pending, setPending] = useState(startPending)
	const [error, setError] = useState<AuthErrorCode | undefined>(initial)

	const send = useCallback(async () => {
		if (pending) {
			return false
		}
		setError(undefined)
		setPending(true)
		await settle()
		setPending(false)
		setError(answer)
		return !answer
	}, [
		answer,
		pending,
	])

	return {
		error,
		pending,
		send,
	}
}

/**
 * The wait before a code can be sent again: `seconds` from mount and from
 * each `restart`, ticking once a second while there is anything left.
 * `seconds` of 0 opens with resend already available.
 */
export function useCooldown(seconds: number, restartWith = 60) {
	const [now, setNow] = useState(() => Date.now())
	const [until, setUntil] = useState(() => Date.now() + seconds * 1000)
	const wait = Math.max(0, Math.ceil((until - now) / 1000))

	useInterval(() => setNow(Date.now()), wait > 0 ? 1000 : null)

	const restart = () => {
		const at = Date.now()
		setNow(at)
		setUntil(at + restartWith * 1000)
	}

	return {
		restart,
		wait,
	}
}
