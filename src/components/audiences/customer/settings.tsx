import {
	BellIcon,
	GlobeIcon,
	LaptopIcon,
	LockIcon,
	SmartphoneIcon,
	Trash2Icon,
	UserIcon,
} from '@turystack/react-icons'
import {
	ActionImpact,
	type ActionImpactData,
	AnchorNav,
	Avatar,
	Button,
	Card,
	Confirm,
	DateText,
	Flex,
	Form,
	Identity,
	Input,
	Layout,
	List,
	Modal,
	Page,
	Select,
	Switch,
	Typography,
	toast,
} from '@turystack/react-ui'
import { type FormEvent, type ReactNode, useState } from 'react'

import { ConsumerShell } from '@/components/audiences/customer/app-shell'
import {
	money,
	phoneNumber,
	plural,
} from '@/components/audiences/customer/copy'
import {
	CUSTOMER,
	reasonOf,
	type Verdict,
} from '@/components/audiences/customer/data'
import { useMockOutcome } from '@/components/audiences/customer/outcome'
import { Profile } from '@/components/audiences/customer/profile'

/**
 * Preferences, security and the account itself, in the two ways consumer
 * products lay them out.
 *
 * - `vertical-tabs` — one section at a time, chosen from a rail of ghost
 *   buttons, in the settings dialog over the account hub: configuration is a
 *   modal, operations are routes
 * - `anchored` — every section on one long page, in a `Page width="form"`
 *   column, with an index that jumps into it (a music app's settings)
 *
 * One Save per screen: the account form saves, and everything else — the
 * switches, the language — applies the moment it changes.
 *
 * Nothing the person cannot change is hidden: the order-status switch stays,
 * inert, and says why; this device's "Sign out" does the same. Signing a
 * device out confirms first, and deleting the account — at the end, on its
 * own, never a filled button — goes through the impact read, which it cannot
 * be undone, so the confirm waits for a statement to be ticked.
 */
export type SettingsVariant = 'vertical-tabs' | 'anchored'

function Section({
	title,
	description,
	children,
}: {
	title: string
	description: string
	children: ReactNode
}) {
	return (
		<Card>
			<Card.Header>
				<Card.Title headingLevel={2}>{title}</Card.Title>
				<Card.Description>{description}</Card.Description>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

/** Shaped like an address: something, an @, a domain with a dot. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The phone on file, written as a person reads it: "+55 11 98765-4321". */
const STORED_PHONE = phoneNumber('+5511987654321')

/** A phone as it is stored: `+` and digits. */
const E164 = /^\+[1-9]\d{7,14}$/

/** Name, email and phone, each checked when the form is saved. */
function AccountForm() {
	const [name, setName] = useState<string | null>(CUSTOMER.name)
	const [email, setEmail] = useState<string | null>(CUSTOMER.email)
	const [phone, setPhone] = useState<string | null>(STORED_PHONE)
	const [errors, setErrors] = useState<{
		email?: string
		name?: string
		phone?: string
	}>({})
	const typedEmail = email?.trim() ?? ''
	const typedPhone = (phone ?? '').replace(/[\s().-]/g, '')

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		const validEmail = EMAIL.test(typedEmail)
		const trimmedName = name?.trim()
		const internationalPhone = E164.test(typedPhone)
		setErrors({
			email: !typedEmail
				? 'Enter your email address.'
				: validEmail
					? undefined
					: 'Enter a valid email address.',
			name: trimmedName ? undefined : 'Enter your name.',
			phone:
				typedPhone && !internationalPhone
					? 'Use the international format, starting with +.'
					: undefined,
		})
	}

	return (
		<Form onSubmit={submit}>
			<Form.Field
				error={errors.name}
				label="Name"
			>
				<Input
					autoComplete="name"
					onChange={setName}
					value={name}
				/>
			</Form.Field>
			<Form.Field
				description="Sign-in codes and receipts go here."
				error={errors.email}
				label="Email"
			>
				<Input
					autoComplete="email"
					inputMode="email"
					onChange={setEmail}
					value={email}
				/>
			</Form.Field>
			<Form.Field
				description="Couriers call this number if they cannot find you."
				error={errors.phone}
				label="Phone"
			>
				<Input
					autoComplete="tel"
					inputMode="tel"
					onChange={setPhone}
					placeholder="+1 202 555 0143"
					value={phone}
				/>
			</Form.Field>
			<Flex
				align="center"
				gap="sm"
				justify="end"
			>
				<Button
					onClick={() => {
						setName(CUSTOMER.name)
						setEmail(CUSTOMER.email)
						setPhone(STORED_PHONE)
						setErrors({})
					}}
					variant="ghost"
				>
					Cancel
				</Button>
				<Button type="submit">Save changes</Button>
			</Flex>
		</Form>
	)
}

function NotificationsSection() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Switch
				checked
				description="Confirmed, on its way, delivered."
				disabledReason="Order updates stay on, so you always know where your food is."
				label="Order status"
			/>
			<Switch
				defaultChecked
				description="Coupons and offers from stores you ordered from."
				label="Offers from your stores"
			/>
			<Switch
				description="New stores and dishes near your address."
				label="What's new nearby"
			/>
			<Switch
				defaultChecked
				description="A weekly summary of what you spent."
				label="Weekly email"
			/>
		</Flex>
	)
}

/** A `session` row: one device the person is signed in on, with its verdict. */
type Session = {
	can: {
		sign_out: Verdict
	}
	device: string
	last_used_at: string
	location: string
	session_id: string
}

const SIGN_OUT_ALLOWED: Session['can'] = {
	sign_out: {
		allowed: true,
	},
}

/** This browser: "This device", and no way to sign itself out from here. */
const CURRENT_SESSION = 'customer-s1'

const minutesAgo = (minutes: number) =>
	new Date(Date.now() - minutes * 60_000).toISOString()

/** The person's customer sessions (IAM-22); this browser is the current one. */
const SESSIONS: Session[] = [
	{
		can: {
			sign_out: {
				allowed: false,
				reason:
					'This is the device you are using. Sign out from the account menu.',
			},
		},
		device: 'Chrome on Windows',
		last_used_at: minutesAgo(0),
		location: 'São Paulo, Brasil',
		session_id: 'customer-s1',
	},
	{
		can: SIGN_OUT_ALLOWED,
		device: 'Safari on iOS',
		last_used_at: minutesAgo(40),
		location: 'São Paulo, Brasil',
		session_id: 'customer-s2',
	},
	{
		can: SIGN_OUT_ALLOWED,
		device: 'Safari on macOS',
		last_used_at: minutesAgo(3 * 24 * 60),
		location: 'Campinas, Brasil',
		session_id: 'customer-s3',
	},
]

/**
 * One row per device: what it is, where, when it was last used — and a way
 * to sign it out. Signing out every other device asks first.
 */
function SignedInDevices() {
	const [sessions, setSessions] = useState(SESSIONS)
	const [confirming, setConfirming] = useState(false)
	const [signingOut, setSigningOut] = useState<Session | null>(null)
	const isCurrent = (session: Session) => session.session_id === CURRENT_SESSION
	const hasOtherSessions = sessions.some((session) => !isCurrent(session))

	return (
		<>
			<List
				ariaLabel="Where you’re signed in"
				divided
				footerSection={
					hasOtherSessions ? (
						<Flex justify="end">
							<Button
								onClick={() => setConfirming(true)}
								size="sm"
								variant="outline"
							>
								Sign out everywhere else
							</Button>
						</Flex>
					) : null
				}
				gap="none"
				itemKey="session_id"
				items={sessions}
				renderItem={(session) => {
					const current = isCurrent(session)
					const mobile = /iOS|Android/.test(session.device)

					return (
						<Flex
							align="center"
							gap="sm"
							justify="between"
						>
							<Identity
								description={
									<>
										{session.location} ·{' '}
										{current ? (
											'This device, active now'
										) : (
											<>
												Active{' '}
												<DateText
													inheritColor
													live
													size="inherit"
													value={session.last_used_at}
													variant="relative"
												/>
											</>
										)}
									</>
								}
								media={
									<Avatar
										alt=""
										size="sm"
										variant="square"
									>
										{mobile ? (
											<SmartphoneIcon size={14} />
										) : (
											<LaptopIcon size={14} />
										)}
									</Avatar>
								}
								size="sm"
								title={session.device}
							/>
							<Button
								ariaLabel={`Sign out ${session.device}`}
								disabledReason={reasonOf(session.can.sign_out)}
								onClick={() => setSigningOut(session)}
								size="sm"
								variant="ghost"
							>
								Sign out
							</Button>
						</Flex>
					)
				}}
			/>
			<Confirm
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Sign out everywhere else"
				description="Every other device is signed out at its next refresh. This one stays signed in."
				onClose={() => setConfirming(false)}
				onConfirm={() => setSessions((current) => current.filter(isCurrent))}
				open={confirming}
				title="Sign out of every other device?"
			/>
			<Confirm
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Sign out"
				description="That device is signed out at its next refresh. You can sign in on it again any time."
				onClose={() => setSigningOut(null)}
				onConfirm={() => {
					const leaving = signingOut
					setSessions((current) =>
						current.filter((row) => row.session_id !== leaving?.session_id),
					)
					toast.success(`${leaving?.device ?? 'The device'} is signed out`)
				}}
				open={signingOut !== null}
				title={`Sign out ${signingOut?.device ?? 'this device'}?`}
			/>
		</>
	)
}

function PrivacySection() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Switch
				defaultChecked
				description="Your reviews and lists, under your first name."
				label="Public profile"
			/>
			<Switch
				description="Show friends which stores you ordered from."
				label="Share activity with friends"
			/>
			<Flex
				align="stretch"
				direction="column"
				gap="xs"
			>
				<Typography
					component="span"
					size="sm"
					weight="medium"
				>
					Signed-in devices
				</Typography>
				<SignedInDevices />
			</Flex>
			<Flex
				align="center"
				justify="between"
			>
				<Flex
					align="stretch"
					direction="column"
					gap="none"
				>
					<Typography
						component="span"
						size="sm"
						weight="medium"
					>
						Download your data
					</Typography>
					<Typography
						component="span"
						size="sm"
						variant="muted"
					>
						Orders, addresses and reviews, as one file.
					</Typography>
				</Flex>
				<Button
					size="sm"
					variant="outline"
				>
					Request
				</Button>
			</Flex>
		</Flex>
	)
}

/** Each language named in itself, so a reader finds theirs in any UI. */
const LANGUAGES = [
	{
		label: 'English',
		value: 'en',
	},
	{
		label: 'Español',
		value: 'es',
	},
	{
		label: 'Português (Brasil)',
		value: 'pt-BR',
	},
]

/**
 * The language applies the moment it is picked, like the switches beside it:
 * a second Save on the screen would be a second primary button.
 */
function LanguageField() {
	const [language, setLanguage] = useState<string | null>('en')

	return (
		<Form.Field
			description="Amounts and dates follow it."
			label="Language"
		>
			<Select
				clearable={false}
				mode="single"
				onChange={setLanguage}
				optionLabel="label"
				options={LANGUAGES}
				optionValue="value"
				value={language}
			/>
		</Form.Field>
	)
}

function LanguageSection() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<LanguageField />
			<Switch
				description="Bigger text and higher contrast across the app."
				label="Larger text"
			/>
		</Flex>
	)
}

/**
 * What deleting the account reaches, as `GET /me/impact?action=delete`
 * answers it: the true totals per kind with a sample, the credit that is
 * lost, and that it cannot be undone.
 */
const DELETE_ACCOUNT_IMPACT: ActionImpactData = {
	action: 'delete',
	blocking: [],
	impacted: [
		{
			count: 148,
			kind: 'order',
			sample: [
				{
					id: 'o-4821',
					label: 'Order #4821 · Padaria Aurora',
				},
				{
					id: 'o-4790',
					label: 'Order #4790 · Forno Vila Madalena',
				},
			],
		},
		{
			count: 3,
			kind: 'address',
			sample: [
				{
					id: 'a-home',
					label: 'Home · Rua Harmonia, 412',
				},
				{
					id: 'a-work',
					label: 'Work · Av. Paulista, 1578',
				},
				{
					id: 'a-mum',
					label: 'Mum’s · Rua Girassol, 88',
				},
			],
		},
		{
			count: 2,
			kind: 'payment_method',
			sample: [
				{
					id: 'pm-pix',
					label: 'Pix',
				},
				{
					id: 'pm-4242',
					label: 'Card ending 4242',
				},
			],
		},
	],
	notice: `Your ${money(3000)} of Acme credit is lost with the account.`,
	reversible: false,
}

function deleteKindLabel(kind: string, total: number): string | undefined {
	if (kind === 'order') {
		return plural(total, {
			one: 'order and its receipt are erased',
			other: 'orders and their receipts are erased',
		})
	}
	if (kind === 'address') {
		return plural(total, {
			one: 'saved address is erased',
			other: 'saved addresses are erased',
		})
	}
	if (kind === 'payment_method') {
		return plural(total, {
			one: 'payment method is removed',
			other: 'payment methods are removed',
		})
	}
	return undefined
}

/**
 * The account's one dangerous action: red outline with the trash icon, never
 * the filled button of the screen, and through the impact read — irreversible,
 * so the red confirm waits for the statement to be ticked.
 */
function DangerSection() {
	const [open, setOpen] = useState(false)
	const impact = useMockOutcome(DELETE_ACCOUNT_IMPACT, 'success')

	return (
		<>
			<Flex>
				<Button
					leftSection={<Trash2Icon size={14} />}
					onClick={() => setOpen(true)}
					size="sm"
					variant="outline-destructive"
				>
					Delete my account
				</Button>
			</Flex>
			<ActionImpact
				action="delete"
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Delete my account"
				description="You are signed out everywhere and nobody can sign in to this account again."
				impact={impact}
				kindLabel={deleteKindLabel}
				onClose={() => setOpen(false)}
				onConfirm={() => setOpen(false)}
				open={open}
				title="Delete your Acme account?"
			/>
		</>
	)
}

const SECTIONS = [
	{
		description: 'How we reach you and what couriers see on the order.',
		icon: UserIcon,
		id: 'account',
		label: 'Account',
		render: () => <AccountForm />,
	},
	{
		description: 'Order updates are always on; everything else is your choice.',
		icon: BellIcon,
		id: 'notifications',
		label: 'Notifications',
		render: () => <NotificationsSection />,
	},
	{
		description: 'What others see, and what we keep.',
		icon: LockIcon,
		id: 'privacy',
		label: 'Privacy and security',
		render: () => <PrivacySection />,
	},
	{
		description: 'Language and how amounts and dates are written.',
		icon: GlobeIcon,
		id: 'language',
		label: 'Language and region',
		render: () => <LanguageSection />,
	},
	{
		description:
			'Deleting removes your orders, addresses and credit. It cannot be undone.',
		icon: Trash2Icon,
		id: 'delete',
		label: 'Delete account',
		render: () => <DangerSection />,
	},
]

/**
 * Configuration is a dialog over the page it was opened from, never a route:
 * the rail of ghost buttons picks the section, the pane shows it
 * under a bordered header with the close button, and only the pane scrolls.
 */
function SettingsModal() {
	const [open, setOpen] = useState(true)
	const [sectionId, setSectionId] = useState('account')
	const section =
		SECTIONS.find((candidate) => candidate.id === sectionId) ?? SECTIONS[0]

	return (
		<Modal
			onChange={setOpen}
			open={open}
			size="xl"
		>
			<Modal.Rail title="Settings">
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					{SECTIONS.map((candidate) => (
						<Button
							align="start"
							block
							current={candidate.id === section.id && 'page'}
							key={candidate.id}
							leftSection={<candidate.icon size={16} />}
							onClick={() => setSectionId(candidate.id)}
							variant="ghost"
						>
							{candidate.label}
						</Button>
					))}
				</Flex>
			</Modal.Rail>
			<Modal.Header
				bordered
				closable
			>
				<Modal.Header.Title>{section.label}</Modal.Header.Title>
				<Modal.Header.Description>
					{section.description}
				</Modal.Header.Description>
			</Modal.Header>
			<Modal.Body>{section.render()}</Modal.Body>
		</Modal>
	)
}

export function Settings({ variant }: { variant: SettingsVariant }) {
	if (variant === 'anchored') {
		return (
			<ConsumerShell>
				<Layout.Content span={1}>
					<Flex
						align="stretch"
						direction="column"
						gap="md"
					>
						<Typography
							component="h1"
							size="xl"
							weight="semibold"
						>
							Settings
						</Typography>
						{/*
						 * The index is its own pane, so it stays in view while the
						 * sections scroll under it; each section carries the id its
						 * link points at, and the index follows the scroll. The
						 * sections scroll in their own pane, below the app header
						 * rather than under it, so a jump lands flush with the pane.
						 */}
						<AnchorNav
							defaultActiveId="account"
							items={SECTIONS.map((section) => ({
								id: section.id,
								label: section.label,
							}))}
							offset="none"
						/>
					</Flex>
				</Layout.Content>
				<Layout.Content span={3}>
					<Page width="form">
						{SECTIONS.map((section) => (
							<Page.Content
								id={section.id}
								key={section.id}
							>
								<Section
									description={section.description}
									title={section.label}
								>
									{section.render()}
								</Section>
							</Page.Content>
						))}
					</Page>
				</Layout.Content>
			</ConsumerShell>
		)
	}

	// The modal opens from the account hub, where "Settings" is one of the rows.
	return (
		<>
			<Profile variant="account-hub" />
			<SettingsModal />
		</>
	)
}
