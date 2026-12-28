import {
	BellIcon,
	BriefcaseIcon,
	Building2Icon,
	ChartColumnIcon,
	CircleCheckIcon,
	CircleHelpIcon,
	ClockIcon,
	ContactIcon,
	HomeIcon,
	LayoutGridIcon,
	MonitorIcon,
	PinIcon,
	PinOffIcon,
	SettingsIcon,
	UserPlusIcon,
	UserRoundIcon,
	UsersIcon,
} from '@turystack/react-icons'
import {
	AccountMenu,
	Avatar,
	Button,
	Card,
	EmptyState,
	Flex,
	FormatProvider,
	Layout,
	ScopeSwitcher,
	SpotlightSearch,
	type SpotlightSearchGroup,
	Tabs,
	Toggle,
	Typography,
	useSidebar,
} from '@turystack/react-ui'
import { type ReactNode, useEffect, useState } from 'react'

import { LOCALE } from './copy'
import {
	DEALS,
	ME,
	MY_TASK_COUNTS,
	NOTICE_CATEGORIES,
	NOTICES,
	type Notice,
	OLDER_NOTICES,
} from './crm-data'

import {
	type AccountSettingsGroup,
	AccountSettingsModal,
} from '@/components/audiences/account-settings-modal'
import { AcmeMark } from '@/components/audiences/acme-logo'
import {
	InboxBell,
	type InboxEntry,
	useNotificationInbox,
} from '@/components/audiences/notification-inbox'

/** The rail is `Layout.Sidebar`; the alias keeps the JSX readable. */
const Sidebar = Layout.Sidebar

/**
 * How the shell lays out object navigation.
 *
 * - `sidebar` — objects in a side rail, the common CRM arrangement, pinned open
 * - `sidebar-collapsed` — the same rail unpinned: icons that open over the
 *   page on hover, until the pin in the brand row keeps it open
 * - `topbar` — the enterprise-CRM arrangement: a global header, and
 *   under it a context bar with the app's name and one tab per object
 */
export type CrmNav = 'sidebar' | 'sidebar-collapsed' | 'topbar'

export type CrmObject =
	| 'home'
	| 'leads'
	| 'contacts'
	| 'companies'
	| 'deals'
	| 'tasks'
	| 'reports'
	| 'setup'

const OBJECTS: {
	count?: number
	icon: typeof HomeIcon
	id: CrmObject
	label: string
}[] = [
	{
		icon: HomeIcon,
		id: 'home',
		label: 'Home',
	},
	{
		icon: UserPlusIcon,
		id: 'leads',
		label: 'Leads',
	},
	{
		icon: ContactIcon,
		id: 'contacts',
		label: 'Contacts',
	},
	{
		icon: Building2Icon,
		id: 'companies',
		label: 'Companies',
	},
	{
		icon: BriefcaseIcon,
		id: 'deals',
		label: 'Deals',
	},
	{
		// The reader's open tasks, from the tasks counts read — never the rows
		// some page happened to load.
		count: MY_TASK_COUNTS.total,
		icon: CircleCheckIcon,
		id: 'tasks',
		label: 'Tasks',
	},
	{
		icon: ChartColumnIcon,
		id: 'reports',
		label: 'Reports',
	},
]

/**
 * Open once mounted, not while mounting.
 *
 * A screen that shows a popover already open is usually mounted by a click —
 * the scenario button that picked it. Opened in the first render, the popover
 * starts listening for outside presses while that same click is still on its
 * way to the document, and closes itself on it. Opening in an effect waits for
 * the click to finish.
 */
function useOpenAfterMount(defaultOpen: boolean) {
	const [open, setOpen] = useState(false)
	useEffect(() => {
		if (defaultOpen) {
			setOpen(true)
		}
	}, [
		defaultOpen,
	])
	return [
		open,
		setOpen,
	] as const
}

/* ─── Global search ─────────────────────────────────────────────────────── */

const viewAll = (label: string) => (
	<Button
		size="sm"
		variant="link"
	>
		View all {label}
	</Button>
)

const ACCOUNTS = Array.from(new Set(DEALS.map((deal) => deal.account)))
const CONTACTS = Array.from(
	new Map(
		DEALS.map((deal) => [
			deal.contact,
			deal.account,
		]),
	),
)

/**
 * Records the global search can find, grouped by object. The palette does the
 * matching — label, description and keywords — so a deal is found by its
 * company and its contact as well as by its name.
 */
export const SEARCH_GROUPS: SpotlightSearchGroup[] = [
	{
		action: viewAll('deals'),
		heading: 'Deals',
		items: DEALS.map((deal) => ({
			description: `${deal.account} · ${deal.id}`,
			icon: <BriefcaseIcon size={16} />,
			id: `deal-${deal.id}`,
			keywords: [
				deal.contact,
			],
			label: deal.name,
		})),
	},
	{
		action: viewAll('companies'),
		heading: 'Companies',
		items: ACCOUNTS.map((account) => ({
			description: 'Company',
			icon: <Building2Icon size={16} />,
			id: `account-${account}`,
			label: account,
		})),
	},
	{
		action: viewAll('contacts'),
		heading: 'Contacts',
		items: CONTACTS.map(([contact, account]) => ({
			description: `Contact · ${account}`,
			icon: <ContactIcon size={16} />,
			id: `contact-${contact}`,
			label: contact,
		})),
	},
]

const RECENT: SpotlightSearchGroup[] = [
	{
		heading: 'Recent records',
		items: DEALS.slice(0, 3).map((deal) => ({
			description: deal.account,
			icon: <ClockIcon size={16} />,
			id: `recent-${deal.id}`,
			label: deal.name,
		})),
	},
]

/**
 * The search box centred in the header. It answers while you type — records
 * grouped by object, each group with a way to its full results — and shows the
 * recent records before anything is typed. `defaultQuery` opens it with
 * something already typed, the way a results page arrives from `?q=`.
 */
export function GlobalSearch({
	defaultOpen = false,
	defaultQuery,
}: {
	defaultOpen?: boolean
	defaultQuery?: string
}) {
	const [open, setOpen] = useOpenAfterMount(defaultOpen)

	return (
		<SpotlightSearch
			ariaLabel="Search Acme"
			defaultSearchValue={defaultQuery}
			emptyQueryGroups={RECENT}
			emptySection={
				<EmptyState
					description="Try a company, a person or a deal number."
					size="sm"
					title="No records match"
				/>
			}
			groups={SEARCH_GROUPS}
			onOpenChange={setOpen}
			open={open}
			placeholder="Search deals, companies, contacts…"
			variant="popover"
			width="lg"
		/>
	)
}

/* ─── Notifications bell ────────────────────────────────────────────────── */

/** A notice as the notification components read it: its author's avatar. */
export function toInboxEntry(notice: Notice): InboxEntry {
	return {
		at: notice.at,
		description: notice.body,
		id: notice.id,
		kind: notice.kind,
		media: (
			<Avatar
				alt=""
				size="sm"
			>
				{notice.initials}
			</Avatar>
		),
		read: !notice.unread,
		title: notice.title,
		topic: notice.topic,
	}
}

export const NOTICE_ENTRIES = NOTICES.map(toInboxEntry)

export const OLDER_NOTICE_ENTRIES = OLDER_NOTICES.map(toInboxEntry)

/**
 * The bell every page shows unless it brings its own: react-ui's
 * NotificationCenter over the seller's notices — nothing new is a plain bell,
 * new is a count on it, and "View all" leads to the notifications page.
 */
export function NotificationBell() {
	const inbox = useNotificationInbox({
		categories: NOTICE_CATEGORIES,
		initial: NOTICE_ENTRIES,
		older: OLDER_NOTICE_ENTRIES,
	})

	return <InboxBell inbox={inbox} />
}

/* ─── Account menu ──────────────────────────────────────────────────────── */

/** The settings the account menu opens: the CRM's own sections, grouped. */
const ACCOUNT_SETTINGS: AccountSettingsGroup[] = [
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
		],
	},
]

/**
 * The avatar at the end of the header: who is signed in, the way to Profile
 * and Settings, and sign out. One organization, so no other accounts to
 * switch to — workspaces change in the sidebar's switcher. The theme is
 * not here — it lives in Settings › System. Both rows open the settings
 * modal over the page: "My profile" on its own section, "Settings" on the
 * workspace's users.
 */
export function CrmAccountMenu() {
	const [settingsOpen, setSettingsOpen] = useState(false)
	const [settingsSection, setSettingsSection] = useState('profile')

	function openSettings(sectionId: string) {
		setSettingsSection(sectionId)
		setSettingsOpen(true)
	}

	return (
		<>
			<AccountMenu
				greeting
				items={[
					{
						id: 'profile',
						label: 'My profile',
						leftSection: <UserRoundIcon size={16} />,
						onSelect: () => openSettings('profile'),
					},
					{
						id: 'settings',
						label: 'Settings',
						leftSection: <SettingsIcon size={16} />,
						onSelect: () => openSettings('users'),
					},
				]}
				onEditAvatar={() => undefined}
				onSignOut={() => undefined}
				trigger="avatar"
				user={{
					email: ME.email,
					name: ME.name,
				}}
			/>
			<AccountSettingsModal
				groups={ACCOUNT_SETTINGS}
				onChange={setSettingsOpen}
				onSectionChange={setSettingsSection}
				open={settingsOpen}
				sectionId={settingsSection}
			/>
		</>
	)
}

/* ─── Sidebar pin and plan card ─────────────────────────────────────────── */

/**
 * The pin in the brand row. Unpinned, the rail is icons and opens over the
 * page on hover; pinned, it stays open and pushes the page.
 */
function SidebarPin() {
	const { open, setOpen } = useSidebar()

	return (
		<Toggle
			ariaLabel={open ? 'Unpin sidebar' : 'Pin sidebar'}
			onChange={setOpen}
			pressed={open}
			size="sm"
		>
			{open ? <PinOffIcon size={16} /> : <PinIcon size={16} />}
		</Toggle>
	)
}

/**
 * The plan card at the foot of the rail: what the plan lacks, one way to
 * see the next one, and a way to put the card away for good.
 */
function PlanCard() {
	const [visible, setVisible] = useState(true)

	if (!visible) {
		return null
	}

	return (
		<Card size="sm">
			<Card.Header>
				<Card.Title>Professional plan</Card.Title>
				<Card.Description>
					8 of 10 seats in use. Enterprise adds forecasts and seats.
				</Card.Description>
			</Card.Header>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					<Button
						block
						size="sm"
						variant="outline"
					>
						See plans
					</Button>
					<Button
						block
						onClick={() => setVisible(false)}
						size="sm"
						variant="ghost"
					>
						Not now
					</Button>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/* ─── Scope ─────────────────────────────────────────────────────────────── */

/**
 * The organization the app belongs to. There is always exactly one, so it is
 * the brand's title and never a choice; the workspaces inside it are.
 */
const ORGANIZATION_NAME = 'Acme Logistics'

/** Acme's workspaces — the sales teams a membership is scoped to. */
const WORKSPACES = [
	{
		is_default: true,
		name: 'Sales',
		workspace_id: 'ws-sales',
	},
	{
		is_default: false,
		name: 'Enterprise',
		workspace_id: 'ws-enterprise',
	},
	{
		is_default: false,
		name: 'Mid-market',
		workspace_id: 'ws-mid-market',
	},
]

/** A radio value that stands for "no workspace": the whole organization. */
const ALL_WORKSPACES = 'all-workspaces'

/** A workspace option, or the whole organization (`ALL_WORKSPACES`). */
type WorkspaceOption = (typeof WORKSPACES)[number]

/** The workspace choices: the whole organization first, then each team. */
const WORKSPACE_OPTIONS: WorkspaceOption[] = [
	{
		is_default: false,
		name: 'All workspaces',
		workspace_id: ALL_WORKSPACES,
	},
	...WORKSPACES,
]

/**
 * The session's scope, in the brand: the organization as its fixed title and
 * the workspace as its subtitle — the only thing the person switches.
 */
function ScopeBrand() {
	const [workspaceId, setWorkspaceId] = useState<string | null>('ws-sales')
	const workspaceName =
		WORKSPACE_OPTIONS.find(
			(workspace) => workspace.workspace_id === (workspaceId ?? ALL_WORKSPACES),
		)?.name ?? 'Choose a workspace'

	return (
		<Sidebar.Brand
			action={
				<Sidebar.Expanded>
					<SidebarPin />
				</Sidebar.Expanded>
			}
			logo={<AcmeMark size={18} />}
			subtitle={
				<ScopeSwitcher<WorkspaceOption>
					ariaLabel={`${workspaceName}, switch workspace`}
					groups={[
						{
							label: 'Workspaces',
							options: WORKSPACE_OPTIONS,
						},
					]}
					onChange={(next) =>
						setWorkspaceId(next === ALL_WORKSPACES ? null : next)
					}
					optionDescription={(workspace) =>
						workspace.is_default ? 'Default' : undefined
					}
					optionLabel="name"
					optionValue="workspace_id"
					value={workspaceId ?? ALL_WORKSPACES}
					variant="inline"
				/>
			}
		>
			{ORGANIZATION_NAME}
		</Sidebar.Brand>
	)
}

/* ─── The shell ─────────────────────────────────────────────────────────── */

/**
 * The id of the shell's `<main>`, the target of its "Skip to content" link.
 * The shell owns it, so no page has to mark the start of its own content.
 */
const MAIN_ID = 'main-content'

const SKIP_LINKS = [
	{
		href: `#${MAIN_ID}`,
		label: 'Skip to content',
	},
]

type CrmShellProps = {
	/** Which object the page belongs to; marks it in the navigation. */
	active?: CrmObject
	/** The avatar menu; the default is closed. */
	account?: ReactNode
	/** A full-width strip above the whole shell: offline, a maintenance window. */
	banner?: ReactNode
	/** The bell; the default is closed, with the unread count on it. */
	bell?: ReactNode
	/** What goes in `Layout.Main`: one or more `Layout.Content` panes. */
	children: ReactNode
	nav?: CrmNav
	/** The search box; the default is closed and empty. */
	search?: ReactNode
}

function HeaderActions({
	account,
	bell,
}: Pick<CrmShellProps, 'account' | 'bell'>) {
	return (
		<>
			<Button
				ariaLabel="Help"
				size="icon-sm"
				variant="ghost"
			>
				<CircleHelpIcon size={16} />
			</Button>
			<Button
				ariaLabel="Setup"
				size="icon-sm"
				variant="ghost"
			>
				<SettingsIcon size={16} />
			</Button>
			{bell ?? <NotificationBell />}
			{account ?? <CrmAccountMenu />}
		</>
	)
}

function CentredSearch({ search }: Pick<CrmShellProps, 'search'>) {
	return (
		<Flex
			block
			justify="center"
		>
			{search ?? <GlobalSearch />}
		</Flex>
	)
}

/**
 * The account's formats: every MoneyText, DateText and NumberText inside the
 * shell writes reais in the app's one locale — the language of its words, the
 * same one `copy.ts` uses for the strings a component takes as text.
 */
const CRM_FORMAT = {
	currency: 'brl',
	locale: LOCALE,
} as const

/**
 * The frame every B2B page sits in, in the CRM style: global search centred in
 * the header, global actions at its end (help, setup, the bell, the avatar),
 * and the objects the organisation works with — leads, contacts, companies,
 * deals — as the navigation.
 */
export function CrmShell({
	account,
	active = 'deals',
	banner,
	bell,
	children,
	nav = 'sidebar',
	search,
}: CrmShellProps) {
	if (nav === 'topbar') {
		return (
			<FormatProvider format={CRM_FORMAT}>
				<Layout
					banner={banner}
					height="fill"
					padding="sm"
					skipLinks={SKIP_LINKS}
				>
					<Layout.Header
						bordered
						leftSection={
							<Flex
								align="center"
								gap="sm"
							>
								<Button
									ariaLabel="App launcher"
									size="icon-sm"
									variant="ghost"
								>
									<LayoutGridIcon size={16} />
								</Button>
								<AcmeMark size={22} />
								<Typography
									noWrap
									size="sm"
									weight="semibold"
								>
									Acme Sales
								</Typography>
							</Flex>
						}
						rightSection={
							<HeaderActions
								account={account}
								bell={bell}
							/>
						}
						size="md"
					>
						<CentredSearch search={search} />
					</Layout.Header>
					{/*
				  The context bar: one tab per object, the row enterprise CRMs keep under
				  its global header. Tabs rather than links because the row marks
				  where you are; the panels are the page below. Justified (the
				  default), so the tabs share the bar's full width.
				*/}
					<Layout.Header
						bordered
						size="sm"
					>
						<Tabs value={active}>
							<Tabs.List ariaLabel="Objects">
								{OBJECTS.map(({ icon: Icon, id, label }) => (
									<Tabs.Trigger
										icon={<Icon size={14} />}
										key={id}
										value={id}
									>
										{label}
									</Tabs.Trigger>
								))}
							</Tabs.List>
						</Tabs>
					</Layout.Header>
					<Layout.Main id={MAIN_ID}>{children}</Layout.Main>
				</Layout>
			</FormatProvider>
		)
	}

	return (
		<FormatProvider format={CRM_FORMAT}>
			<Sidebar.Provider
				banner={banner}
				defaultOpen={nav !== 'sidebar-collapsed'}
				height="fill"
				width="md"
			>
				<Sidebar collapsible="hover">
					<Sidebar.Header>
						<ScopeBrand />
					</Sidebar.Header>
					<Sidebar.Content>
						<Sidebar.Group>
							<Sidebar.Group.Label>Objects</Sidebar.Group.Label>
							<Sidebar.Group.Content>
								<Sidebar.Menu>
									{OBJECTS.map(({ count, icon: Icon, id, label }) => (
										<Sidebar.Menu.Item key={id}>
											<Sidebar.Menu.Button
												isActive={id === active}
												tooltip={label}
											>
												<Icon />
												<Typography
													size="sm"
													variant="inherit"
													weight="inherit"
												>
													{label}
												</Typography>
											</Sidebar.Menu.Button>
											{count ? (
												<Sidebar.Menu.Badge>{count}</Sidebar.Menu.Badge>
											) : null}
										</Sidebar.Menu.Item>
									))}
								</Sidebar.Menu>
							</Sidebar.Group.Content>
						</Sidebar.Group>
						<Sidebar.Group>
							<Sidebar.Group.Label>Favourites</Sidebar.Group.Label>
							<Sidebar.Group.Content>
								<Sidebar.Menu>
									{[
										'My open deals',
										'Closing this month',
									].map((view) => (
										<Sidebar.Menu.Item key={view}>
											<Sidebar.Menu.Button
												size="sm"
												tooltip={view}
											>
												<BriefcaseIcon />
												<Typography
													size="sm"
													variant="inherit"
													weight="inherit"
												>
													{view}
												</Typography>
											</Sidebar.Menu.Button>
										</Sidebar.Menu.Item>
									))}
								</Sidebar.Menu>
							</Sidebar.Group.Content>
						</Sidebar.Group>
					</Sidebar.Content>
					<Sidebar.Footer>
						<Sidebar.Menu>
							<Sidebar.Menu.Item>
								<Sidebar.Menu.Button
									isActive={active === 'setup'}
									tooltip="Setup"
								>
									<SettingsIcon />
									<Typography
										size="sm"
										variant="inherit"
										weight="inherit"
									>
										Setup
									</Typography>
								</Sidebar.Menu.Button>
							</Sidebar.Menu.Item>
						</Sidebar.Menu>
						<Sidebar.Expanded>
							<PlanCard />
						</Sidebar.Expanded>
					</Sidebar.Footer>
				</Sidebar>
				<Layout
					padding="md"
					skipLinks={SKIP_LINKS}
				>
					<Layout.Header
						bordered
						rightSection={
							<HeaderActions
								account={account}
								bell={bell}
							/>
						}
						size="md"
					>
						<CentredSearch search={search} />
					</Layout.Header>
					<Layout.Main id={MAIN_ID}>{children}</Layout.Main>
				</Layout>
			</Sidebar.Provider>
		</FormatProvider>
	)
}
