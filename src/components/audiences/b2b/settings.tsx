import type { DataOutcome } from '@turystack/react-hooks'
import {
	BellIcon,
	Building2Icon,
	CirclePauseIcon,
	CirclePlayIcon,
	CreditCardIcon,
	FileTextIcon,
	ImportIcon,
	MailIcon,
	MonitorIcon,
	MoonIcon,
	PlugIcon,
	RouteIcon,
	SendIcon,
	SunIcon,
	Trash2Icon,
	UserPlusIcon,
	UserRoundIcon,
	UsersIcon,
} from '@turystack/react-icons'
import {
	ActionImpact,
	type ActionImpactData,
	ActionMenu,
	Avatar,
	Badge,
	Box,
	Button,
	Card,
	Confirm,
	DateText,
	EmptyState,
	Flex,
	Form,
	Grid,
	Identity,
	Input,
	Modal,
	Select,
	Table,
	type TableColumns,
	Tabs,
	Textarea,
	Typography,
} from '@turystack/react-ui'
import { type FormEvent, type ReactNode, useState } from 'react'

import { HomeOverview } from './app-shell'
import { count, phoneNumber, plural, TIME_ZONE_OPTIONS } from './copy'
import {
	ALLOWED,
	type CountsRead,
	initialsOf,
	ME,
	reasonOf,
	refused,
	type Verdict,
} from './crm-data'
import { CrmShell } from './crm-shell'

/**
 * Settings: never a route, always a tall modal over the page
 * the reader was on. A rail on the left lists every section, grouped, as
 * ghost buttons with the open one marked; the pane's header names the open
 * section and says what it holds. `users` opens on who has access,
 * `company-profile` on how the company appears, `system` on the theme — the
 * one place it lives, so the account menu carries no appearance row.
 */
export type SettingsVariant = 'users' | 'company-profile' | 'system'

type SettingsSectionId =
	| 'profile'
	| 'notifications'
	| 'system'
	| 'company-profile'
	| 'users'
	| 'billing'
	| 'pipelines'
	| 'import-export'
	| 'connected-apps'

type SettingsSection = {
	description: string
	icon: ReactNode
	id: SettingsSectionId
	label: string
}

/** Every section of Settings, in the groups the rail shows them in. */
const SETTINGS_GROUPS: {
	label: string
	sections: SettingsSection[]
}[] = [
	{
		label: 'Personal',
		sections: [
			{
				description: 'How you appear to your team.',
				icon: <UserRoundIcon size={16} />,
				id: 'profile',
				label: 'My profile',
			},
			{
				description: 'What reaches you, and where.',
				icon: <BellIcon size={16} />,
				id: 'notifications',
				label: 'Notifications',
			},
			{
				description: 'Theme and language on this device.',
				icon: <MonitorIcon size={16} />,
				id: 'system',
				label: 'System',
			},
		],
	},
	{
		label: 'Workspace',
		sections: [
			{
				description:
					'How Acme Logistics appears on quotes, invoices and emails.',
				icon: <Building2Icon size={16} />,
				id: 'company-profile',
				label: 'Company profile',
			},
			{
				description: 'Who has access, with which role, in which team.',
				icon: <UsersIcon size={16} />,
				id: 'users',
				label: 'Users',
			},
			{
				description: 'Plan, seats and invoices.',
				icon: <CreditCardIcon size={16} />,
				id: 'billing',
				label: 'Billing',
			},
		],
	},
	{
		label: 'Data',
		sections: [
			{
				description: 'The stages each pipeline moves a deal through.',
				icon: <RouteIcon size={16} />,
				id: 'pipelines',
				label: 'Pipelines',
			},
			{
				description: 'Bring records in from a file, or take them out.',
				icon: <ImportIcon size={16} />,
				id: 'import-export',
				label: 'Import and export',
			},
		],
	},
	{
		label: 'Integrations',
		sections: [
			{
				description: 'Inbox, calendar and the apps that read your records.',
				icon: <PlugIcon size={16} />,
				id: 'connected-apps',
				label: 'Connected apps',
			},
		],
	},
]

const SETTINGS_SECTIONS = SETTINGS_GROUPS.flatMap((group) => group.sections)

/** The workspace's roles, as IAM lists them for this organization. */
const ROLES = [
	{
		description: 'Everything, including billing and users.',
		name: 'Admin',
		role_id: 'role-admin',
	},
	{
		description: 'Owns the team’s pipeline and its forecasts.',
		name: 'Sales manager',
		role_id: 'role-sales-manager',
	},
	{
		description: 'Works their own leads, contacts and deals.',
		name: 'Sales rep',
		role_id: 'role-sales-rep',
	},
	{
		description: 'Sees everything, changes nothing.',
		name: 'Read only',
		role_id: 'role-read-only',
	},
]

/** The teams are workspaces: a membership is scoped to one, or to all. */
const TEAMS = [
	{
		name: 'Enterprise',
		workspace_id: 'ws-enterprise',
	},
	{
		name: 'Mid-market',
		workspace_id: 'ws-mid-market',
	},
	{
		name: 'Finance',
		workspace_id: 'ws-finance',
	},
]

/** A person with access to the organization (IAM `membership`). */
type Membership = {
	created_at: string
	membership_id: string
	role_id: string
	status: 'active' | 'suspended'
	user: {
		email: string
		name: string
		user_id: string
	}
	/** null is the whole organization. */
	workspace_id: string | null
}

/** An offer of access nobody accepted yet (IAM `invitation`). */
type Invitation = {
	created_at: string
	email: string
	expires_at: string
	invitation_id: string
	role_id: string
	status: 'pending'
	workspace_id: string | null
}

const USERS: Membership[] = [
	{
		created_at: '2025-03-04T12:00:00.000Z',
		membership_id: 'm-melissa',
		role_id: 'role-admin',
		status: 'active',
		user: {
			email: ME.email,
			name: ME.name,
			user_id: 'u-melissa',
		},
		workspace_id: null,
	},
	{
		created_at: '2025-06-18T12:00:00.000Z',
		membership_id: 'm-ana',
		role_id: 'role-sales-manager',
		status: 'active',
		user: {
			email: 'alice.ramos@acme.example',
			name: 'Alice Ramos',
			user_id: 'u-ana',
		},
		workspace_id: 'ws-enterprise',
	},
	{
		created_at: '2025-11-02T12:00:00.000Z',
		membership_id: 'm-diego',
		role_id: 'role-sales-rep',
		status: 'active',
		user: {
			email: 'diego.almeida@acme.example',
			name: 'Diego Almeida',
			user_id: 'u-diego',
		},
		workspace_id: 'ws-mid-market',
	},
	{
		created_at: '2026-01-12T12:00:00.000Z',
		membership_id: 'm-paula',
		role_id: 'role-sales-rep',
		status: 'active',
		user: {
			email: 'paula.moraes@acme.example',
			name: 'Paula Moraes',
			user_id: 'u-paula',
		},
		workspace_id: 'ws-mid-market',
	},
	{
		created_at: '2026-02-23T12:00:00.000Z',
		membership_id: 'm-jonas',
		role_id: 'role-read-only',
		status: 'active',
		user: {
			email: 'jonas.vieira@acme.example',
			name: 'Jonas Vieira',
			user_id: 'u-jonas',
		},
		workspace_id: 'ws-finance',
	},
	{
		created_at: '2025-09-09T12:00:00.000Z',
		membership_id: 'm-lucas',
		role_id: 'role-sales-rep',
		status: 'suspended',
		user: {
			email: 'lucas.prado@acme.example',
			name: 'Lucas Prado',
			user_id: 'u-lucas',
		},
		workspace_id: 'ws-enterprise',
	},
]

const INVITATIONS: Invitation[] = [
	{
		created_at: '2026-09-22T12:00:00.000Z',
		email: 'renata.souza@acme.example',
		expires_at: '2026-09-29T12:00:00.000Z',
		invitation_id: 'i-renata',
		role_id: 'role-sales-rep',
		status: 'pending',
		workspace_id: 'ws-enterprise',
	},
	{
		created_at: '2026-09-24T12:00:00.000Z',
		email: 'tiago.nunes@acme.example',
		expires_at: '2026-10-01T12:00:00.000Z',
		invitation_id: 'i-tiago',
		role_id: 'role-read-only',
		status: 'pending',
		workspace_id: 'ws-finance',
	},
]

const SEATS = 10

/** The verbs a membership publishes a verdict for. */
type MembershipCan = {
	remove: Verdict
	suspend: Verdict
}

/**
 * `GET /memberships/counts?by=status` (invitations counted as their own
 * status): every value keyed, zero included. The tabs and the seats line read
 * it; nothing counts the rows a table loaded.
 */
const USER_STATUS_COUNTS: CountsRead<'active' | 'invited' | 'suspended'> = {
	by: {
		active: 5,
		invited: 2,
		suspended: 1,
	},
	field: 'status',
	total: 8,
}

/** The signed-in reader: their own row reads "You" and has no controls. */
const MY_USER_ID = 'u-melissa'

const roleName = (role_id: string) =>
	ROLES.find((role) => role.role_id === role_id)?.name ?? role_id

const scopeName = (workspace_id: string | null) =>
	workspace_id
		? (TEAMS.find((team) => team.workspace_id === workspace_id)?.name ??
			workspace_id)
		: 'Whole organization'

/**
 * A read-only cell, inset so its text lines up with the role Selects in the
 * same column.
 */
function CellText({ children }: { children: ReactNode }) {
	return (
		<Box
			paddingX="sm"
			paddingY="sm"
		>
			<Typography size="sm">{children}</Typography>
		</Box>
	)
}

function PlainText({ children }: { children: ReactNode }) {
	return <Typography size="sm">{children}</Typography>
}

function AddedOn({ at }: { at: string }) {
	return (
		<Typography
			size="sm"
			variant="muted"
		>
			<DateText
				inheritColor
				size="inherit"
				value={at}
				variant="date"
			/>
		</Typography>
	)
}

/**
 * What a membership's verdicts are, as the members read returns them: your own
 * row refuses every change, because an organization never loses its last
 * administrator by accident.
 */
function membershipCan(membership: Membership): MembershipCan {
	if (membership.user.user_id === MY_USER_ID) {
		const self = refused(
			"You can't remove yourself. Ask another administrator.",
		)

		return {
			remove: self,
			suspend: refused(
				"You can't suspend yourself. Ask another administrator.",
			),
		}
	}

	return {
		remove: ALLOWED,
		suspend: ALLOWED,
	}
}

/**
 * What removing a member reaches, as the membership's impact read answers
 * it: their open deals go back to the pool for reassignment, and the
 * sessions they have open are signed out.
 */
function removalImpact(membership: Membership): DataOutcome<ActionImpactData> {
	return {
		data: {
			action: 'remove',
			blocking: [],
			impacted: [
				{
					count: 7,
					kind: 'deal',
					sample: [
						{
							id: 'D-1051',
							label: 'Initech — onboarding package',
						},
						{
							id: 'D-1047',
							label: 'Wayne — 40 new stores',
						},
						{
							id: 'D-1063',
							label: 'Tyrell — fleet telemetry',
						},
					],
				},
				{
					count: 2,
					kind: 'session',
					sample: [
						{
							id: 's1',
							label: 'Chrome on macOS · São Paulo',
						},
						{
							id: 's2',
							label: 'Safari on iPhone · São Paulo',
						},
					],
				},
			],
			notice: `${membership.user.name}’s activities and notes stay on the records, signed with their name.`,
			reversible: true,
		},
		refreshing: false,
		retry: () => undefined,
		status: 'success',
	}
}

function removalKindLabel(kind: string, total: number): string | undefined {
	if (kind === 'deal') {
		return plural(total, {
			one: 'open deal goes back to the pool to be reassigned',
			other: 'open deals go back to the pool to be reassigned',
		})
	}
	if (kind === 'session') {
		return plural(total, {
			one: 'session is signed out',
			other: 'sessions are signed out',
		})
	}
	return undefined
}

/** Column widths are minimums: below their sum the table scrolls sideways. */
const LAYOUT_WIDTH = 240 + 150 + 140 + 130 + 110 + 52

/** Who the row is: pinned on the left while the other columns scroll. */
function MemberIdentity({ membership }: { membership: Membership }) {
	return (
		<Identity
			action={
				membership.user.user_id === MY_USER_ID ? (
					<Typography
						size="xs"
						variant="muted"
					>
						You
					</Typography>
				) : undefined
			}
			description={membership.user.email}
			media={
				<Avatar
					alt=""
					size="sm"
				>
					{initialsOf(membership.user.name)}
				</Avatar>
			}
			size="sm"
			title={membership.user.name}
			variant="table"
		/>
	)
}

/**
 * Who has access: the role is a Select on everyone's row but your own; the
 * row's "…" holds suspend or reactivate and, last and red, remove — each
 * enabled or inert with the reason the membership's own verdict gives.
 */
function MembersTable({
	emptySection,
	items,
	onChange,
	onRemove,
}: {
	emptySection?: ReactNode
	items: Membership[]
	onChange: (membership: Membership, patch: Partial<Membership>) => void
	onRemove: (membership: Membership) => void
}) {
	const [removing, setRemoving] = useState<Membership | null>(null)

	const columns: TableColumns<Membership> = [
		{
			key: 'person',
			label: 'Member',
			selector: (membership) => <MemberIdentity membership={membership} />,
			sticky: 'left',
			width: 240,
		},
		{
			key: 'role',
			label: 'Role',
			selector: (membership) => (
				// Your own role is the same Select, locked with its reason: it
				// keeps the column's inset, and it stays focusable to say why.
				<Select
					ariaLabel={`Role of ${membership.user.name}`}
					clearable={false}
					disabledReason={
						membership.user.user_id === MY_USER_ID
							? "You can't change your own role"
							: undefined
					}
					mode="single"
					onChange={(role_id) => {
						if (role_id && role_id !== membership.role_id) {
							onChange(membership, {
								role_id,
							})
						}
					}}
					optionLabel="name"
					options={ROLES}
					optionValue="role_id"
					size="sm"
					value={membership.role_id}
					variant="ghost"
					width="auto"
				/>
			),
			width: 150,
		},
		{
			key: 'scope',
			label: 'Scope',
			selector: (membership) => (
				<PlainText>{scopeName(membership.workspace_id)}</PlainText>
			),
			width: 140,
		},
		{
			key: 'status',
			label: 'Status',
			selector: (membership) =>
				// Active is the resting state: text. Suspended is the exception.
				membership.status === 'active' ? (
					<PlainText>Active</PlainText>
				) : (
					<Badge
						dot
						size="sm"
						variant="warning"
					>
						Suspended
					</Badge>
				),
			width: 130,
		},
		{
			key: 'added',
			label: 'Added',
			selector: (membership) => <AddedOn at={membership.created_at} />,
			width: 110,
		},
		{
			align: 'center',
			fixedWidth: true,
			key: 'actions',
			selector: (membership) => {
				const can = membershipCan(membership)
				const active = membership.status === 'active'

				return (
					<ActionMenu
						actions={[
							{
								id: 'activity',
								label: 'View activity',
								leftSection: <FileTextIcon size={14} />,
								onSelect: () => undefined,
							},
							{
								disabledReason: reasonOf(can.suspend),
								divided: true,
								id: 'suspend',
								label: active ? 'Suspend access' : 'Reactivate access',
								leftSection: active ? (
									<CirclePauseIcon size={14} />
								) : (
									<CirclePlayIcon size={14} />
								),
								onSelect: () =>
									onChange(membership, {
										status: active ? 'suspended' : 'active',
									}),
							},
							{
								disabledReason: reasonOf(can.remove),
								divided: true,
								id: 'remove',
								label: 'Remove from organization',
								leftSection: <Trash2Icon size={14} />,
								onSelect: () => setRemoving(membership),
								variant: 'destructive',
							},
						]}
						ariaLabel={`Options for ${membership.user.name}`}
					/>
				)
			},
			sticky: 'right',
			width: 52,
		},
	]

	return (
		<>
			<Table
				columns={columns}
				density="compact"
				emptySection={emptySection}
				itemKey="membership_id"
				items={items}
				layoutWidth={LAYOUT_WIDTH}
				rowName={(membership) => membership.user.name}
			/>
			{removing ? (
				<ActionImpact
					action="remove"
					confirmProps={{
						variant: 'destructive',
					}}
					confirmText="Remove from organization"
					description="They lose access to Acme Logistics at once. You can invite them again later."
					impact={removalImpact(removing)}
					kindLabel={removalKindLabel}
					onClose={() => setRemoving(null)}
					onConfirm={() => onRemove(removing)}
					open
					title={`Remove ${removing.user.name}?`}
				/>
			) : null}
		</>
	)
}

/** Offers nobody accepted yet: the address, what it grants, when it lapses. */
function InvitationsTable({
	emptySection,
	items,
	onRevoke,
}: {
	emptySection: ReactNode
	items: Invitation[]
	onRevoke: (invitation: Invitation) => void
}) {
	const [revoking, setRevoking] = useState<Invitation | null>(null)

	const columns: TableColumns<Invitation> = [
		{
			key: 'person',
			label: 'Member',
			selector: (invitation) => (
				<Identity
					media={
						<Avatar
							alt=""
							size="sm"
						>
							<MailIcon size={14} />
						</Avatar>
					}
					size="sm"
					title={invitation.email}
					variant="table"
				/>
			),
			sticky: 'left',
			width: 240,
		},
		{
			key: 'role',
			label: 'Role',
			selector: (invitation) => (
				<CellText>{roleName(invitation.role_id)}</CellText>
			),
			width: 150,
		},
		{
			key: 'scope',
			label: 'Scope',
			selector: (invitation) => (
				<PlainText>{scopeName(invitation.workspace_id)}</PlainText>
			),
			width: 140,
		},
		{
			key: 'status',
			label: 'Status',
			selector: (invitation) => (
				// An invitation waits on someone: the exception that gets a badge.
				<Flex
					align="start"
					direction="column"
					gap="none"
				>
					<Badge
						dot
						size="sm"
						variant="warning"
					>
						Invited
					</Badge>
					<Flex
						align="center"
						gap="xs"
					>
						<Typography
							size="xs"
							variant="muted"
						>
							Expires
						</Typography>
						<DateText
							format="d MMM"
							muted
							size="xs"
							value={invitation.expires_at}
						/>
					</Flex>
				</Flex>
			),
			width: 130,
		},
		{
			key: 'added',
			label: 'Added',
			selector: (invitation) => <AddedOn at={invitation.created_at} />,
			width: 110,
		},
		{
			align: 'center',
			fixedWidth: true,
			key: 'actions',
			selector: (invitation) => (
				<ActionMenu
					actions={[
						{
							id: 'resend',
							label: 'Resend invitation',
							leftSection: <SendIcon size={14} />,
							onSelect: () => undefined,
						},
						{
							divided: true,
							id: 'revoke',
							label: 'Revoke invitation',
							leftSection: <Trash2Icon size={14} />,
							onSelect: () => setRevoking(invitation),
							variant: 'destructive',
						},
					]}
					ariaLabel={`Options for ${invitation.email}`}
				/>
			),
			sticky: 'right',
			width: 52,
		},
	]

	return (
		<>
			<Table
				columns={columns}
				density="compact"
				emptySection={emptySection}
				itemKey="invitation_id"
				items={items}
				layoutWidth={LAYOUT_WIDTH}
				rowName={(invitation) => invitation.email}
			/>
			{revoking ? (
				<Confirm
					confirmProps={{
						variant: 'destructive',
					}}
					confirmText="Revoke invitation"
					description="The link in the email stops working at once. You can send a new invitation later."
					onClose={() => setRevoking(null)}
					onConfirm={() => onRevoke(revoking)}
					open
					title={`Revoke the invitation to ${revoking.email}?`}
				/>
			) : null}
		</>
	)
}

/** Shaped like an address: something, an @, a domain with a dot. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The value of the Team select that grants the whole organization. */
const WHOLE_ORGANIZATION = 'whole-organization'

/**
 * Who to invite, with which role, into which team. Several addresses go in
 * one field, split on commas, spaces or new lines; Send names what is missing.
 */
function InviteForm({
	onCancel,
	onInvite,
}: {
	onCancel: () => void
	onInvite: (
		emails: string[],
		role_id: string,
		workspace_id: string | null,
	) => void
}) {
	const [emails, setEmails] = useState<string | null>(null)
	const [roleId, setRoleId] = useState<string | null>(null)
	const [teamId, setTeamId] = useState(WHOLE_ORGANIZATION)
	const role = ROLES.find((candidate) => candidate.role_id === roleId)
	const parsed = [
		...new Set(
			(emails ?? '')
				.split(/[\s,;]+/)
				.map((email) => email.trim().toLowerCase())
				.filter(Boolean),
		),
	]
	const refused = parsed.filter((email) => !EMAIL.test(email))
	// A short form: Send waits, inert, with the reason naming what is still
	// missing — the same rule as every short create (`UST-8`).
	const reason =
		parsed.length === 0
			? 'Add at least one email address to send invitations'
			: refused.length > 0
				? `Not an email address: ${refused.join(', ')}`
				: roleId
					? undefined
					: 'Choose a role to send invitations'

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		if (!reason && roleId) {
			onInvite(parsed, roleId, teamId === WHOLE_ORGANIZATION ? null : teamId)
		}
	}

	return (
		<Form onSubmit={submit}>
			<Form.Field
				description="Separate several with commas or new lines."
				label="Email addresses"
			>
				<Textarea
					onChange={setEmails}
					placeholder="name@company.com, another@company.com"
					rows={2}
					value={emails}
				/>
			</Form.Field>
			<Form.Field
				description={role?.description}
				label="Role"
			>
				<Select
					clearable={false}
					mode="single"
					onChange={setRoleId}
					optionLabel="name"
					options={ROLES}
					optionValue="role_id"
					placeholder="Choose a role"
					value={roleId}
				/>
			</Form.Field>
			<Form.Field label="Workspace">
				<Select
					clearable={false}
					mode="single"
					onChange={(value) => setTeamId(value ?? WHOLE_ORGANIZATION)}
					optionLabel="name"
					options={[
						{
							name: 'Whole organization',
							workspace_id: WHOLE_ORGANIZATION,
						},
						...TEAMS,
					]}
					optionValue="workspace_id"
					value={teamId}
				/>
			</Form.Field>
			<Flex
				align="center"
				gap="sm"
				justify="end"
				wrap="wrap"
			>
				<Button
					onClick={onCancel}
					variant="ghost"
				>
					Cancel
				</Button>
				<Button
					disabledReason={reason}
					type="submit"
				>
					Send invitations
				</Button>
			</Flex>
		</Form>
	)
}

function UsersArea() {
	const [tab, setTab] = useState('active')
	const [users, setUsers] = useState(USERS)
	const [invitations, setInvitations] = useState(INVITATIONS)
	const [inviting, setInviting] = useState(false)
	const active = users.filter((user) => user.status === 'active')
	const deactivated = users.filter((user) => user.status === 'suspended')
	const update = (target: Membership, patch: Partial<Membership>) =>
		setUsers((current) =>
			current.map((user) =>
				user.membership_id === target.membership_id
					? {
							...user,
							...patch,
						}
					: user,
			),
		)
	const remove = (target: Membership) =>
		setUsers((current) =>
			current.filter((user) => user.membership_id !== target.membership_id),
		)

	return (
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
				<Typography
					size="sm"
					tabular
					variant="muted"
				>
					{`${count(USER_STATUS_COUNTS.by.active)} of ${plural(SEATS, {
						one: '# seat',
						other: '# seats',
					})} in use on the Professional plan`}
				</Typography>
				<Button
					leftSection={<UserPlusIcon size={16} />}
					onClick={() => setInviting(true)}
				>
					Invite users
				</Button>
			</Flex>
			<Tabs
				justified={false}
				onChange={setTab}
				value={tab}
			>
				<Tabs.List
					ariaLabel="Users by status"
					justified={false}
				>
					<Tabs.Trigger
						count={USER_STATUS_COUNTS.by.active}
						value="active"
					>
						Active
					</Tabs.Trigger>
					<Tabs.Trigger
						count={USER_STATUS_COUNTS.by.invited}
						value="invited"
					>
						Invited
					</Tabs.Trigger>
					<Tabs.Trigger
						count={USER_STATUS_COUNTS.by.suspended}
						value="deactivated"
					>
						Suspended
					</Tabs.Trigger>
				</Tabs.List>
				<Tabs.Content value="active">
					<MembersTable
						items={active}
						onChange={update}
						onRemove={remove}
					/>
				</Tabs.Content>
				<Tabs.Content value="invited">
					<InvitationsTable
						emptySection={
							<EmptyState
								description="An invitation appears here until it is accepted or expires."
								headingLevel={2}
								size="sm"
								title="No invitations are waiting"
							/>
						}
						items={invitations}
						onRevoke={(invitation) =>
							setInvitations((current) =>
								current.filter(
									(row) => row.invitation_id !== invitation.invitation_id,
								),
							)
						}
					/>
				</Tabs.Content>
				<Tabs.Content value="deactivated">
					<MembersTable
						emptySection={
							<EmptyState
								description="A suspended member keeps their records but cannot sign in."
								headingLevel={2}
								size="sm"
								title="Nobody is suspended"
							/>
						}
						items={deactivated}
						onChange={update}
						onRemove={remove}
					/>
				</Tabs.Content>
			</Tabs>
			<Modal
				onChange={setInviting}
				open={inviting}
			>
				<Modal.Header closable>
					<Modal.Header.Title>Invite users</Modal.Header.Title>
					<Modal.Header.Description>
						{plural(SEATS - USER_STATUS_COUNTS.by.active, {
							one: '# seat left on the Professional plan',
							other: '# seats left on the Professional plan',
						})}
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<InviteForm
						onCancel={() => setInviting(false)}
						onInvite={(emails, role_id, workspace_id) => {
							setInvitations((current) => [
								...current,
								...emails.map((email) => ({
									created_at: new Date().toISOString(),
									email,
									expires_at: new Date(
										Date.now() + 7 * 86_400_000,
									).toISOString(),
									invitation_id: `i-${email}`,
									role_id,
									status: 'pending' as const,
									workspace_id,
								})),
							])
							setInviting(false)
							setTab('invited')
						}}
					/>
				</Modal.Body>
			</Modal>
		</Flex>
	)
}

/**
 * What deleting the workspace reaches, as its impact read answers it: every
 * record and every member — the true totals, a sample of each.
 */
const workspaceImpact: DataOutcome<ActionImpactData> = {
	data: {
		action: 'delete',
		blocking: [],
		impacted: [
			{
				count: 186,
				kind: 'deal',
				sample: [
					{
						id: 'D-1042',
						label: 'Northwind — 120 seats, annual',
					},
					{
						id: 'D-1039',
						label: 'Globex — fleet expansion',
					},
				],
			},
			{
				count: 1284,
				kind: 'contact',
				sample: [
					{
						id: 'c1',
						label: 'Rafael Menezes · Northwind Logistics',
					},
					{
						id: 'c2',
						label: 'Helena Prado · Globex Tours',
					},
				],
			},
			{
				count: 6,
				kind: 'member',
				sample: [
					{
						id: 'u-ana',
						label: 'Alice Ramos',
					},
					{
						id: 'u-diego',
						label: 'Diego Almeida',
					},
				],
			},
		],
		notice:
			'The Professional plan is cancelled; no further invoices are issued.',
		reversible: false,
	},
	refreshing: false,
	retry: () => undefined,
	status: 'success',
}

function workspaceKindLabel(kind: string, total: number): string | undefined {
	if (kind === 'deal') {
		return plural(total, {
			one: 'deal is deleted',
			other: 'deals are deleted',
		})
	}
	if (kind === 'contact') {
		return plural(total, {
			one: 'contact is deleted',
			other: 'contacts are deleted',
		})
	}
	if (kind === 'member') {
		return plural(total, {
			one: 'member loses access',
			other: 'members lose access',
		})
	}
	return undefined
}

/**
 * The danger zone's one action: outline, never the filled button of the pane
 * (Save changes is), and it goes through the impact read — it cannot be
 * undone, so the red confirm waits for the statement to be ticked.
 */
function DeleteWorkspace() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				leftSection={<Trash2Icon size={14} />}
				onClick={() => setOpen(true)}
				size="sm"
				variant="outline"
			>
				Delete workspace
			</Button>
			<ActionImpact
				action="delete"
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Delete workspace"
				description="Acme Logistics and everything in it is deleted for everyone, and nobody can sign in to it again."
				impact={workspaceImpact}
				kindLabel={workspaceKindLabel}
				onClose={() => setOpen(false)}
				open={open}
				title="Delete the Acme Logistics workspace?"
			/>
		</>
	)
}

/** One block of the company profile: a title, what it is for, its fields. */
function Section({
	children,
	description,
	title,
}: {
	children: ReactNode
	description: string
	title: string
}) {
	return (
		<Card>
			<Card.Header bordered>
				<Card.Title headingLevel={3}>{title}</Card.Title>
				<Card.Description>{description}</Card.Description>
			</Card.Header>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					{children}
				</Flex>
			</Card.Content>
		</Card>
	)
}

/**
 * The company profile as one form: every block saves together from the
 * footer, so the pane has one primary action, not one per card.
 */
function CompanyProfile() {
	return (
		<Form id="company-profile">
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<Section
					description="The name and contact people see on everything you send."
					title="General"
				>
					<Grid
						columns={2}
						gap="md"
					>
						<Form.Field
							label="Company name"
							name="company-profile-company-name"
						>
							<Input defaultValue="Acme Logistics Ltda." />
						</Form.Field>
						<Form.Field
							label="CNPJ"
							name="company-profile-cnpj"
						>
							<Input defaultValue="12.345.678/0001-90" />
						</Form.Field>
					</Grid>
					<Grid
						columns={2}
						gap="md"
					>
						<Form.Field
							label="Website"
							name="company-profile-website"
						>
							<Input defaultValue="acmelogistics.example" />
						</Form.Field>
						<Form.Field
							label="Phone"
							name="company-profile-phone"
						>
							<Input defaultValue={phoneNumber('+551134567890')} />
						</Form.Field>
					</Grid>
				</Section>
				<Section
					description="Printed on quotes and invoices."
					title="Address"
				>
					<Form.Field
						label="Street"
						name="company-profile-street"
					>
						<Input defaultValue="1000 Paulista Avenue, floor 12" />
					</Form.Field>
					<Grid
						columns={3}
						gap="md"
					>
						<Form.Field
							label="City"
							name="company-profile-city"
						>
							<Input defaultValue="São Paulo" />
						</Form.Field>
						<Form.Field
							label="State"
							name="company-profile-state"
						>
							<Input defaultValue="SP" />
						</Form.Field>
						<Form.Field
							label="Postcode"
							name="company-profile-postcode"
						>
							<Input defaultValue="01310-100" />
						</Form.Field>
					</Grid>
				</Section>
				<Section
					description="The defaults for new users; each person can change their own."
					title="Localisation"
				>
					<Grid
						columns={2}
						gap="md"
					>
						<Form.Field
							label="Currency"
							name="company-profile-currency"
						>
							<Select
								clearable={false}
								defaultValue="brl"
								mode="single"
								optionLabel="label"
								options={[
									{
										id: 'brl',
										label: 'Brazilian real (R$)',
									},
									{
										id: 'usd',
										label: 'US dollar (US$)',
									},
								]}
								optionValue="id"
							/>
						</Form.Field>
						<Form.Field
							label="Fiscal year starts in"
							name="company-profile-starts-in"
						>
							<Select
								clearable={false}
								defaultValue="january"
								mode="single"
								optionLabel="label"
								options={[
									{
										id: 'january',
										label: 'January',
									},
									{
										id: 'april',
										label: 'April',
									},
								]}
								optionValue="id"
							/>
						</Form.Field>
					</Grid>
				</Section>
				<Card>
					<Card.Header bordered>
						<Card.Title headingLevel={3}>Danger zone</Card.Title>
						<Card.Description>
							Irreversible actions on the whole workspace.
						</Card.Description>
					</Card.Header>
					<Card.Content>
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
									Delete this workspace
								</Typography>
								<Typography
									size="sm"
									variant="muted"
								>
									Every record, user and file in Acme Logistics.
								</Typography>
							</Flex>
							<DeleteWorkspace />
						</Flex>
					</Card.Content>
				</Card>
			</Flex>
		</Form>
	)
}

/** The themes, each previewed by its own icon and what it follows. */
const THEMES = [
	{
		description: 'Bright surfaces, dark text.',
		icon: <SunIcon size={20} />,
		id: 'light',
		label: 'Light',
	},
	{
		description: 'Dark surfaces, easier at night.',
		icon: <MoonIcon size={20} />,
		id: 'dark',
		label: 'Dark',
	},
	{
		description: 'Follows this device’s setting.',
		icon: <MonitorIcon size={20} />,
		id: 'system',
		label: 'System',
	},
]

/**
 * The theme, and the language and time zone of this device. Picking a theme
 * applies it at once; nothing waits on a Save.
 */
function SystemSection() {
	const [theme, setTheme] = useState('system')

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="lg"
		>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Typography
					component="h3"
					size="sm"
					weight="semibold"
				>
					Theme
				</Typography>
				<Grid
					columns={3}
					gap="md"
				>
					{THEMES.map((option) => (
						<Card
							ariaLabel={`${option.label} theme`}
							key={option.id}
							onSelectedChange={() => setTheme(option.id)}
							selected={theme === option.id}
							size="sm"
						>
							<Card.Content>
								<Flex
									align="start"
									direction="column"
									gap="xs"
								>
									{option.icon}
									<Typography
										size="sm"
										weight="medium"
									>
										{option.label}
									</Typography>
									<Typography
										size="xs"
										variant="muted"
									>
										{option.description}
									</Typography>
								</Flex>
							</Card.Content>
						</Card>
					))}
				</Grid>
			</Flex>
			<Grid
				columns={2}
				gap="md"
			>
				<Form.Field
					label="Language"
					name="system-language"
				>
					<Select
						clearable={false}
						defaultValue="en"
						mode="single"
						optionLabel="label"
						options={[
							{
								id: 'en',
								label: 'English',
							},
							{
								id: 'pt-BR',
								label: 'Português (Brasil)',
							},
						]}
						optionValue="id"
					/>
				</Form.Field>
				<Form.Field
					label="Time zone"
					name="system-time-zone"
				>
					<Select
						clearable={false}
						defaultValue="America/Sao_Paulo"
						mode="single"
						optionLabel="label"
						options={TIME_ZONE_OPTIONS}
						optionValue="value"
					/>
				</Form.Field>
			</Grid>
		</Flex>
	)
}

/** A section this preview does not fill in: it says so, and nothing more. */
function NotInThisPreview({ section }: { section: SettingsSection }) {
	return (
		<EmptyState
			bordered="dashed"
			description="This section is not filled in this preview."
			headingLevel={3}
			icon={section.icon}
			size="sm"
			title={section.label}
		/>
	)
}

const VARIANT_SECTION: Record<SettingsVariant, SettingsSectionId> = {
	'company-profile': 'company-profile',
	system: 'system',
	users: 'users',
}

/**
 * The settings modal: a rail of every section, grouped, and the open
 * section's pane. The open section is the audience's state, so the product
 * can address it in the URL (`?settings=users`) without the modal knowing a
 * router.
 */
function SettingsModal({ initial }: { initial: SettingsSectionId }) {
	const [open, setOpen] = useState(true)
	const [sectionId, setSectionId] = useState<SettingsSectionId>(initial)
	const section =
		SETTINGS_SECTIONS.find((candidate) => candidate.id === sectionId) ??
		SETTINGS_SECTIONS[0]

	return (
		<Modal
			height="tall"
			onChange={setOpen}
			open={open}
			size="2xl"
		>
			<Modal.Rail title="Settings">
				{SETTINGS_GROUPS.map((group) => (
					<Modal.Rail.Group
						key={group.label}
						label={group.label}
					>
						{group.sections.map((candidate) => (
							<Button
								block
								current={candidate.id === sectionId ? 'page' : undefined}
								key={candidate.id}
								leftSection={candidate.icon}
								onClick={() => setSectionId(candidate.id)}
								size="sm"
								variant="ghost"
							>
								{candidate.label}
							</Button>
						))}
					</Modal.Rail.Group>
				))}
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
			<Modal.Body>
				{section.id === 'users' ? <UsersArea /> : null}
				{section.id === 'company-profile' ? <CompanyProfile /> : null}
				{section.id === 'system' ? <SystemSection /> : null}
				{section.id !== 'users' &&
				section.id !== 'company-profile' &&
				section.id !== 'system' ? (
					<NotInThisPreview section={section} />
				) : null}
			</Modal.Body>
			{section.id === 'company-profile' ? (
				<Modal.Footer bordered>
					<Flex
						align="center"
						block
						gap="sm"
						justify="end"
					>
						<Button
							onClick={() => setOpen(false)}
							variant="ghost"
						>
							Cancel
						</Button>
						<Button
							form="company-profile"
							type="submit"
						>
							Save changes
						</Button>
					</Flex>
				</Modal.Footer>
			) : null}
		</Modal>
	)
}

export function Settings({ variant }: { variant: SettingsVariant }) {
	return (
		<CrmShell active="setup">
			<HomeOverview />
			<SettingsModal initial={VARIANT_SECTION[variant]} />
		</CrmShell>
	)
}
