import { Button, Flex, Form, OTPInput } from '@turystack/react-ui'
import { type FormEvent, type ReactNode, useState } from 'react'

import {
	stay,
	useCooldown,
	useFields,
	useSubmit,
} from '@/components/audiences/auth/auth-form'
import { AuthHeading, FormError } from '@/components/audiences/auth/auth-shell'
import {
	countdown,
	ERRORS,
	NO_CONNECTION,
	plural,
} from '@/components/audiences/auth/copy'

const LENGTH = 6

/** How the code step opens: waiting, already expired, or the code refused. */
export type CodeState = 'waiting' | 'expired' | 'invalid'

/**
 * The one-time-code step every flow shares — sign-up, passwordless sign-in
 * and password recovery: six boxes (`OTPInput`, which asks for the digit pad
 * and offers the code an SMS or email brings, FRM-14), where the code went
 * (masked, in `lead`), the resend countdown and Cancel as the way out.
 *
 * - Resend is inert while the countdown runs, and the countdown is its own
 *   reason; once it ends, it sends again and starts a new wait.
 * - The primary is inert with the reason until six digits are typed; while
 *   it sends it shows a spinner and keeps its label.
 * - `expired` is the server's `auth.code_expired`: the form-wide error above
 *   the boxes with "Send a new code" in it — the only way on.
 * - `invalid` is `auth.code_invalid`, the one code this step targets at the
 *   field (FRM-11's non-default branch): the boxes keep what was typed.
 */
export function CodeStep({
	lead,
	offline = false,
	onCancel = stay,
	onVerified = stay,
	state = 'waiting',
	submitLabel,
	title,
}: {
	lead: ReactNode
	offline?: boolean
	onCancel?: () => void
	onVerified?: () => void
	state?: CodeState
	submitLabel: string
	title: string
}) {
	const [expired, setExpired] = useState(state === 'expired')
	const fields = useFields(
		{
			code: state === 'invalid' ? '482913' : '',
		},
		({ code }) => ({
			code:
				code.replace(/\s/g, '').length === LENGTH
					? undefined
					: `Enter the ${LENGTH}-digit code`,
		}),
	)
	const submit = useSubmit({
		answer: state === 'invalid' ? 'auth.code_invalid' : undefined,
		initial: state === 'invalid' ? 'auth.code_invalid' : undefined,
	})
	const resend = useSubmit()
	const cooldown = useCooldown(state === 'waiting' ? 50 : 0)

	const sendAgain = async () => {
		if (cooldown.wait > 0) {
			return
		}
		const sent = await resend.send()
		if (sent) {
			setExpired(false)
			cooldown.restart()
		}
	}

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (submit.pending || expired || offline || !fields.check()) {
			return
		}
		const verified = await submit.send()
		if (verified) {
			onVerified()
		}
	}

	const fieldError =
		submit.error === 'auth.code_invalid'
			? `${ERRORS['auth.code_invalid'].title}. ${ERRORS['auth.code_invalid'].description}`
			: fields.errors.code

	const primaryReason = offline
		? NO_CONNECTION
		: expired
			? 'Send a new code to continue'
			: fields.invalid
				? `Enter the ${LENGTH}-digit code to continue`
				: undefined

	const resendReason =
		cooldown.wait > 0
			? `You can ask for a new code in ${plural(cooldown.wait, {
					one: '# second',
					other: '# seconds',
				})}`
			: offline
				? NO_CONNECTION
				: undefined

	return (
		<>
			<AuthHeading title={title}>{lead}</AuthHeading>

			{expired ? (
				<FormError
					action={
						<Button
							disabledReason={offline ? NO_CONNECTION : undefined}
							loading={resend.pending}
							onClick={sendAgain}
							size="sm"
							variant="outline"
						>
							Send a new code
						</Button>
					}
					code="auth.code_expired"
				/>
			) : null}

			<Form onSubmit={handleSubmit}>
				<Form.Field
					error={fieldError}
					label="Verification code"
				>
					<OTPInput
						autoComplete="one-time-code"
						inputMode="numeric"
						onChange={fields.change('code')}
						placeholder="000000"
						size="lg"
						value={fields.values.code}
					/>
				</Form.Field>

				{expired ? null : (
					<Flex justify="start">
						<Button
							disabledReason={resendReason}
							loading={resend.pending}
							onClick={sendAgain}
							size="sm"
							variant="link-muted"
						>
							{cooldown.wait > 0
								? `Resend code in ${countdown(cooldown.wait)}`
								: 'Resend code'}
						</Button>
					</Flex>
				)}

				<Button
					block
					disabledReason={primaryReason}
					loading={submit.pending}
					type="submit"
				>
					{submitLabel}
				</Button>
			</Form>

			<Flex justify="center">
				<Button
					onClick={onCancel}
					variant="ghost"
				>
					Cancel
				</Button>
			</Flex>
		</>
	)
}
