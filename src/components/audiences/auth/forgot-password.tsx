import { Button, Form, Input, PasswordInput } from '@turystack/react-ui'
import { type FormEvent, useState } from 'react'

import {
	emailError,
	MIN_PASSWORD,
	newPasswordError,
	useFields,
	useSubmit,
} from '@/components/audiences/auth/auth-form'
import {
	AuthHeading,
	AuthShell,
	BackToSignIn,
	FormError,
} from '@/components/audiences/auth/auth-shell'
import { type CodeState, CodeStep } from '@/components/audiences/auth/code-step'

/**
 * Password recovery: the address, the code sent to it, a new password. The
 * three steps live on one page — sending moves forward, Cancel goes back
 * with the address still typed — and the variant only decides where it
 * opens. `too-many-attempts` is the first step after a 429, `code-expired`
 * the second after the code ran out.
 *
 * Nothing on the way says whether the address has an account: the code
 * step reads "if an account exists", the same sentence for both answers.
 */
export type ForgotPasswordVariant =
	| 'request'
	| 'too-many-attempts'
	| 'verify'
	| 'code-expired'
	| 'reset'

type Step = 'request' | 'verify' | 'reset'

const SAMPLE_EMAIL = 'rafael.moreira@example.com'

/** Step one: one field, one button, the way back. */
function RequestReset({
	email,
	limited,
	onSent,
}: {
	email: string
	limited: boolean
	onSent: (email: string) => void
}) {
	const fields = useFields(
		{
			email,
		},
		(values) => ({
			email: emailError(values.email),
		}),
	)
	const submit = useSubmit({
		answer: limited ? 'rate_limit.exceeded' : undefined,
		initial: limited ? 'rate_limit.exceeded' : undefined,
	})
	const blocked =
		submit.error === 'rate_limit.exceeded'
			? 'Too many attempts — try again in a few minutes'
			: undefined

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (submit.pending || blocked || !fields.check()) {
			return
		}
		const sent = await submit.send()
		if (sent) {
			onSent(fields.values.email.trim())
		}
	}

	return (
		<>
			<AuthHeading title="Reset your password">
				Enter your account email and we'll send you a code
			</AuthHeading>

			{submit.error ? <FormError code={submit.error} /> : null}

			<Form onSubmit={handleSubmit}>
				<Form.Field
					error={fields.errors.email}
					label="Email"
				>
					<Input
						autoComplete="email"
						autoFocus
						inputMode="email"
						name="email"
						onBlur={fields.blur('email')}
						onChange={fields.change('email')}
						placeholder="name@example.com"
						value={fields.values.email}
					/>
				</Form.Field>

				<Button
					block
					disabledReason={
						blocked ??
						(fields.invalid ? 'Enter your email to get a code' : undefined)
					}
					loading={submit.pending}
					type="submit"
				>
					Send code
				</Button>
			</Form>

			<BackToSignIn />
		</>
	)
}

/**
 * Step three: the new password, once, with Show and the strength meter —
 * no confirmation field, since Show is there to check it. The length rule
 * is said before it refuses (FRM-12).
 */
function ChooseNewPassword() {
	const fields = useFields(
		{
			password: '',
		},
		({ password }) => ({
			password: newPasswordError(password),
		}),
	)
	const submit = useSubmit()

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (submit.pending || !fields.check()) {
			return
		}
		void submit.send()
	}

	return (
		<>
			<AuthHeading title="Choose a new password">
				You'll use it the next time you sign in
			</AuthHeading>

			<Form onSubmit={handleSubmit}>
				<Form.Field
					description={`At least ${MIN_PASSWORD} characters`}
					error={fields.errors.password}
					label="New password"
				>
					<PasswordInput
						autoComplete="new-password"
						autoFocus
						name="password"
						onBlur={fields.blur('password')}
						onChange={fields.change('password')}
						placeholder="••••••••"
						showStrength
						value={fields.values.password}
					/>
				</Form.Field>

				<Button
					block
					disabledReason={
						fields.invalid
							? `Enter a password of at least ${MIN_PASSWORD} characters`
							: undefined
					}
					loading={submit.pending}
					type="submit"
				>
					Save password
				</Button>
			</Form>

			<BackToSignIn />
		</>
	)
}

export function ForgotPassword({
	variant = 'request',
}: {
	variant?: ForgotPasswordVariant
}) {
	const [step, setStep] = useState<Step>(
		variant === 'code-expired'
			? 'verify'
			: variant === 'too-many-attempts'
				? 'request'
				: variant,
	)
	const [email, setEmail] = useState(variant === 'request' ? '' : SAMPLE_EMAIL)
	const codeState: CodeState =
		variant === 'code-expired' ? 'expired' : 'waiting'

	return (
		<AuthShell>
			{step === 'request' ? (
				<RequestReset
					email={email}
					limited={variant === 'too-many-attempts'}
					onSent={(sentTo) => {
						setEmail(sentTo)
						setStep('verify')
					}}
				/>
			) : null}
			{step === 'verify' ? (
				<CodeStep
					lead={`If an account exists for ${email}, we sent it a 6-digit code`}
					onCancel={() => setStep('request')}
					onVerified={() => setStep('reset')}
					state={codeState}
					submitLabel="Verify code"
					title="Check your email"
				/>
			) : null}
			{step === 'reset' ? <ChooseNewPassword /> : null}
		</AuthShell>
	)
}
