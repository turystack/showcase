import {
	BanIcon,
	CameraIcon,
	ChevronRightIcon,
	CreditCardIcon,
	CrownIcon,
	FlagIcon,
	HeartIcon,
	type IconComponent,
	LifeBuoyIcon,
	LogOutIcon,
	MapPinIcon,
	ReceiptIcon,
	SettingsIcon,
	TicketIcon,
	UserPlusIcon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	Avatar,
	Badge,
	Box,
	Button,
	Card,
	Confirm,
	EmptyState,
	Flex,
	Grid,
	Layout,
	List,
	Page,
	Rating,
	Stat,
	Tabs,
	Typography,
	toast,
} from '@turystack/react-ui'
import { useState } from 'react'

import { ConsumerShell } from '@/components/audiences/customer/app-shell'
import {
	compactCount,
	day,
	money,
	monthYear,
	plural,
} from '@/components/audiences/customer/copy'
import {
	type CountsRead,
	CUSTOMER,
	STORES,
} from '@/components/audiences/customer/data'
import {
	SectionHeading,
	StoreCard,
} from '@/components/audiences/customer/parts'

/**
 * A person, as they see themselves and as others see them.
 *
 * - `account-hub` — "Account" in a delivery app: who you are at the top,
 *   then a menu of destinations — orders, addresses, payment, coupons, help.
 *   It edits nothing itself; every row goes somewhere
 * - `public` — the same person seen by someone else: what they chose to
 *   publish, their reviews and lists, and a way to follow them
 *
 * The hub is a `Page width="form"` column, the public profile a
 * `Page width="detail"` one: neither is a table, so neither takes the shell's
 * whole width.
 *
 * Every number comes from a read — the account summary, the profile's counts
 * — and nothing at rest wears a coloured badge: "Member" and the coupons are
 * neutral. Someone else's profile offers two actions of the same weight,
 * Follow and Share, and the rest behind "…".
 */
export type ProfileVariant = 'account-hub' | 'public'

/** The account summary read: what the hub's numbers say. */
const ACCOUNT_SUMMARY = {
	availableCoupons: 3,
	creditCents: 3000,
	deliverySavedCents: 41260,
	memberSince: new Date(2023, 2, 4),
	orders: 148,
}

type Destination = {
	badge?: string
	description: string
	icon: IconComponent
	id: string
	label: string
}

const DESTINATIONS: Destination[] = [
	{
		description: 'Track, reorder and get help with an order',
		icon: ReceiptIcon,
		id: 'orders',
		label: 'Orders',
	},
	{
		description: 'Home, Work and 1 more',
		icon: MapPinIcon,
		id: 'addresses',
		label: 'Addresses',
	},
	{
		description: 'Pix and a card ending 4242',
		icon: CreditCardIcon,
		id: 'payment',
		label: 'Payment methods',
	},
	{
		badge: plural(ACCOUNT_SUMMARY.availableCoupons, {
			one: '# available',
			other: '# available',
		}),
		description: 'Discounts you can use at checkout',
		icon: TicketIcon,
		id: 'coupons',
		label: 'Coupons',
	},
	{
		description: '12 stores and 4 dishes',
		icon: HeartIcon,
		id: 'favourites',
		label: 'Favourites',
	},
	{
		badge: 'Member',
		description: `Free delivery over ${money(3_000)}\u00a0· renews 14 Oct`,
		icon: CrownIcon,
		id: 'one',
		label: 'Acme One',
	},
	{
		description: 'Notifications, privacy, language',
		icon: SettingsIcon,
		id: 'settings',
		label: 'Settings',
	},
	{
		description: 'Chat with us about an order or your account',
		icon: LifeBuoyIcon,
		id: 'help',
		label: 'Help',
	},
]

function DestinationRow({ item }: { item: Destination }) {
	return (
		<Card
			ariaLabel={item.label}
			href={`#${item.id}`}
			size="sm"
		>
			<Card.Content>
				<Flex
					align="center"
					gap="md"
				>
					<item.icon size={20} />
					<Box
						grow
						overflow="hidden"
					>
						<Flex
							align="center"
							gap="sm"
						>
							<Typography
								component="span"
								size="sm"
								weight="semibold"
							>
								{item.label}
							</Typography>
							{item.badge && (
								<Badge
									size="sm"
									variant="secondary"
								>
									{item.badge}
								</Badge>
							)}
						</Flex>
						<Typography
							component="p"
							size="xs"
							truncate
							variant="muted"
						>
							{item.description}
						</Typography>
					</Box>
					<ChevronRightIcon size={16} />
				</Flex>
			</Card.Content>
		</Card>
	)
}

function AccountHub() {
	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				<Page width="form">
					<Flex
						align="center"
						gap="md"
						justify="between"
						wrap="wrap"
					>
						<Flex
							align="center"
							gap="md"
						>
							<Avatar
								alt={CUSTOMER.name}
								size="lg"
							>
								{CUSTOMER.initials}
							</Avatar>
							<Flex
								align="stretch"
								direction="column"
								gap="none"
							>
								<Typography
									component="h1"
									size="2xl"
									weight="bold"
								>
									{CUSTOMER.name}
								</Typography>
								<Typography
									component="p"
									size="sm"
									variant="muted"
								>
									{`${CUSTOMER.email}\u00a0· ${plural(ACCOUNT_SUMMARY.orders, {
										one: '# order',
										other: '# orders',
									})} since ${monthYear(ACCOUNT_SUMMARY.memberSince)}`}
								</Typography>
							</Flex>
						</Flex>
						<Button
							size="sm"
							variant="outline"
						>
							Edit profile
						</Button>
					</Flex>
					{/* Two across: in the form column a third card would wrap the amounts. */}
					<Grid
						columns={2}
						gap="md"
					>
						<Card size="sm">
							<Card.Content>
								<Stat
									hint="With Acme One this year"
									label="Saved on delivery"
									value={money(ACCOUNT_SUMMARY.deliverySavedCents)}
								/>
							</Card.Content>
						</Card>
						<Card size="sm">
							<Card.Content>
								<Stat
									hint="Expires 31 Dec"
									label="Acme credit"
									value={money(ACCOUNT_SUMMARY.creditCents)}
								/>
							</Card.Content>
						</Card>
					</Grid>
					<List
						gap="sm"
						itemKey="id"
						items={DESTINATIONS}
						renderItem={(item) => <DestinationRow item={item} />}
					/>
					<Flex>
						<Button
							leftSection={<LogOutIcon size={16} />}
							variant="ghost"
						>
							Sign out
						</Button>
					</Flex>
				</Page>
			</Layout.Content>
		</ConsumerShell>
	)
}

/** The public profile's counts read (CTL-13): one number per tab, zero included. */
const PROFILE_COUNTS: CountsRead<'lists' | 'photos' | 'reviews'> = {
	by: {
		lists: 6,
		photos: 0,
		reviews: 128,
	},
	field: 'content',
	total: 134,
}

const FOLLOWERS = 2400

const REVIEWS = [
	{
		date: new Date(2026, 8, 12),
		id: 'r1',
		rating: 5,
		store: STORES[1],
		text: 'The margherita is the best in the neighbourhood: thin, blistered, and it arrived hot. The burrata one is worth the extra.',
	},
	{
		date: new Date(2026, 8, 3),
		id: 'r2',
		rating: 4,
		store: STORES[0],
		text: 'Croissants are excellent. The brunch box was generous, but the juice came warm — order it separately.',
	},
	{
		date: new Date(2026, 7, 28),
		id: 'r3',
		rating: 5,
		store: STORES[5],
		text: 'Proper espresso, delivered in ten minutes, and they remembered no sugar. Rare.',
	},
]

function PublicProfile() {
	const [following, setFollowing] = useState(false)
	const [blocking, setBlocking] = useState(false)

	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				<Page width="detail">
					<Box
						bg="muted"
						padding="xl"
						rounded="xl"
					>
						<Page.Header
							action={
								<>
									<Button
										leftSection={<UserPlusIcon size={16} />}
										onClick={() => setFollowing((current) => !current)}
										variant="outline"
									>
										{following ? 'Following' : 'Follow'}
									</Button>
									<Button variant="outline">Share</Button>
									<ActionMenu
										actions={[
											{
												id: 'report',
												label: 'Report profile',
												leftSection: <FlagIcon size={16} />,
												onSelect: () => undefined,
											},
											{
												divided: true,
												id: 'block',
												label: 'Block Rafael',
												leftSection: <BanIcon size={16} />,
												onSelect: () => setBlocking(true),
												variant: 'destructive',
											},
										]}
										ariaLabel="Options for Rafael Nunes"
									/>
								</>
							}
							description={`Eats his way through Pinheiros\u00a0· ${plural(
								PROFILE_COUNTS.by.reviews,
								{
									one: '# review',
									other: '# reviews',
								},
							)}\u00a0· ${compactCount(FOLLOWERS)} followers`}
							eyebrow="Public profile"
							media={
								<Avatar
									alt="Rafael Nunes"
									size="lg"
								>
									RN
								</Avatar>
							}
							title="Rafael Nunes"
						/>
					</Box>
					<Tabs defaultValue="reviews">
						<Tabs.List
							ariaLabel="Profile content"
							block
							justified={false}
						>
							<Tabs.Trigger
								count={PROFILE_COUNTS.by.reviews}
								value="reviews"
							>
								Reviews
							</Tabs.Trigger>
							<Tabs.Trigger
								count={PROFILE_COUNTS.by.lists}
								value="lists"
							>
								Lists
							</Tabs.Trigger>
							<Tabs.Trigger
								count={PROFILE_COUNTS.by.photos}
								value="photos"
							>
								Photos
							</Tabs.Trigger>
						</Tabs.List>
						<Tabs.Content value="reviews">
							<List
								divided
								gap="md"
								itemKey="id"
								items={REVIEWS}
								renderItem={(review) => (
									<Flex
										align="start"
										gap="md"
									>
										<Avatar
											alt={review.store.name}
											size="md"
											variant="square"
										>
											{review.store.initials}
										</Avatar>
										<Flex
											align="stretch"
											direction="column"
											gap="xs"
										>
											<Flex
												align="center"
												gap="sm"
											>
												<Typography
													component="span"
													size="sm"
													weight="semibold"
												>
													{review.store.name}
												</Typography>
												<Typography
													component="span"
													size="xs"
													variant="muted"
												>
													{day(review.date)}
												</Typography>
											</Flex>
											<Rating
												ariaLabel={`${review.rating} of 5 stars`}
												readOnly
												size={14}
												value={review.rating}
											/>
											<Typography
												component="p"
												size="sm"
											>
												{review.text}
											</Typography>
										</Flex>
									</Flex>
								)}
							/>
						</Tabs.Content>
						<Tabs.Content value="lists">
							<Flex
								align="stretch"
								direction="column"
								gap="md"
							>
								<SectionHeading title="Favourite places" />
								<Grid
									columns={2}
									gap="md"
								>
									{STORES.slice(0, 2).map((store) => (
										<StoreCard
											key={store.id}
											store={store}
										/>
									))}
								</Grid>
							</Flex>
						</Tabs.Content>
						<Tabs.Content value="photos">
							<EmptyState
								description="When Rafael adds photos to a review, they show up here."
								icon={<CameraIcon size={20} />}
								size="sm"
								title="No photos yet"
							/>
						</Tabs.Content>
					</Tabs>
					<Confirm
						confirmProps={{
							variant: 'destructive',
						}}
						confirmText="Block Rafael"
						description="He can no longer see your profile or reviews, and you stop seeing his. You can unblock him later in Settings."
						onClose={() => setBlocking(false)}
						onConfirm={() => toast.success('Rafael Nunes is blocked')}
						open={blocking}
						title="Block Rafael Nunes?"
					/>
				</Page>
			</Layout.Content>
		</ConsumerShell>
	)
}

export function Profile({ variant }: { variant: ProfileVariant }) {
	return variant === 'public' ? <PublicProfile /> : <AccountHub />
}
