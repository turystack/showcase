import { InfoIcon } from '@turystack/react-icons'
import {
	Alert,
	Avatar,
	Button,
	Flex,
	Form,
	Grid,
	Input,
	PasswordInput,
	Typography,
} from '@turystack/react-ui'
import { type FormEvent, type ReactNode, useState } from 'react'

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
	CONFIGURED_PROVIDERS,
	FormError,
	OfflineNotice,
	ProviderButtons,
	type ProviderId,
} from '@/components/audiences/auth/auth-shell'
import {
	type AuthErrorCode,
	NO_CONNECTION,
	SUPPORT_EMAIL,
} from '@/components/audiences/auth/copy'

/**
 * Sign in, as `apps/auth` draws it. A product never draws this form: with no
 * session it sends the person here with the path they asked for and the
 * reason, and after signing in they land on that path (PRM-3, RTE-7).
 *
 * The Flow variants are the ways a deployment ships the page — password
 * only, password plus the providers the environment turned on, the same
 * form beside the brand panel, the contextual gate a protected link lands
 * on, and the return after a session ended. The States variants are the
 * same page in each answer it can get.
 */
export type SignInVariant =
	| 'password'
	| 'providers'
	| 'split'
	| 'gate'
	| 'session-expired'
	| 'field-errors'
	| 'invalid-credentials'
	| 'too-many-attempts'
	| 'locked'
	| 'offline'
	| 'submitting'

const FILLED = {
	email: 'rafael.moreira@example.com',
	password: 'correct-horse',
}

type Scenario = {
	answer?: AuthErrorCode
	fields?: {
		email: string
		password: string
	}
	initial?: AuthErrorCode
	notice?: ReactNode
	offline?: boolean
	pending?: boolean
	providers: ProviderId[]
	shown?: Array<'email' | 'password'>
}

/**
 * The way out a locked account is offered: reset, or write to support. Two
 * links in the alert's action row, so the way out costs one line of text.
 */
function LockedActions() {
	return (
		<Flex
			gap="md"
			wrap="wrap"
		>
			<Button
				onClick={stay}
				size="sm"
				variant="link"
			>
				Reset password
			</Button>
			<Button
				href={`mailto:${SUPPORT_EMAIL}`}
				size="sm"
				variant="link"
			>
				Contact support
			</Button>
		</Flex>
	)
}

/** Back after the session ended: why, and where they will land (RTE-7). */
function SessionEnded() {
	return (
		<Alert variant="info">
			<Alert.Icon>
				<InfoIcon size={16} />
			</Alert.Icon>
			<Alert.Title>Your session ended</Alert.Title>
			<Alert.Description>
				Sign in again and you'll be back on invoice INV-2041, where you left
				off.
			</Alert.Description>
		</Alert>
	)
}

function scenarioOf(variant: SignInVariant): Scenario {
	switch (variant) {
		case 'providers':
		case 'split':
		case 'gate':
			return {
				providers: CONFIGURED_PROVIDERS,
			}
		case 'session-expired':
			return {
				fields: {
					email: FILLED.email,
					password: '',
				},
				notice: <SessionEnded />,
				providers: [],
			}
		case 'field-errors':
			return {
				fields: {
					email: 'rafael.moreira@',
					password: '',
				},
				providers: CONFIGURED_PROVIDERS,
				shown: [
					'email',
					'password',
				],
			}
		case 'invalid-credentials':
			return {
				answer: 'auth.invalid_credentials',
				fields: FILLED,
				initial: 'auth.invalid_credentials',
				providers: CONFIGURED_PROVIDERS,
			}
		case 'too-many-attempts':
			return {
				answer: 'rate_limit.exceeded',
				fields: FILLED,
				initial: 'rate_limit.exceeded',
				providers: CONFIGURED_PROVIDERS,
			}
		case 'locked':
			return {
				answer: 'auth.account_locked',
				fields: FILLED,
				initial: 'auth.account_locked',
				providers: CONFIGURED_PROVIDERS,
			}
		case 'offline':
			return {
				fields: FILLED,
				offline: true,
				providers: CONFIGURED_PROVIDERS,
			}
		case 'submitting':
			return {
				fields: FILLED,
				pending: true,
				providers: CONFIGURED_PROVIDERS,
			}
		default:
			return {
				providers: [],
			}
	}
}

/**
 * The form itself: title, the form-wide error above the fields (FRM-9),
 * email and password with their keyboards and autofill (FRM-14), "Forgot
 * password?" right under the password, the full-width primary, then the
 * configured providers and the way to create an account.
 *
 * Short form, so the primary is inert with the reason until both fields hold
 * something sendable (UST-8); a field shows its own error once left after an
 * edit. A refusal that the server answers is the dictionary's sentence for
 * its code, and it never says which of the two was wrong.
 */
function SignInForm({
	headingLevel = 'h1',
	scenario,
}: {
	headingLevel?: 'h1' | 'h2'
	scenario: Scenario
}) {
	const fields = useFields(
		scenario.fields ?? {
			email: '',
			password: '',
		},
		({ email, password }) => ({
			email: emailError(email),
			password: password ? undefined : 'Enter your password',
		}),
		scenario.shown,
	)
	const submit = useSubmit({
		answer: scenario.answer,
		initial: scenario.initial,
		pending: scenario.pending,
	})
	const social = useSubmit()
	const [provider, setProvider] = useState<ProviderId>()

	const blocked =
		submit.error === 'rate_limit.exceeded'
			? 'Too many attempts — try again in a few minutes'
			: submit.error === 'auth.account_locked'
				? 'This account is locked'
				: scenario.offline
					? NO_CONNECTION
					: undefined

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		if (submit.pending || social.pending || blocked || !fields.check()) {
			return
		}
		void submit.send()
	}

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<AuthHeading
				level={headingLevel}
				title="Sign in"
			>
				Enter your email and password to continue
			</AuthHeading>

			{scenario.offline ? <OfflineNotice /> : null}
			{scenario.notice}
			{submit.error ? (
				<FormError
					action={
						submit.error === 'auth.account_locked' ? (
							<LockedActions />
						) : undefined
					}
					code={submit.error}
				/>
			) : null}

			<Form onSubmit={handleSubmit}>
				<Form.Field
					error={fields.errors.email}
					label="Email"
				>
					<Input
						autoComplete="email"
						inputMode="email"
						name="email"
						onBlur={fields.blur('email')}
						onChange={fields.change('email')}
						placeholder="name@example.com"
						value={fields.values.email}
					/>
				</Form.Field>

				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					<Form.Field
						error={fields.errors.password}
						label="Password"
					>
						<PasswordInput
							autoComplete="current-password"
							name="password"
							onBlur={fields.blur('password')}
							onChange={fields.change('password')}
							placeholder="Your password"
							value={fields.values.password}
						/>
					</Form.Field>
					<Flex justify="end">
						<Button
							onClick={stay}
							size="sm"
							variant="link"
						>
							Forgot password?
						</Button>
					</Flex>
				</Flex>

				<Button
					block
					disabled={social.pending}
					disabledReason={
						blocked ??
						(fields.invalid
							? 'Enter your email and password to sign in'
							: undefined)
					}
					loading={submit.pending}
					type="submit"
				>
					Sign in
				</Button>
			</Form>

			<ProviderButtons
				busy={submit.pending || social.pending}
				configured={scenario.providers}
				disabledReason={blocked}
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
						Create account
					</Button>
				}
			>
				Don't have an account?
			</AuthPrompt>
		</Flex>
	)
}

/**
 * The contextual gate: someone opened a protected link with no session. The
 * reason sits first — whose page this is and why it asks — with the promise
 * that they come straight back to it; the sign-in form beside it. A Grid of
 * one column on a phone (reason above the form) and two from `md`.
 */
function Gate() {
	return (
		<AuthShell width="wide">
			<Grid
				align="center"
				columns={{
					base: 1,
					md: 2,
				}}
				gap="lg"
			>
				<Flex
					align="start"
					direction="column"
					gap="sm"
				>
					<Flex
						align="center"
						gap="md"
					>
						<Avatar
							alt="Melissa Campos"
							size="lg"
							variant="circle"
						>
							MC
						</Avatar>
						<Typography
							component="h1"
							size={{
								base: '2xl',
								md: '3xl',
							}}
							weight="bold"
						>
							<Typography
								component="span"
								size="inherit"
								variant="muted"
								weight="inherit"
							>
								Sign in to see{' '}
							</Typography>
							@melissa.campos
						</Typography>
					</Flex>
					<Typography
						component="p"
						size={{
							base: 'sm',
							md: 'base',
						}}
						variant="muted"
					>
						Profiles on Acme are visible to members. Sign in, or create a free
						account, and you'll come straight back to this profile.
					</Typography>
				</Flex>
				<SignInForm
					headingLevel="h2"
					scenario={scenarioOf('gate')}
				/>
			</Grid>
		</AuthShell>
	)
}

export function SignIn({ variant }: { variant: SignInVariant }) {
	if (variant === 'gate') {
		return <Gate />
	}

	return (
		<AuthShell arrangement={variant === 'split' ? 'split' : 'centered'}>
			<SignInForm scenario={scenarioOf(variant)} />
		</AuthShell>
	)
}
