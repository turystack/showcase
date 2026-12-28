import {
	BellIcon,
	ChevronDownIcon,
	GlobeIcon,
	HeartIcon,
	HouseIcon,
	LockIcon,
	MapPinIcon,
	MenuIcon,
	PlusIcon,
	ReceiptIcon,
	SearchIcon,
	SettingsIcon,
	ShoppingBagIcon,
	UserIcon,
} from '@turystack/react-icons'
import {
	AccountMenu,
	Avatar,
	Box,
	Button,
	Flex,
	FormatProvider,
	Indicator,
	Input,
	Layout,
	Page,
	Progress,
	SegmentedControl,
	Sheet,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import {
	type AccountSettingsGroup,
	AccountSettingsModal,
} from '@/components/audiences/account-settings-modal'
import { AcmeLogo, AcmeMark } from '@/components/audiences/acme-logo'
import {
	LOCALE,
	minutesRange,
	plural,
	time,
	todayAt,
} from '@/components/audiences/customer/copy'
import {
	CART_ITEM_COUNT,
	CUSTOMER,
	STORES,
} from '@/components/audiences/customer/data'
import {
	SHELF_PER_CONTAINER,
	Shelf,
	StoreCard,
} from '@/components/audiences/customer/parts'

/**
 * The frame every consumer page sits in, in four ways a consumer product
 * ships it.
 *
 * - `header` — the delivery topbar: logo, delivery or pickup, the address,
 *   search, cart and account. The destinations live in a side sheet behind
 *   the menu button, the way delivery apps do it on the web
 * - `header-nav` — the destinations as buttons in the header itself, the
 *   current one filled, so every place is one click away
 * - `minimal` — logo and account only, for the pages that must not distract:
 *   checkout, errors, maintenance
 * - `sidebar-bar` — a library rail, the content, and a bar that stays at the
 *   bottom whatever the page: a music app's player, here the order on its way.
 *   The account sits at the rail's foot as a row instead of in the header
 *
 * The account menu is react-ui's `AccountMenu` in every shell: the greeting,
 * the other accounts signed in on this browser, the person's pages and sign
 * out.
 *
 * The Customer app is a management-class web app: desktop-only, drawn for a
 * window of 1280px and up and fluid above it. No shell changes its layout by
 * window width — there is no phone tab bar and nothing hides below a
 * breakpoint; someone on a phone uses the native app.
 *
 * Every other Customer screen renders inside `ConsumerShell`, so the shell is
 * decided here once.
 */
export type AppShellVariant =
	| 'header'
	| 'header-nav'
	| 'minimal'
	| 'sidebar-bar'

export type Destination = 'home' | 'search' | 'orders' | 'favourites'

const DESTINATIONS: {
	icon: typeof HouseIcon
	id: Destination
	label: string
}[] = [
	{
		icon: HouseIcon,
		id: 'home',
		label: 'Home',
	},
	{
		icon: SearchIcon,
		id: 'search',
		label: 'Search',
	},
	{
		icon: ReceiptIcon,
		id: 'orders',
		label: 'Orders',
	},
	{
		icon: HeartIcon,
		id: 'favourites',
		label: 'Favourites',
	},
]

/** The other accounts signed in on this browser: work, and the family's. */
const OTHER_ACCOUNTS = [
	{
		email: 'melissa.campos@estudiocampos.com.br',
		id: 'melissa-work',
		name: 'Melissa Campos',
	},
	{
		email: 'lucas.costa@example.com',
		id: 'lucas',
		name: 'Lucas Costa',
	},
]

/** The settings the account menu opens: the person's own, no workspace. */
const ACCOUNT_SETTINGS: AccountSettingsGroup[] = [
	{
		label: 'Your account',
		sections: [
			{
				description: 'How we reach you and what couriers see on the order.',
				icon: <UserIcon size={16} />,
				id: 'account',
				label: 'Account',
			},
			{
				description:
					'Order updates are always on; everything else is your choice.',
				icon: <BellIcon size={16} />,
				id: 'notifications',
				label: 'Notifications',
			},
			{
				description: 'What others see, and what we keep.',
				icon: <LockIcon size={16} />,
				id: 'privacy',
				label: 'Privacy and security',
			},
			{
				description: 'Language and how amounts and dates are written.',
				icon: <GlobeIcon size={16} />,
				id: 'language',
				label: 'Language and region',
			},
		],
	},
]

/**
 * Who is signed in: the greeting, the other accounts on this browser, the
 * person's own pages and sign out — one menu, from the header avatar or the
 * sidebar's foot. Account and Settings open the settings modal over the
 * page, each on its own section; Orders is a page of its own, which this
 * shell does not route to.
 */
function CustomerAccountMenu({
	trigger = 'avatar',
}: {
	trigger?: 'avatar' | 'row'
}) {
	const [settingsOpen, setSettingsOpen] = useState(false)
	const [settingsSection, setSettingsSection] = useState('account')

	function openSettings(sectionId: string) {
		setSettingsSection(sectionId)
		setSettingsOpen(true)
	}

	return (
		<>
			<AccountMenu
				accounts={OTHER_ACCOUNTS}
				greeting
				items={[
					{
						id: 'account',
						label: 'Account',
						leftSection: <UserIcon size={16} />,
						onSelect: () => openSettings('account'),
					},
					{
						id: 'orders',
						label: 'Orders',
						leftSection: <ReceiptIcon size={16} />,
						onSelect: () => undefined,
					},
					{
						id: 'settings',
						label: 'Settings',
						leftSection: <SettingsIcon size={16} />,
						onSelect: () => openSettings('notifications'),
					},
				]}
				onAddAccount={() => undefined}
				onEditAvatar={() => undefined}
				onSignOut={() => undefined}
				onSwitchAccount={() => undefined}
				trigger={trigger}
				user={{
					email: CUSTOMER.email,
					name: CUSTOMER.name,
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

function CartButton() {
	return (
		<Indicator
			count={CART_ITEM_COUNT}
			label={plural(CART_ITEM_COUNT, {
				one: '# item in the cart',
				other: '# items in the cart',
			})}
		>
			<Button
				ariaLabel="Cart"
				size="icon-md"
				variant="outline"
			>
				<ShoppingBagIcon size={18} />
			</Button>
		</Indicator>
	)
}

function SearchField({ query }: { query?: string }) {
	return (
		<Box grow>
			<Input
				ariaLabel="Search"
				defaultValue={query}
				inputMode="search"
				leftSection={<SearchIcon size={16} />}
				placeholder="Search stores, dishes and groceries"
			/>
		</Box>
	)
}

function AddressButton({ street = CUSTOMER.street }: { street?: string }) {
	return (
		<Button
			leftSection={<MapPinIcon size={16} />}
			rightSection={<ChevronDownIcon size={14} />}
			size="sm"
			variant="ghost"
		>
			{street}
		</Button>
	)
}

/** The bar the `sidebar-bar` shell keeps at the bottom of every page. */
function ActiveOrderBar() {
	return (
		<Flex
			align="center"
			block
			gap="md"
			justify="between"
		>
			<Avatar
				alt="Padaria Aurora"
				size="md"
				variant="square"
			>
				PA
			</Avatar>
			{/*
			 * The progress sits under the words, as a player's scrubber sits under
			 * the track: beside them it is the first thing a narrow bar squeezes
			 * to nothing.
			 */}
			<Box
				grow
				overflow="hidden"
			>
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					<Typography
						component="span"
						size="sm"
						truncate
						weight="semibold"
					>
						{`Out for delivery · arrives ${time(todayAt(12, 40))}`}
					</Typography>
					<Typography
						component="span"
						size="xs"
						truncate
						variant="muted"
					>
						Padaria Aurora&nbsp;· order #4821&nbsp;· Rafael, on a motorbike
					</Typography>
					<Progress
						ariaLabel="Order #4821 delivery progress"
						size="sm"
						value={72}
					/>
				</Flex>
			</Box>
			<Button
				href="#"
				size="sm"
			>
				Track order
			</Button>
		</Flex>
	)
}

/**
 * The `header` shell's destinations: a side sheet behind the menu button,
 * each one a link, the current one marked.
 */
function DestinationsSheet({
	active,
	onOpenChange,
	open,
}: {
	active: Destination
	onOpenChange: (open: boolean) => void
	open: boolean
}) {
	return (
		<Sheet
			onChange={onOpenChange}
			open={open}
			side="left"
		>
			<Sheet.Header
				bordered
				closable
			>
				<Sheet.Header.Title>Menu</Sheet.Header.Title>
				<Sheet.Header.Description>
					{`Delivering to ${CUSTOMER.street}`}
				</Sheet.Header.Description>
			</Sheet.Header>
			<Sheet.Body>
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					{DESTINATIONS.map((item) => (
						<Button
							align="start"
							block
							current={item.id === active && 'page'}
							href="#"
							key={item.id}
							leftSection={<item.icon size={16} />}
							variant={item.id === active ? 'secondary' : 'ghost'}
						>
							{item.label}
						</Button>
					))}
				</Flex>
			</Sheet.Body>
		</Sheet>
	)
}

function HeaderShell({
	active,
	banner,
	children,
	extra,
	query,
	street,
}: {
	active: Destination
	banner?: ReactNode
	children: ReactNode
	extra?: ReactNode
	query?: string
	street?: string
}) {
	const [menuOpen, setMenuOpen] = useState(false)

	return (
		<Layout
			banner={banner}
			height="fill"
		>
			<Layout.Header
				bordered
				leftSection={
					<Flex
						align="center"
						gap="sm"
					>
						<Button
							ariaLabel="Open menu"
							onClick={() => setMenuOpen(true)}
							size="icon-md"
							variant="ghost"
						>
							<MenuIcon size={18} />
						</Button>
						<AcmeLogo />
						<Flex
							align="center"
							gap="sm"
						>
							<SegmentedControl
								ariaLabel="Delivery or pickup"
								defaultValue="delivery"
								optionLabel="label"
								options={[
									{
										label: 'Delivery',
										value: 'delivery',
									},
									{
										label: 'Pickup',
										value: 'pickup',
									},
								]}
								optionValue="value"
								size="sm"
							/>
							<AddressButton street={street} />
						</Flex>
					</Flex>
				}
				rightSection={
					<Flex
						align="center"
						gap="sm"
					>
						{extra}
						<CartButton />
						<CustomerAccountMenu />
					</Flex>
				}
				size="lg"
			>
				<SearchField query={query} />
			</Layout.Header>
			<Layout.Main>{children}</Layout.Main>
			<DestinationsSheet
				active={active}
				onOpenChange={setMenuOpen}
				open={menuOpen}
			/>
		</Layout>
	)
}

function HeaderNavShell({
	active,
	banner,
	children,
	extra,
	query,
}: {
	active: Destination
	banner?: ReactNode
	children: ReactNode
	extra?: ReactNode
	query?: string
}) {
	return (
		<Layout
			banner={banner}
			height="fill"
		>
			<Layout.Header
				bordered
				leftSection={
					<Flex
						align="center"
						gap="md"
					>
						<AcmeLogo />
						<Flex
							align="center"
							gap="xs"
						>
							{DESTINATIONS.map((item) => (
								<Button
									current={item.id === active && 'page'}
									href="#"
									key={item.id}
									leftSection={<item.icon size={16} />}
									size="sm"
									variant={item.id === active ? 'secondary' : 'ghost'}
								>
									{item.label}
								</Button>
							))}
						</Flex>
					</Flex>
				}
				rightSection={
					<Flex
						align="center"
						gap="sm"
					>
						{extra}
						<CartButton />
						<CustomerAccountMenu />
					</Flex>
				}
				size="lg"
			>
				<SearchField query={query} />
			</Layout.Header>
			<Layout.Main>{children}</Layout.Main>
		</Layout>
	)
}

/**
 * How every number in the Customer app is written: in the app's one locale,
 * the language of its words. The account is Brazilian, so the currency is BRL
 * — the symbol changes (R$54.90), the separators do not.
 */
const CUSTOMER_FORMAT = {
	currency: 'brl',
	locale: LOCALE,
} as const

export function MinimalShell({
	banner,
	centered = false,
	children,
	signedIn = true,
}: {
	banner?: ReactNode
	/** One thing in the middle of the page — an error, a sign-in prompt. */
	centered?: boolean
	children: ReactNode
	signedIn?: boolean
}) {
	return (
		<FormatProvider format={CUSTOMER_FORMAT}>
			<Layout
				banner={banner}
				height="fill"
				variant={centered ? 'centered' : 'default'}
			>
				<Layout.Header
					bordered
					leftSection={<AcmeLogo />}
					rightSection={
						<Flex
							align="center"
							gap="sm"
						>
							<Button
								href="#"
								size="sm"
								variant="link-muted"
							>
								Help
							</Button>
							{signedIn ? (
								<CustomerAccountMenu />
							) : (
								<Button
									size="sm"
									variant="outline"
								>
									Sign in
								</Button>
							)}
						</Flex>
					}
					size="lg"
				/>
				<Layout.Main>{children}</Layout.Main>
			</Layout>
		</FormatProvider>
	)
}

const Sidebar = Layout.Sidebar

function SidebarBarShell({
	active,
	banner,
	children,
	query,
}: {
	active: Destination
	banner?: ReactNode
	children: ReactNode
	query?: string
}) {
	return (
		<Sidebar.Provider
			banner={banner}
			height="fill"
			width="lg"
		>
			<Sidebar collapsible="icon">
				<Sidebar.Header>
					<Sidebar.Brand
						action={<Sidebar.Trigger />}
						logo={<AcmeMark size={24} />}
					>
						Acme
					</Sidebar.Brand>
				</Sidebar.Header>
				<Sidebar.Content>
					<Sidebar.Group>
						<Sidebar.Menu>
							{DESTINATIONS.map((item) => (
								<Sidebar.Menu.Item key={item.id}>
									<Sidebar.Menu.Button
										isActive={item.id === active}
										leftSection={<item.icon />}
										tooltip={item.label}
									>
										{item.label}
									</Sidebar.Menu.Button>
								</Sidebar.Menu.Item>
							))}
						</Sidebar.Menu>
					</Sidebar.Group>
					<Sidebar.Group>
						<Sidebar.Group.Label>Your places</Sidebar.Group.Label>
						<Sidebar.Group.Action ariaLabel="Add a place">
							<PlusIcon />
						</Sidebar.Group.Action>
						<Sidebar.Menu>
							{STORES.slice(0, 6).map((store) => (
								<Sidebar.Menu.Item key={store.id}>
									<Sidebar.Menu.Button
										description={`${store.category}\u00a0· ${minutesRange(store.eta)}`}
										leftSection={
											<Avatar
												alt={store.name}
												size="sm"
												variant="square"
											>
												{store.initials}
											</Avatar>
										}
										size="lg"
										tooltip={store.name}
									>
										{store.name}
									</Sidebar.Menu.Button>
								</Sidebar.Menu.Item>
							))}
						</Sidebar.Menu>
					</Sidebar.Group>
				</Sidebar.Content>
				{/* The account sits at the rail's foot, where a library app keeps it. */}
				<Sidebar.Footer>
					<CustomerAccountMenu trigger="row" />
				</Sidebar.Footer>
			</Sidebar>
			<Layout>
				<Layout.Header
					bordered
					rightSection={
						<Flex
							align="center"
							gap="sm"
						>
							<AddressButton />
							<CartButton />
						</Flex>
					}
					size="lg"
				>
					<SearchField query={query} />
				</Layout.Header>
				<Layout.Main>{children}</Layout.Main>
				<Layout.Footer
					bordered
					size="lg"
				>
					<ActiveOrderBar />
				</Layout.Footer>
			</Layout>
		</Sidebar.Provider>
	)
}

/** The variants of the shell, picked by `variant`. */
function ConsumerFrame({
	active = 'home',
	banner,
	children,
	extra,
	query,
	street,
	variant = 'header',
}: {
	active?: Destination
	banner?: ReactNode
	children: ReactNode
	/** A control beside the cart, such as the notifications bell. */
	extra?: ReactNode
	query?: string
	/** The delivery address the header shows, when it is not the saved one. */
	street?: string
	variant?: AppShellVariant
}) {
	if (variant === 'minimal') {
		return <MinimalShell banner={banner}>{children}</MinimalShell>
	}

	if (variant === 'header-nav') {
		return (
			<HeaderNavShell
				active={active}
				banner={banner}
				extra={extra}
				query={query}
			>
				{children}
			</HeaderNavShell>
		)
	}

	if (variant === 'sidebar-bar') {
		return (
			<SidebarBarShell
				active={active}
				banner={banner}
				query={query}
			>
				{children}
			</SidebarBarShell>
		)
	}

	return (
		<HeaderShell
			active={active}
			banner={banner}
			extra={extra}
			query={query}
			street={street}
		>
			{children}
		</HeaderShell>
	)
}

/**
 * The shell, chosen once. `children` is what goes in `Layout.Main`: one
 * `Layout.Content`, or two side by side for a page with an aside.
 */
export function ConsumerShell(properties: Parameters<typeof ConsumerFrame>[0]) {
	return (
		<FormatProvider format={CUSTOMER_FORMAT}>
			<ConsumerFrame {...properties} />
		</FormatProvider>
	)
}

export function AppShell({ variant }: { variant: AppShellVariant }) {
	return (
		<ConsumerShell variant={variant}>
			<Layout.Content maxWidth="lg">
				<Page width="full">
					{/* Same inset as the shelves, whose arrows need the gutter. */}
					<Box paddingX="lg">
						<Page.Header
							description={`Delivering to ${CUSTOMER.address}`}
							title="Good evening, Melissa"
						/>
					</Box>
					<Page.Content>
						{/*
						 * The library rail takes a column, so beside it the shelf counts
						 * its cards by its own width, not the screen's.
						 */}
						<Shelf
							perView={
								variant === 'sidebar-bar' ? SHELF_PER_CONTAINER : undefined
							}
							responsiveTo={variant === 'sidebar-bar' ? 'container' : undefined}
							subtitle="The places you order from most"
							title="Order again"
						>
							{STORES.slice(0, 6).map((store) => (
								<StoreCard
									key={store.id}
									store={store}
								/>
							))}
						</Shelf>
					</Page.Content>
				</Page>
			</Layout.Content>
		</ConsumerShell>
	)
}
