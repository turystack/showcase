import {
	ChefHatIcon,
	ClockIcon,
	CoffeeIcon,
	FlagIcon,
	HeartIcon,
	InfoIcon,
	MinusIcon,
	PlusIcon,
	Share2Icon,
	ShieldAlertIcon,
	ShoppingBagIcon,
	StoreIcon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	type ActionMenuItem,
	Badge,
	Box,
	Button,
	Card,
	EmptyState,
	Flex,
	Grid,
	Image,
	Layout,
	List,
	Loaded,
	Page,
	Separator,
	Skeleton,
	Tabs,
	Typography,
	Unavailable,
} from '@turystack/react-ui'

import { ConsumerShell } from '@/components/audiences/customer/app-shell'
import {
	compactCount,
	distance,
	minutesRange,
	money,
	plural,
	rating,
	time,
} from '@/components/audiences/customer/copy'
import {
	DISHES,
	type Dish,
	reasonOf,
	STORES,
	type Store,
} from '@/components/audiences/customer/data'
import {
	type MockStatus,
	useMockOutcome,
} from '@/components/audiences/customer/outcome'
import {
	SectionHeading,
	SHELF_PER_CONTAINER,
	Shelf,
	StoreCard,
} from '@/components/audiences/customer/parts'

/**
 * Reading one item, in the two shapes the references use.
 *
 * Both open the way a detail page does: a narrow `Page width="detail"`
 * column, a back link to the parent instead of breadcrumbs, the identity with
 * its status as a badge, and the item's quick actions as one `ActionMenu` —
 * the first two as buttons, the rest behind its kebab.
 *
 * - `media-top` — a store: the banner under the identity, the store's facts,
 *   a category row that stays on screen while the menu scrolls under it, and
 *   the cart in its own column that never scrolls away (delivery apps)
 * - `media-side` — a product, or any collection of items: the media beside
 *   its description and price, an action bar that stays on screen, then what
 *   it contains (a music app's album page, applied to a bundle)
 *
 * The staying-on-screen parts are real: the category row and the action bar
 * are sticky inside the scrolling pane, and the cart is a second pane with a
 * scroll of its own.
 *
 * The store page is a read by id, so it has every state of one (UST-10):
 *
 * - `loading` — the read pending: the header and two sections as skeletons
 * - `not-found` — the id resolves to nothing (the store left Acme, or the
 *   link is wrong): the reason and the way back to the collection, no retry
 * - `denied` — the store sells alcohol and the account has not confirmed its
 *   age: the reason and the path that unlocks it, never the store's data
 *
 * An open store says nothing about being open in a badge: it is the resting
 * state, so its hours are a plain fact. Each action of the store menu comes
 * from the store's own `can` verdict, inert with its reason when refused.
 */
export type DetailsVariant =
	| 'media-top'
	| 'media-side'
	| 'loading'
	| 'not-found'
	| 'denied'

const STORE = STORES.find((store) => store.id === 'forno') ?? STORES[0]

/**
 * The menu read returns each section whole — a menu is not paginated — so
 * `total` is the read's own count for the section, not a count of the rows.
 */
const MENU = [
	{
		dishes: DISHES.slice(0, 2),
		id: 'popular',
		label: 'Most ordered',
		total: 2,
	},
	{
		dishes: DISHES.slice(0, 5),
		id: 'pizzas',
		label: 'Pizzas',
		total: 5,
	},
	{
		dishes: DISHES.slice(5),
		id: 'sweet',
		label: 'Sweet pizzas',
		total: 1,
	},
]

function DishCard({ dish }: { dish: Dish }) {
	return (
		<Card
			ariaLabel={dish.name}
			href={`#dish-${dish.id}`}
			size="sm"
		>
			<Card.Content>
				<Grid
					columns={3}
					gap="md"
				>
					<Grid.Item span={2}>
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
									component="h3"
									size="sm"
									weight="semibold"
								>
									{dish.name}
								</Typography>
								{dish.soldOut ? (
									<Badge
										dot
										size="sm"
										variant="warning"
									>
										Sold out today
									</Badge>
								) : (
									dish.tag && (
										<Badge
											size="sm"
											variant="secondary"
										>
											{dish.tag}
										</Badge>
									)
								)}
							</Flex>
							<Typography
								component="p"
								size="xs"
								variant="muted"
							>
								{dish.description}
							</Typography>
							<Typography
								component="p"
								size="sm"
								tabular
								weight="medium"
							>
								{money(dish.priceCents)}
							</Typography>
						</Flex>
					</Grid.Item>
					<Image
						alt={dish.name}
						fallback={<ChefHatIcon />}
						ratio="square"
						rounded="lg"
						src={dish.image}
					/>
				</Grid>
			</Card.Content>
		</Card>
	)
}

const CART = [
	{
		id: 'margherita',
		name: 'Margherita',
		note: 'Thin crust',
		priceCents: 5490,
		quantity: 1,
	},
	{
		id: 'quatro-queijos',
		name: 'Quatro queijos',
		note: 'Half portion',
		priceCents: 3145,
		quantity: 1,
	},
	{
		id: 'guarana',
		name: 'Guaraná 2 L',
		note: 'Cold',
		priceCents: 1200,
		quantity: 2,
	},
]

/** The cart read's own totals, in cents — the screen never adds them up. */
const CART_TOTALS = {
	deliveryCents: 499,
	itemCount: 4,
	serviceCents: 99,
	subtotalCents: 11035,
	totalCents: 11633,
}

function CartLine({ label, value }: { label: string; value: string }) {
	return (
		<Flex justify="between">
			<Typography
				component="span"
				size="sm"
				variant="muted"
			>
				{label}
			</Typography>
			<Typography
				component="span"
				size="sm"
				tabular
			>
				{value}
			</Typography>
		</Flex>
	)
}

function CartAside() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Flex
				align="center"
				justify="between"
			>
				<Typography
					component="h2"
					size="lg"
					weight="bold"
				>
					Your order
				</Typography>
				<Typography
					component="span"
					size="sm"
					tabular
					variant="muted"
				>
					{plural(CART_TOTALS.itemCount, {
						one: '# item',
						other: '# items',
					})}
				</Typography>
			</Flex>
			<Typography
				component="p"
				size="xs"
				variant="muted"
			>
				{`From ${STORE.name}\u00a0· ${minutesRange(STORE.eta)}`}
			</Typography>
			<List
				divided
				gap="sm"
				itemKey="id"
				items={CART}
				renderItem={(line) => (
					<Flex
						align="center"
						gap="sm"
					>
						<Box
							grow
							overflow="hidden"
						>
							<Flex
								align="stretch"
								direction="column"
								gap="none"
							>
								<Typography
									component="p"
									size="sm"
									truncate
									weight="medium"
								>
									{line.name}
								</Typography>
								<Typography
									component="p"
									size="xs"
									tabular
									variant="muted"
								>
									{`${line.note}\u00a0· ${money(line.priceCents)}`}
								</Typography>
							</Flex>
						</Box>
						<Flex
							align="center"
							gap="xs"
						>
							<Button
								ariaLabel={
									line.quantity === 1
										? `Remove ${line.name} from the cart`
										: `One less ${line.name}`
								}
								size="icon-xs"
								variant="outline"
							>
								<MinusIcon size={12} />
							</Button>
							<Typography
								component="span"
								size="sm"
								tabular
								weight="medium"
							>
								{line.quantity}
							</Typography>
							<Button
								ariaLabel={`One more ${line.name}`}
								size="icon-xs"
								variant="outline"
							>
								<PlusIcon size={12} />
							</Button>
						</Flex>
					</Flex>
				)}
			/>
			<Separator />
			<Flex
				align="stretch"
				direction="column"
				gap="xs"
			>
				<CartLine
					label="Subtotal"
					value={money(CART_TOTALS.subtotalCents)}
				/>
				<CartLine
					label="Delivery"
					value={money(CART_TOTALS.deliveryCents)}
				/>
				<CartLine
					label="Service fee"
					value={money(CART_TOTALS.serviceCents)}
				/>
			</Flex>
			<Separator />
			<Flex justify="between">
				<Typography
					component="span"
					weight="bold"
				>
					Total
				</Typography>
				<Typography
					component="span"
					tabular
					weight="bold"
				>
					{money(CART_TOTALS.totalCents)}
				</Typography>
			</Flex>
			<Button
				block
				leftSection={<ShoppingBagIcon size={16} />}
				size="lg"
			>
				Go to checkout
			</Button>
		</Flex>
	)
}

/**
 * The store's actions, once: Save and Share as buttons, the rest folded.
 * Each comes from the store's own verdict; a refused one stays, inert, with
 * the reason.
 */
function storeActions(store: Store): ActionMenuItem[] {
	return [
		{
			disabledReason: reasonOf(store.can.favourite),
			id: 'save',
			label: store.saved ? 'Saved' : 'Save',
			leftSection: <HeartIcon size={16} />,
			onSelect: () => undefined,
		},
		{
			id: 'share',
			label: 'Share',
			leftSection: <Share2Icon size={16} />,
			onSelect: () => undefined,
		},
		{
			id: 'information',
			label: 'Store information',
			leftSection: <InfoIcon size={16} />,
			onSelect: () => undefined,
		},
		{
			disabledReason: reasonOf(store.can.report),
			divided: true,
			id: 'report',
			label: 'Report this store',
			leftSection: <FlagIcon size={16} />,
			onSelect: () => undefined,
		},
	]
}

function storeFacts(store: Store) {
	return [
		{
			label: 'Hours',
			value:
				store.hours.status === 'open'
					? `Open until ${time(store.hours.closesAt)}`
					: `Opens at ${time(store.hours.opensAt)}`,
		},
		{
			label: 'Delivery',
			value: `${minutesRange(store.eta)}\u00a0· ${
				store.feeCents === 0 ? 'free' : money(store.feeCents)
			}`,
		},
		{
			label: 'Minimum order',
			value: money(3000),
		},
	]
}

/** The store page's header and two sections, before the read lands. */
function StorePageSkeleton() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="lg"
		>
			<Skeleton
				height="xs"
				width="sm"
			/>
			<Skeleton
				height="md"
				width="lg"
			/>
			<Skeleton
				height="sm"
				width="md"
			/>
			<Skeleton height="xl" />
			<Grid
				columns={3}
				gap="md"
			>
				<Skeleton height="lg" />
				<Skeleton height="lg" />
				<Skeleton height="lg" />
			</Grid>
			<Skeleton height="lg" />
			<Skeleton height="lg" />
		</Flex>
	)
}

/** What each variant's store read answers. */
const STORE_READ: Record<Exclude<DetailsVariant, 'media-side'>, MockStatus> = {
	denied: 'denied',
	loading: 'pending',
	'media-top': 'success',
	'not-found': 'not_found',
}

const BACK_TO_COLLECTION = (
	<Button
		href="#"
		size="sm"
		variant="outline"
	>
		Back to restaurants
	</Button>
)

/**
 * The store page as a read by id. Loaded paints the state in the canonical
 * order; the not-found and denied cards are the page's own heading, and only
 * a store that resolved gets the cart column beside it.
 */
function StoreRead({ status }: { status: MockStatus }) {
	const read = useMockOutcome(
		STORE,
		status,
		status === 'denied'
			? 'This store sells alcohol. Confirm in your account that you are 18 or over to see it.'
			: 'This store is not on Acme anymore, or the link is wrong.',
	)

	if (read.status === 'success') {
		return <StorePage store={read.data} />
	}

	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				<Page width="detail">
					<Page.Content>
						<Loaded
							deniedSection={
								<Unavailable
									action={
										<Flex
											gap="sm"
											justify="center"
											wrap="wrap"
										>
											<Button
												href="#"
												size="sm"
												variant="outline"
											>
												Confirm your age
											</Button>
											<Button
												href="#"
												size="sm"
												variant="link"
											>
												Back to restaurants
											</Button>
										</Flex>
									}
									headingLevel={1}
									icon={<ShieldAlertIcon />}
									reason={read.status === 'denied' ? read.reason : undefined}
									size="lg"
									title="This store is for adults only"
								/>
							}
							loadingSection={<StorePageSkeleton />}
							notFoundSection={
								<EmptyState
									action={BACK_TO_COLLECTION}
									description={
										read.status === 'not_found' ? read.reason : undefined
									}
									headingLevel={1}
									icon={<StoreIcon />}
									size="lg"
									title="This store isn’t here anymore"
								/>
							}
							outcome={read}
							size="lg"
						>
							{() => null}
						</Loaded>
					</Page.Content>
				</Page>
			</Layout.Content>
		</ConsumerShell>
	)
}

function StorePage({ store }: { store: Store }) {
	return (
		<ConsumerShell>
			<Layout.Content span={3}>
				<Page width="detail">
					<Page.Header
						action={
							<ActionMenu
								actions={storeActions(store)}
								ariaLabel={`Options for ${store.name}`}
								as="buttons"
							/>
						}
						back={{
							href: '#',
							label: store.category,
						}}
						description={`★ ${rating(store.rating)} (${plural(store.reviews, {
							one: '# rating',
							other: `${compactCount(store.reviews)} ratings`,
						})})\u00a0· ${store.category}\u00a0· ${distance(store.distanceMetres)}`}
						icon={<store.icon size={18} />}
						title={store.name}
					/>
					<Page.Content>
						{/* The cover, decorative: the store's name is the heading above it. */}
						<Image
							alt=""
							fallback={<store.icon />}
							loading="eager"
							ratio="21/9"
							rounded="xl"
							src={store.image}
						/>
						<Grid
							columns={3}
							gap="md"
						>
							{storeFacts(store).map((fact) => (
								<Card
									key={fact.label}
									size="sm"
								>
									<Card.Content>
										<Typography
											component="p"
											size="xs"
											variant="muted"
										>
											{fact.label}
										</Typography>
										<Typography
											component="p"
											size="sm"
											tabular
											weight="semibold"
										>
											{fact.value}
										</Typography>
									</Card.Content>
								</Card>
							))}
						</Grid>
						{/* The category row sticks to the top of the scrolling pane. */}
						<Box
							bg="background"
							position="sticky"
						>
							<Tabs defaultValue="popular">
								<Tabs.List
									ariaLabel="Menu sections"
									block
								>
									{MENU.map((section) => (
										<Tabs.Trigger
											count={section.total}
											key={section.id}
											value={section.id}
										>
											{section.label}
										</Tabs.Trigger>
									))}
									<Tabs.Trigger value="drinks">Drinks</Tabs.Trigger>
								</Tabs.List>
							</Tabs>
						</Box>
						{MENU.map((section) => (
							<Flex
								align="stretch"
								direction="column"
								gap="md"
								key={section.id}
							>
								<SectionHeading title={section.label} />
								<Flex
									align="stretch"
									direction="column"
									gap="md"
								>
									{section.dishes.map((dish) => (
										<DishCard
											dish={dish}
											key={dish.id}
										/>
									))}
								</Flex>
							</Flex>
						))}
					</Page.Content>
				</Page>
			</Layout.Content>
			<Layout.Content
				bg="muted"
				span={1}
			>
				<CartAside />
			</Layout.Content>
		</ConsumerShell>
	)
}

const BUNDLE_PRICE_CENTS = 8990

const BOX_ITEMS = [
	{
		detail: 'Sourdough, 750 g',
		id: 'bread',
		name: 'Country loaf',
		quantity: '1',
	},
	{
		detail: 'Butter, baked this morning',
		id: 'croissant',
		name: 'Croissants',
		quantity: '4',
	},
	{
		detail: 'Minas cheese, 300 g',
		id: 'cheese',
		name: 'Queijo minas frescal',
		quantity: '1',
	},
	{
		detail: 'Pão de queijo, ready to bake',
		id: 'pao-de-queijo',
		name: 'Pão de queijo',
		quantity: '12',
	},
	{
		detail: 'Orange, pressed today, 1 L',
		id: 'juice',
		name: 'Orange juice',
		quantity: '1',
	},
	{
		detail: 'Guava, 250 g jar',
		id: 'goiabada',
		name: 'Goiabada cascão',
		quantity: '1',
	},
]

/** The bundle's actions, once: Save and Share as buttons, Report folded. */
const BUNDLE_ACTIONS: ActionMenuItem[] = [
	{
		id: 'save',
		label: 'Save',
		leftSection: <HeartIcon size={16} />,
		onSelect: () => undefined,
	},
	{
		id: 'share',
		label: 'Share',
		leftSection: <Share2Icon size={16} />,
		onSelect: () => undefined,
	},
	{
		divided: true,
		id: 'report',
		label: 'Report a problem',
		leftSection: <FlagIcon size={16} />,
		onSelect: () => undefined,
	},
]

function ProductPage() {
	const aurora = STORES[0]

	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				<Page width="detail">
					<Page.Header
						action={
							<ActionMenu
								actions={BUNDLE_ACTIONS}
								ariaLabel="Options for the weekend brunch box"
								as="buttons"
							/>
						}
						back={{
							href: '#',
							label: aurora.name,
						}}
						badge={
							<Badge
								size="sm"
								variant="secondary"
							>
								Bundle · serves 4
							</Badge>
						}
						description={`${aurora.name}\u00a0· ${plural(BOX_ITEMS.length, {
							one: '# item',
							other: '# items',
						})}\u00a0· ★ ${rating(4.9)} (${plural(412, {
							one: '# rating',
							other: '# ratings',
						})})`}
						title="Weekend brunch box"
					/>
					<Page.Content>
						<Grid
							columns={5}
							gap="lg"
						>
							<Grid.Item span={2}>
								<Image
									alt="Weekend brunch box: bread, croissants, cheese and juice"
									fallback={<CoffeeIcon />}
									loading="eager"
									ratio="square"
									rounded="xl"
									src="/audiences/bundle-brunch.svg"
								/>
							</Grid.Item>
							<Grid.Item span={3}>
								<Flex
									align="start"
									direction="column"
									gap="md"
								>
									<Typography
										component="p"
										size="sm"
										variant="muted"
									>
										Everything for a slow Saturday morning, baked at 6 and
										delivered warm. Order by Friday 22:00 for Saturday or Sunday
										delivery between 8:00 and 11:00.
									</Typography>
									<Flex
										align="center"
										gap="sm"
									>
										<Typography
											component="span"
											size="2xl"
											tabular
											weight="bold"
										>
											{money(BUNDLE_PRICE_CENTS)}
										</Typography>
										<Typography
											component="span"
											size="sm"
											tabular
											variant="muted"
										>
											{`${money(1850)} less than buying each item`}
										</Typography>
									</Flex>
								</Flex>
							</Grid.Item>
						</Grid>
						{/* The action bar stays in view while the contents scroll. */}
						<Box
							bg="background"
							paddingY="sm"
							position="sticky"
						>
							<Flex
								align="center"
								block
								gap="md"
								justify="between"
								wrap="wrap"
							>
								<Button leftSection={<ShoppingBagIcon size={16} />}>
									{`Add to cart · ${money(BUNDLE_PRICE_CENTS)}`}
								</Button>
								<Flex
									align="center"
									gap="xs"
								>
									<ClockIcon size={14} />
									<Typography
										component="span"
										size="sm"
										variant="muted"
									>
										Next delivery: Saturday, 8:00–11:00
									</Typography>
								</Flex>
							</Flex>
						</Box>
						<Flex
							align="stretch"
							direction="column"
							gap="sm"
						>
							<SectionHeading title="In the box" />
							<List
								divided
								itemKey="id"
								items={BOX_ITEMS}
								renderItem={(item, index) => (
									<Flex
										align="center"
										gap="lg"
									>
										<Typography
											component="span"
											size="sm"
											tabular
											variant="muted"
										>
											{index + 1}
										</Typography>
										<Box grow>
											<Typography
												component="p"
												size="sm"
												weight="semibold"
											>
												{item.name}
											</Typography>
											<Typography
												component="p"
												size="xs"
												variant="muted"
											>
												{item.detail}
											</Typography>
										</Box>
										<Typography
											component="span"
											size="sm"
											tabular
										>
											× {item.quantity}
										</Typography>
									</Flex>
								)}
							/>
						</Flex>
						{/* The column is narrow, so the shelf counts cards by its own width. */}
						<Shelf
							perView={SHELF_PER_CONTAINER}
							responsiveTo="container"
							title="You might also like"
						>
							{STORES.map((store) => (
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

export function Details({ variant }: { variant: DetailsVariant }) {
	if (variant === 'media-side') {
		return <ProductPage />
	}

	return <StoreRead status={STORE_READ[variant]} />
}
