import {
	CameraIcon,
	KeyRoundIcon,
	LaptopIcon,
	LogOutIcon,
	SettingsIcon,
	SmartphoneIcon,
	UserRoundIcon,
} from '@turystack/react-icons'
import {
	AccountMenu,
	ActionMenu,
	Avatar,
	Button,
	Card,
	Confirm,
	DateText,
	Flex,
	Form,
	Grid,
	Input,
	Layout,
	Page,
	Select,
	Switch,
	Table,
	type TableColumns,
	Typography,
} from '@turystack/react-ui'
import { type FormEvent, useEffect, useState } from 'react'

import { HomeOverview } from './app-shell'
import { phoneNumber, TIME_ZONE_OPTIONS } from './copy'
import { ALLOWED, ME, reasonOf, refused, type Verdict } from './crm-data'
import { CrmShell } from './crm-shell'

/**
 * The signed-in person.
 *
 * `page` is My profile: one narrow column, the width of a form, reached from
 * the account menu and left by the link back above its title — details
 * (a Form in a Grid), password and two-step verification, and the sessions
 * signed in right now (a Table).
 * `account-menu` is how people get there — the avatar at the end of the
 * header, open: who you are, Profile and Settings, and the way out. The
 * theme is not there: it is in Settings.
 */
export type ProfileVariant = 'page' | 'account-menu'

const now = Date.now()
const hoursAgo = (hours: number) =>
	new Date(now - hours * 3_600_000).toISOString()

/** A `session` row: where the person is signed in, and when it was last used. */
type Session = {
	device: string
	ip_address: string
	last_used_at: string
	location: string
	session_id: string
	/** The session's verdict on signing it out, as the sessions read returns it. */
	can: {
		revoke: Verdict
	}
}

/** The session the access token carries: "This device". */
const CURRENT_SESSION = 's1'

const SESSIONS: Session[] = [
	{
		can: {
			revoke: refused(
				'This is the device you are using. Sign out from the account menu instead.',
			),
		},
		device: 'Chrome on macOS',
		ip_address: '189.40.12.77',
		last_used_at: hoursAgo(0),
		location: 'São Paulo, Brazil',
		session_id: 's1',
	},
	{
		can: {
			revoke: ALLOWED,
		},
		device: 'Safari on iOS',
		ip_address: '177.92.4.18',
		last_used_at: hoursAgo(2),
		location: 'São Paulo, Brazil',
		session_id: 's2',
	},
	{
		can: {
			revoke: ALLOWED,
		},
		device: 'Edge on Windows',
		ip_address: '200.155.3.9',
		last_used_at: hoursAgo(15 * 24),
		location: 'Campinas, Brazil',
		session_id: 's3',
	},
]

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

/** The phone on file, written as a person reads it: "+55 11 98765-4321". */
const STORED_PHONE = phoneNumber('+5511987654321')

/** A phone as `user.phone` stores it: `+` and digits, or nothing. */
const E164 = /^\+[1-9]\d{7,14}$/

/**
 * The person's details, two to a row under the photo. The email is the
 * sign-in, so it is shown but only an admin changes it.
 */
function PersonalDetails() {
	const [name, setName] = useState<string | null>(ME.name)
	const [phone, setPhone] = useState<string | null>(STORED_PHONE)
	const [language, setLanguage] = useState<string | null>('en')
	const [zone, setZone] = useState<string | null>('America/Sao_Paulo')
	const [errors, setErrors] = useState<{
		name?: string
		phone?: string
	}>({})

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		const typed = (phone ?? '').replace(/[\s().-]/g, '')
		const trimmedName = name?.trim()
		const internationalPhone = E164.test(typed)

		setErrors({
			name: trimmedName ? undefined : 'Enter your name.',
			phone:
				typed && !internationalPhone
					? 'Use the international format, starting with +.'
					: undefined,
		})
	}

	return (
		<Form onSubmit={submit}>
			<Flex
				align="center"
				gap="md"
			>
				<Avatar
					alt={ME.name}
					size="lg"
				>
					{ME.initials}
				</Avatar>
				<Button
					leftSection={<CameraIcon size={16} />}
					size="sm"
					variant="outline"
				>
					Change photo
				</Button>
			</Flex>
			<Grid
				columns={2}
				gap="md"
			>
				<Form.Field
					error={errors.name}
					label={{
						content: 'Name',
						required: true,
					}}
				>
					<Input
						autoComplete="name"
						onChange={(value) => {
							setName(value)
							setErrors((current) => ({
								...current,
								name: undefined,
							}))
						}}
						value={name}
					/>
				</Form.Field>
				<Form.Field
					description="Ask an admin to change it."
					label="Email"
				>
					<Input
						autoComplete="email"
						inputMode="email"
						readOnly
						value={ME.email}
					/>
				</Form.Field>
				<Form.Field
					error={errors.phone}
					label="Phone"
				>
					<Input
						autoComplete="tel"
						inputMode="tel"
						onChange={(value) => {
							setPhone(value)
							setErrors((current) => ({
								...current,
								phone: undefined,
							}))
						}}
						placeholder="+1 202 555 0143"
						value={phone}
					/>
				</Form.Field>
				<Form.Field label="Language">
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
				<Form.Field label="Time zone">
					<Select
						clearable={false}
						mode="single"
						onChange={setZone}
						optionLabel="label"
						options={TIME_ZONE_OPTIONS}
						optionValue="value"
						searchable
						value={zone}
					/>
				</Form.Field>
			</Grid>
			<Flex
				align="center"
				gap="sm"
				justify="end"
				wrap="wrap"
			>
				<Button
					onClick={() => {
						setName(ME.name)
						setPhone(STORED_PHONE)
						setLanguage('en')
						setZone('America/Sao_Paulo')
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

/** Where you're signed in: each device, where it was, when it was last used. */
function Sessions() {
	const [sessions, setSessions] = useState(SESSIONS)
	const [revoking, setRevoking] = useState<Session | null>(null)
	const [confirmingAll, setConfirmingAll] = useState(false)
	const isCurrent = (session: Session) => session.session_id === CURRENT_SESSION

	const columns: TableColumns<Session> = [
		{
			key: 'device',
			label: 'Device',
			selector: (session) => {
				const mobile = /iOS|Android/.test(session.device)

				return (
					<Flex
						align="center"
						gap="sm"
					>
						<Avatar
							alt=""
							size="sm"
							variant="square"
						>
							{mobile ? <SmartphoneIcon size={14} /> : <LaptopIcon size={14} />}
						</Avatar>
						<Flex
							align="stretch"
							direction="column"
							gap="none"
						>
							<Typography
								size="sm"
								truncate
								weight="medium"
							>
								{session.device}
							</Typography>
							<Typography
								size="xs"
								tabular
								truncate
								variant="muted"
							>
								{isCurrent(session)
									? `This device · ${session.location}`
									: `${session.location} · ${session.ip_address}`}
							</Typography>
						</Flex>
					</Flex>
				)
			},
			// Which device the row is stays in view while the rest scrolls.
			sticky: 'left',
			width: 280,
		},
		{
			key: 'last_used_at',
			label: 'Last active',
			selector: (session) =>
				isCurrent(session) ? (
					<Typography
						size="sm"
						variant="muted"
					>
						Active now
					</Typography>
				) : (
					<DateText
						live
						muted
						size="sm"
						value={session.last_used_at}
						variant="relative"
					/>
				),
			width: 140,
		},
		{
			align: 'center',
			fixedWidth: true,
			key: 'actions',
			selector: (session) => (
				<ActionMenu
					actions={[
						{
							disabledReason: reasonOf(session.can.revoke),
							id: 'sign-out',
							label: 'Sign out of this device',
							leftSection: <LogOutIcon size={14} />,
							onSelect: () => setRevoking(session),
							variant: 'destructive',
						},
					]}
					ariaLabel={`Options for ${session.device}`}
				/>
			),
			sticky: 'right',
			width: 52,
		},
	]
	const hasOtherSessions = sessions.some((session) => !isCurrent(session))

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Table
				columns={columns}
				density="compact"
				itemKey="session_id"
				items={sessions}
				layoutWidth={280 + 140 + 52}
				rowName={(session) => session.device}
			/>
			<Flex justify="end">
				<Button
					disabledReason={
						hasOtherSessions
							? undefined
							: 'You are signed in on this device only.'
					}
					onClick={() => setConfirmingAll(true)}
					size="sm"
					variant="outline"
				>
					Sign out everywhere else
				</Button>
			</Flex>
			<Confirm
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Sign out"
				description={`${revoking?.device ?? 'That device'} is signed out at its next request and has to sign in again. This device stays signed in.`}
				onClose={() => setRevoking(null)}
				onConfirm={() =>
					setSessions((current) =>
						current.filter((row) => row.session_id !== revoking?.session_id),
					)
				}
				open={revoking !== null}
				title={`Sign out of ${revoking?.device ?? 'this device'}?`}
			/>
			<Confirm
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Sign out everywhere else"
				description="Every other device is signed out at its next request and has to sign in again. This one stays signed in."
				onClose={() => setConfirmingAll(false)}
				onConfirm={() => setSessions((current) => current.filter(isCurrent))}
				open={confirmingAll}
				title="Sign out of every other device?"
			/>
		</Flex>
	)
}

function MyProfile() {
	return (
		<Page width="form">
			<Page.Header
				back={{
					href: '#home',
					label: 'Home',
				}}
				description="How you appear to your team, and how you sign in."
				title="My profile"
			/>
			<Page.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>Personal details</Card.Title>
						</Card.Header>
						<Card.Content>
							<PersonalDetails />
						</Card.Content>
					</Card>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>Password and security</Card.Title>
						</Card.Header>
						<Card.Content>
							<Flex
								align="stretch"
								direction="column"
								gap="md"
							>
								<Flex
									align="center"
									gap="md"
									justify="between"
								>
									<Flex
										align="stretch"
										direction="column"
										gap="none"
									>
										<Typography
											size="sm"
											weight="medium"
										>
											Password
										</Typography>
										<Flex
											align="center"
											gap="xs"
										>
											<Typography
												size="sm"
												variant="muted"
											>
												Last changed
											</Typography>
											<DateText
												format="d MMMM yyyy"
												muted
												size="sm"
												value={new Date(2026, 5, 3)}
											/>
										</Flex>
									</Flex>
									<Button
										leftSection={<KeyRoundIcon size={16} />}
										size="sm"
										variant="outline"
									>
										Change password
									</Button>
								</Flex>
								<Switch
									bordered
									defaultChecked
									description="A code from your authenticator app at every sign-in."
									label="Two-step verification"
								/>
							</Flex>
						</Card.Content>
					</Card>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>Where you’re signed in</Card.Title>
						</Card.Header>
						<Card.Content>
							<Sessions />
						</Card.Content>
					</Card>
				</Flex>
			</Page.Content>
		</Page>
	)
}

/**
 * The avatar's menu, open. It opens once mounted rather than while mounting:
 * the scenario click that showed this screen is still on its way to the
 * document, and a menu open in the first render would close on it.
 */
function OpenAccountMenu() {
	const [open, setOpen] = useState(false)
	useEffect(() => {
		setOpen(true)
	}, [])

	return (
		<AccountMenu
			greeting
			items={[
				{
					id: 'profile',
					label: 'My profile',
					leftSection: <UserRoundIcon size={16} />,
					onSelect: () => undefined,
				},
				{
					id: 'settings',
					label: 'Settings',
					leftSection: <SettingsIcon size={16} />,
					onSelect: () => undefined,
				},
			]}
			onEditAvatar={() => undefined}
			onOpenChange={setOpen}
			onSignOut={() => undefined}
			open={open}
			trigger="avatar"
			user={{
				email: ME.email,
				name: ME.name,
			}}
		/>
	)
}

export function Profile({ variant }: { variant: ProfileVariant }) {
	if (variant === 'account-menu') {
		return (
			<CrmShell
				account={<OpenAccountMenu />}
				active="home"
			>
				<HomeOverview />
			</CrmShell>
		)
	}

	return (
		<CrmShell active="home">
			<Layout.Content maxWidth="lg">
				<MyProfile />
			</Layout.Content>
		</CrmShell>
	)
}
