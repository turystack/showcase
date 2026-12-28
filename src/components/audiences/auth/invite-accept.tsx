import { MailIcon } from '@turystack/react-icons'
import {
	Avatar,
	Button,
	Card,
	Flex,
	Form,
	Identity,
	Input,
	PasswordInput,
	Typography,
} from '@turystack/react-ui'
import { type FormEvent, useState } from 'react'

import {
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
	BackToSignIn,
	FormError,
} from '@/components/audiences/auth/auth-shell'
import { ERRORS } from '@/components/audiences/auth/copy'

/**
 * The screen behind an invitation link, by who opens it and what is left of
 * the invitation:
 *
 * - `signed-in` — signed in as the invited address: the screen is the
 *   decision, Accept or Decline.
 * - `split` — the same decision, beside the brand panel.
 * - `new-account` — signed out, no account yet: the same context plus the
 *   fields that create one, the address locked to the invited one.
 * - `other-account` — signed in as someone else: the dictionary's
 *   `invitation.email_mismatch`, and the two ways out — switch account, or
 *   go back to the product as who they are.
 * - `expired` — past `expires_at`: nothing to accept, so the way out is to
 *   ask the inviter for a new one.
 *
 * The invitation itself (who, where to, as what) sits above every answer.
 * An invite is the one screen where the person does not know what they are
 * agreeing to, and a workspace name in small print is how people join the
 * wrong one.
 */
export type InviteAcceptVariant =
	| 'signed-in'
	| 'split'
	| 'new-account'
	| 'other-account'
	| 'expired'

/** The fields `GET /invitations/:token` returns that the screen shows. */
const INVITATION = {
	email: 'rafael.moreira@example.com',
	expired: '2 days ago',
	expires: 'in 7 days',
	inviter: 'Melissa Campos',
	inviterEmail: 'melissa.campos@acmelogistics.com',
	role: 'Operations manager',
	workspace: 'Acme Logistics',
}

const OTHER_ACCOUNT = 'joao@northwind.com'

/**
 * Where to, invited by whom, until when — the context of every answer. An
 * expired invitation says when it ran out, not when it would have. The
 * deadline is a line of its own that wraps, never cut by the Identity's
 * truncated description.
 */
function InvitationCard({ expired = false }: { expired?: boolean }) {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="sm"
				>
					<Identity
						description={`Invited by ${INVITATION.inviter}`}
						media={
							<Avatar
								alt={INVITATION.workspace}
								decorative
								size="md"
								variant="square"
							>
								AL
							</Avatar>
						}
						title={INVITATION.workspace}
					/>
					<Typography
						component="p"
						size="sm"
						variant="muted"
					>
						{expired
							? `Expired ${INVITATION.expired}`
							: `Expires ${INVITATION.expires}`}
					</Typography>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** Signed in as the invited address: the screen is the decision. */
function Decide() {
	const accept = useSubmit()
	const decline = useSubmit()

	return (
		<>
			<Typography
				align="center"
				component="p"
				size="sm"
				variant="muted"
			>
				{`You'll join as ${INVITATION.email}`}
			</Typography>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Button
					block
					disabled={decline.pending}
					loading={accept.pending}
					onClick={() => void accept.send()}
				>
					Accept invitation
				</Button>
				<Button
					block
					disabled={accept.pending}
					loading={decline.pending}
					onClick={() => void decline.send()}
					variant="ghost"
				>
					Decline
				</Button>
			</Flex>
		</>
	)
}

/** Signed out: the fields that create the account, the address locked. */
function CreateAccount() {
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
			<Form onSubmit={handleSubmit}>
				<Form.Field
					description="The invitation was sent to this address"
					label="Email"
				>
					<Input
						name="email"
						readOnly
						value={INVITATION.email}
					/>
				</Form.Field>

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
					Create account and join
				</Button>
			</Form>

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

/** Signed in as someone else: why it cannot be accepted, and both ways out. */
function SwitchAccount() {
	const [switching, setSwitching] = useState(false)

	return (
		<>
			<FormError
				code="invitation.email_mismatch"
				extra={` You're signed in as ${OTHER_ACCOUNT}.`}
			/>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Button
					block
					loading={switching}
					onClick={() => setSwitching(true)}
				>
					Sign out and switch account
				</Button>
				<Button
					block
					disabled={switching}
					onClick={stay}
					variant="ghost"
				>
					{`Continue as ${OTHER_ACCOUNT}`}
				</Button>
			</Flex>
		</>
	)
}

/** Past `expires_at`: nothing to accept, and who can send a new one. */
function Expired() {
	return (
		<AuthShell>
			<AuthHeading title={ERRORS['invitation.expired'].title}>
				{`${ERRORS['invitation.expired'].description} Ask ${INVITATION.inviter} to send you a new one.`}
			</AuthHeading>
			<InvitationCard expired />
			<Button
				block
				href={`mailto:${INVITATION.inviterEmail}`}
				leftSection={<MailIcon size={16} />}
			>
				{`Email ${INVITATION.inviter}`}
			</Button>
			<BackToSignIn label="Go to sign in" />
		</AuthShell>
	)
}

export function InviteAccept({ variant }: { variant: InviteAcceptVariant }) {
	if (variant === 'expired') {
		return <Expired />
	}

	const subtitle =
		variant === 'other-account'
			? `This invitation was sent to ${INVITATION.email}`
			: `You're invited as ${INVITATION.role}`

	return (
		<AuthShell arrangement={variant === 'split' ? 'split' : 'centered'}>
			<AuthHeading title={`Join ${INVITATION.workspace}`}>
				{subtitle}
			</AuthHeading>
			<InvitationCard />
			{variant === 'signed-in' || variant === 'split' ? <Decide /> : null}
			{variant === 'new-account' ? <CreateAccount /> : null}
			{variant === 'other-account' ? <SwitchAccount /> : null}
		</AuthShell>
	)
}
