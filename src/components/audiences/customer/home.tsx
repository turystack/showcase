import { ArrowRightIcon, BadgePercentIcon } from '@turystack/react-icons'
import {
	Badge,
	Box,
	Button,
	Card,
	Carousel,
	Flex,
	Grid,
	Image,
	Layout,
	List,
	Loaded,
	Page,
	Typography,
} from '@turystack/react-ui'

import { ConsumerShell } from '@/components/audiences/customer/app-shell'
import {
	minutesRange,
	money,
	plural,
} from '@/components/audiences/customer/copy'
import {
	CATEGORIES,
	CUSTOMER,
	OPEN_STORE_TOTAL,
	STORES,
	type Store,
} from '@/components/audiences/customer/data'
import {
	type MockStatus,
	useMockOutcome,
} from '@/components/audiences/customer/outcome'
import {
	SectionHeading,
	SHELF_PER_VIEW,
	Shelf,
	StoreCard,
	StoreGridSkeleton,
	StoreRow,
} from '@/components/audiences/customer/parts'

/**
 * The first page after signing in, built for browsing rather than for a task.
 *
 * - `shelves` — category shortcuts, then titled rows that scroll sideways,
 *   each with "See all" into the full list, and every store at the end. The
 *   "Picked for you" shelf is its own read, still pending, in the shelf's
 *   own shape
 * - `hero` — one promotion carousel leads, and fewer shelves follow it. Its
 *   "Picked for you" read failed: only that block shows the error and its
 *   retry, and the rest of the page stands (a failed block never takes the
 *   screen down)
 *
 * There is no feed variant: none of the references ship one on the web.
 */
export type HomeVariant = 'shelves' | 'hero'

function CategoryShortcuts() {
	return (
		<Box paddingX="lg">
			<Carousel
				ariaLabel="Categories"
				perView={{
					base: 2,
					md: 4,
					sm: 3,
					xl: 6,
				}}
			>
				<Carousel.Content>
					{CATEGORIES.map((category) => (
						<Carousel.Item key={category.id}>
							<Box padding="xs">
								<Card
									ariaLabel={category.label}
									href={`#category-${category.id}`}
									size="sm"
								>
									<Card.Content>
										<Flex
											align="center"
											direction="column"
											gap="xs"
										>
											<category.icon size={28} />
											<Typography
												component="span"
												size="sm"
												weight="medium"
											>
												{category.label}
											</Typography>
										</Flex>
									</Card.Content>
								</Card>
							</Box>
						</Carousel.Item>
					))}
				</Carousel.Content>
				<Carousel.Previous />
				<Carousel.Next />
			</Carousel>
		</Box>
	)
}

/**
 * A shelf with a read of its own: the recommendations come from another
 * service than the shelves above, so they load, fail and retry on their own.
 * While pending the shelf keeps its title and draws the cards' shape; a
 * failure stays inside the shelf.
 */
function PickedForYou({ status }: { status: MockStatus }) {
	const picks = useMockOutcome<Store[]>(
		[
			...STORES,
		].reverse(),
		status,
	)

	return (
		<Box paddingX="lg">
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<SectionHeading
					subtitle="From what you order on weekday evenings"
					title="Picked for you"
				/>
				<Loaded
					loadingSection={
						<StoreGridSkeleton
							columns={SHELF_PER_VIEW}
							slots={4}
						/>
					}
					outcome={picks}
					size="sm"
				>
					{(stores) => (
						<Grid
							columns={SHELF_PER_VIEW}
							gap="md"
						>
							{stores.slice(0, 4).map((store) => (
								<StoreCard
									key={store.id}
									store={store}
								/>
							))}
						</Grid>
					)}
				</Loaded>
			</Flex>
		</Box>
	)
}

function AllStores() {
	return (
		<Box paddingX="lg">
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<SectionHeading
					subtitle={plural(OPEN_STORE_TOTAL, {
						one: '# store open now near you',
						other: '# stores open now near you',
					})}
					title="All stores"
				/>
				<List
					gap="sm"
					itemKey="id"
					items={STORES.slice(0, 5)}
					renderItem={(store) => <StoreRow store={store} />}
				/>
			</Flex>
		</Box>
	)
}

type Promo = {
	action: string
	description: string
	id: string
	/** The promotion's art, the same illustration its store carries. */
	image: string
	label: string
	title: string
}

const PROMOS: Promo[] = [
	{
		action: 'See the offers',
		description:
			'Breakfast at Padaria Aurora, with delivery on us until 11:00.',
		id: 'breakfast',
		image: '/audiences/store-bakery.svg',
		label: 'This week',
		title: '20% off breakfast',
	},
	{
		action: 'Order the combo',
		description: `A burger, fries and a drink at Brasa Burger Co. for ${money(3_990)}.`,
		id: 'combo',
		image: '/audiences/store-burger.svg',
		label: 'New on Acme',
		title: 'The Brasa combo',
	},
	{
		action: 'See the stores',
		description: `WEEKEND10 takes 10% off orders over ${money(5_000)} until Sunday.`,
		id: 'weekend',
		image: '/audiences/dish-pizza.svg',
		label: 'Coupon',
		title: '10% off this weekend',
	},
]

function PromoSlide({ promo }: { promo: Promo }) {
	return (
		<Box
			bg="muted"
			padding="xl"
			rounded="xl"
		>
			<Grid
				columns={5}
				gap="lg"
			>
				<Grid.Item span={3}>
					<Flex
						align="start"
						direction="column"
						gap="md"
					>
						<Badge
							size="sm"
							variant="solid"
						>
							{promo.label}
						</Badge>
						<Typography
							component="h2"
							size="4xl"
							weight="bold"
						>
							{promo.title}
						</Typography>
						<Typography
							component="p"
							maxWidth="sm"
							variant="muted"
						>
							{promo.description}
						</Typography>
						<Button rightSection={<ArrowRightIcon size={16} />}>
							{promo.action}
						</Button>
					</Flex>
				</Grid.Item>
				<Grid.Item span={2}>
					{/* Decorative: the slide's heading already says what it shows. */}
					<Image
						alt=""
						ratio="4/3"
						rounded="lg"
						src={promo.image}
					/>
				</Grid.Item>
			</Grid>
		</Box>
	)
}

function Hero() {
	return (
		<Box paddingX="lg">
			<Carousel
				ariaLabel="Promotions"
				loop
			>
				<Carousel.Content>
					{PROMOS.map((promo) => (
						<Carousel.Item key={promo.id}>
							<PromoSlide promo={promo} />
						</Carousel.Item>
					))}
				</Carousel.Content>
				<Carousel.Previous />
				<Carousel.Next />
				<Carousel.Dots />
			</Carousel>
		</Box>
	)
}

function OffersStrip() {
	return (
		<Box paddingX="lg">
			<Grid
				columns={3}
				gap="md"
			>
				{STORES.filter((store) => store.promo).map((store) => (
					<Card
						ariaLabel={`${store.promo} at ${store.name}`}
						href={`#store-${store.id}`}
						key={store.id}
						size="sm"
					>
						<Card.Content>
							<Flex
								align="center"
								gap="sm"
							>
								<BadgePercentIcon size={20} />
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
											weight="semibold"
										>
											{store.promo}
										</Typography>
										<Typography
											component="p"
											size="xs"
											truncate
											variant="muted"
										>
											{`${store.name}\u00a0· ${minutesRange(store.eta)}`}
										</Typography>
									</Flex>
								</Box>
							</Flex>
						</Card.Content>
					</Card>
				))}
			</Grid>
		</Box>
	)
}

export function Home({ variant }: { variant: HomeVariant }) {
	const cards = STORES.map((store) => (
		<StoreCard
			key={store.id}
			store={store}
		/>
	))

	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				<Flex
					align="stretch"
					direction="column"
					gap="xl"
				>
					{/* The page's one h1: every shelf below is a section of it. */}
					<Box paddingX="lg">
						<Page.Header
							description={`Delivering to ${CUSTOMER.address}`}
							title="Good evening, Melissa"
						/>
					</Box>
					{variant === 'hero' ? (
						<>
							<Hero />
							<Shelf
								subtitle="The places you order from most"
								title="Order again"
							>
								{cards}
							</Shelf>
							<Box paddingX="lg">
								<SectionHeading title="Offers near you" />
							</Box>
							<OffersStrip />
							<PickedForYou status="error" />
							<AllStores />
						</>
					) : (
						<>
							<CategoryShortcuts />
							<Shelf
								subtitle="The places you order from most"
								title="Order again"
							>
								{cards}
							</Shelf>
							<Shelf
								subtitle={`Under 20 minutes to ${CUSTOMER.street}`}
								title="Fastest near you"
							>
								{[
									...cards,
								].reverse()}
							</Shelf>
							<PickedForYou status="pending" />
							<AllStores />
						</>
					)}
				</Flex>
			</Layout.Content>
		</ConsumerShell>
	)
}
