import { Button, Form, Input, PasswordInput } from '@turystack/react-ui'
import { type FormEvent, useState } from 'react'

import {
	emailError,
	MIN_PASSWORD,
	newPasswordError,
	stay,
	useFields,
	useSubmit,
} from '@/components/audiences/auth/auth-form'
import {
	AuthHeading,
	AuthPrompt,
	AuthShell,
	CONFIGURED_PROVIDERS,
	ProviderButtons,
	type ProviderId,
} from '@/components/audiences/auth/auth-shell'
import { type CodeState, CodeStep } from '@/components/audiences/auth/code-step'

/**
 * Progressive sign-up: the address first (with the providers this
 * deployment turned on), then the code sent to it, then the name and a
 * password. A wall of fields scares people off; one field at a time does
 * not, and the address is proven before anything else is asked.
 *
 * The three steps live on one page and the variant only decides which one
 * it opens on — Continue moves forward, Cancel goes back with the address
 * still typed. `code-expired` is the code step after the code ran out.
 */
export type SignUpVariant =
	| 'email'
	| 'split'
	| 'code'
	| 'code-expired'
	| 'details'

type Step = 'email' | 'code' | 'details'

const SAMPLE_EMAIL = 'rafael.moreira@example.com'

/** Step one: the address alone, and the providers as the alternative. */
function EmailStep({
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
	const social = useSubmit()
	const [provider, setProvider] = useState<ProviderId>()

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
			<AuthHeading title="Create your Acme account">
				Start with your email — we'll send you a code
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
					disabled={social.pending}
					disabledReason={
						fields.invalid ? 'Enter your email to continue' : undefined
					}
					loading={submit.pending}
					type="submit"
				>
					Continue
				</Button>
			</Form>

			<ProviderButtons
				busy={submit.pending || social.pending}
				configured={CONFIGURED_PROVIDERS}
				onPick={(id) => {
					setProvider(id)
					void social.send()
				}}
				picked={provider}
			/>

			<AuthPrompt
				action={
					<Button
						onClick={stay}
						size="sm"
						variant="link"
					>
						Sign in
					</Button>
				}
			>
				Already have an account?
			</AuthPrompt>
		</>
	)
}

/**
 * Step three: who they are and a password. The address is proven, so it is
 * not asked again. One password field with Show — no confirmation field —
 * and the length rule said before it refuses (FRM-12).
 */
function DetailsStep() {
	const fields = useFields(
		{
			name: '',
			password: '',
		},
		({ name, password }) => ({
			name: name.trim() ? undefined : 'Enter your name',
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
			<AuthHeading title="Finish your account">
				Tell us your name and choose a password
			</AuthHeading>

			<Form onSubmit={handleSubmit}>
				<Form.Field
					error={fields.errors.name}
					label="Full name"
				>
					<Input
						autoComplete="name"
						autoFocus
						name="name"
						onBlur={fields.blur('name')}
						onChange={fields.change('name')}
						placeholder="Rafael Moreira"
						value={fields.values.name}
					/>
				</Form.Field>

				<Form.Field
					description={`At least ${MIN_PASSWORD} characters`}
					error={fields.errors.password}
					label="Password"
				>
					<PasswordInput
						autoComplete="new-password"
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
							? `Enter your name and a password of at least ${MIN_PASSWORD} characters`
							: undefined
					}
					loading={submit.pending}
					type="submit"
				>
					Create account
				</Button>
			</Form>
		</>
	)
}

export function SignUp({ variant }: { variant: SignUpVariant }) {
	const [step, setStep] = useState<Step>(
		variant === 'code-expired'
			? 'code'
			: variant === 'split'
				? 'email'
				: variant,
	)
	const [email, setEmail] = useState(
		variant === 'email' || variant === 'split' ? '' : SAMPLE_EMAIL,
	)
	const codeState: CodeState =
		variant === 'code-expired' ? 'expired' : 'waiting'

	return (
		<AuthShell arrangement={variant === 'split' ? 'split' : 'centered'}>
			{step === 'email' ? (
				<EmailStep
					email={email}
					onSent={(sentTo) => {
						setEmail(sentTo)
						setStep('code')
					}}
				/>
			) : null}
			{step === 'code' ? (
				<CodeStep
					lead={`Enter the 6-digit code we sent to ${email}`}
					onCancel={() => setStep('email')}
					onVerified={() => setStep('details')}
					state={codeState}
					submitLabel="Verify email"
					title="Check your email"
				/>
			) : null}
			{step === 'details' ? <DetailsStep /> : null}
		</AuthShell>
	)
}
