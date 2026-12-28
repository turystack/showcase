import { Button, Form, Input } from '@turystack/react-ui'
import { type FormEvent, useState } from 'react'

import {
	emailError,
	stay,
	useFields,
	useSubmit,
} from '@/components/audiences/auth/auth-form'
import {
	AuthHeading,
	AuthPrompt,
	AuthShell,
} from '@/components/audiences/auth/auth-shell'
import { type CodeState, CodeStep } from '@/components/audiences/auth/code-step'

export type PasswordlessVariant = 'email' | 'code' | 'wrong-code'

const SAMPLE_EMAIL = 'rafael.moreira@example.com'

/** Step one: the address alone, and the way back to a password. */
function RequestCode({
	email,
	onSent,
}: {
	email: string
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
	const submit = useSubmit()

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (submit.pending || !fields.check()) {
			return
		}
		const sent = await submit.send()
		if (sent) {
			onSent(fields.values.email.trim())
		}
	}

	return (
		<>
			<AuthHeading title="Sign in with a code">
				We'll email you a code — no password to remember
			</AuthHeading>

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
						fields.invalid ? 'Enter your email to get a code' : undefined
					}
					loading={submit.pending}
					type="submit"
				>
					Send code
				</Button>
			</Form>

			<AuthPrompt
				action={
					<Button
						onClick={stay}
						size="sm"
						variant="link"
					>
						Sign in with password
					</Button>
				}
			>
				Prefer a password?
			</AuthPrompt>
		</>
	)
}

/**
 * Signing in with an address and a one-time code, both steps on one page.
 * Sending the code turns the column into the code step; Cancel turns it
 * back with the address still typed. The variant only decides which step
 * the page opens on, and `wrong-code` is the code step after the server
 * refused the six digits.
 */
export function Passwordless({ variant }: { variant: PasswordlessVariant }) {
	const [step, setStep] = useState<'email' | 'code'>(
		variant === 'email' ? 'email' : 'code',
	)
	const [email, setEmail] = useState(variant === 'email' ? '' : SAMPLE_EMAIL)
	const codeState: CodeState = variant === 'wrong-code' ? 'invalid' : 'waiting'

	return (
		<AuthShell>
			{step === 'email' ? (
				<RequestCode
					email={email}
					onSent={(sentTo) => {
						setEmail(sentTo)
						setStep('code')
					}}
				/>
			) : (
				<CodeStep
					lead={`Enter the 6-digit code we sent to ${email}`}
					onCancel={() => setStep('email')}
					state={codeState}
					submitLabel="Sign in"
					title="Check your email"
				/>
			)}
		</AuthShell>
	)
}
