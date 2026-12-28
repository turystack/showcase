import { HeartFilledIcon, HeartIcon, StarIcon } from '@turystack/react-icons'
import {
	Avatar,
	Badge,
	Box,
	Button,
	Card,
	Carousel,
	type CarouselPerViewResponsive,
	type CarouselResponsiveTo,
	Flex,
	Grid,
	Image,
	Skeleton,
	Typography,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import {
	compactCount,
	distance,
	minutesRange,
	money,
	rating,
	time,
} from '@/components/audiences/customer/copy'
import { reasonOf, type Store } from '@/components/audiences/customer/data'

/**
 * The pieces every Customer screen repeats: the store card and row, their
 * skeletons, and the shelf.
 *
 * Photos are `Image` with the store's `image` URL; a missing file shows the
 * store's category glyph on a muted surface, in the photo's own ratio.
 *
 * Status follows the exception rule: an open store says nothing about being
 * open; a closed one carries a warning badge with when it opens. A promotion
 * is not a status, so it is a neutral badge.
 */

/** The sentence a write carries while the connection is down (UST-12). */
export const NO_CONNECTION =
	'No connection. Try again once you are back online.'

/**
 * Rating, time and fee — the three numbers a delivery shopper decides on.
 *
 * Two unbreakable groups: the rating with its review count, then time and fee
 * joined by "·". A narrow card wraps between the groups, so no line ever ends
 * or starts on a separator — "15–25 mins · Free delivery" stays whole.
 */
export function StoreFacts({ store }: { store: Store }) {
	const fee = store.feeCents === 0 ? 'Free delivery' : money(store.feeCents)

	return (
		<Flex
			align="center"
			gap="sm"
			wrap="wrap"
		>
			<Flex
				align="center"
				gap="xs"
			>
				<StarIcon size={12} />
				<Typography
					component="span"
					noWrap
					size="xs"
					tabular
					weight="medium"
				>
					{rating(store.rating)}
				</Typography>
				<Typography
					component="span"
					noWrap
					size="xs"
					tabular
					variant="muted"
				>
					{`(${compactCount(store.reviews)})`}
				</Typography>
			</Flex>
			<Typography
				component="span"
				noWrap
				size="xs"
				tabular
				variant="muted"
			>
				{`${minutesRange(store.eta)} · ${fee}`}
			</Typography>
		</Flex>
	)
}

/** Closed is the exception, so only closed gets a badge. */
export function StoreHoursBadge({ store }: { store: Store }) {
	if (store.hours.status === 'open') {
		return null
	}

	return (
		<Badge
			dot
			size="sm"
			variant="warning"
		>
			{`Closed · opens ${time(store.hours.opensAt)}`}
		</Badge>
	)
}

/**
 * Save or unsave, from the store's own verdict. Offline it stays on screen,
 * inert, with the reason — a write never waits in a queue.
 */
export function FavouriteButton({
	offline = false,
	store,
}: {
	offline?: boolean
	store: Store
}) {
	return (
		<Button
			ariaLabel={
				store.saved
					? `Remove ${store.name} from favourites`
					: `Save ${store.name}`
			}
			disabledReason={offline ? NO_CONNECTION : reasonOf(store.can.favourite)}
			size="icon-sm"
			variant="ghost"
		>
			{store.saved ? <HeartFilledIcon size={16} /> : <HeartIcon size={16} />}
		</Button>
	)
}

type StoreHeadingLevel = 'h2' | 'h3'

/** The line under the facts: the exception if there is one, else the offer, else where. */
function StoreFootnote({ store }: { store: Store }) {
	if (store.hours.status === 'closed') {
		return <StoreHoursBadge store={store} />
	}
	if (store.promo) {
		return (
			<Badge
				size="sm"
				variant="secondary"
			>
				{store.promo}
			</Badge>
		)
	}

	return (
		<Typography
			component="span"
			size="xs"
			variant="muted"
		>
			{`${store.category} · ${distance(store.distanceMetres)}`}
		</Typography>
	)
}

/**
 * Image first: the grid card of a store. The card is a link into the store;
 * the favourite button sits above that link and acts on its own.
 */
export function StoreCard({
	headingLevel = 'h3',
	offline,
	store,
}: {
	/** h3 under a shelf's h2; h2 where the stores sit straight under the page's h1. */
	headingLevel?: StoreHeadingLevel
	offline?: boolean
	store: Store
}) {
	return (
		<Card
			ariaLabel={store.name}
			href="#"
			size="sm"
		>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="sm"
				>
					<Image
						alt={store.name}
						fallback={<store.icon />}
						ratio="16/9"
						rounded="lg"
						src={store.image}
					/>
					<Flex
						align="start"
						gap="xs"
						justify="between"
					>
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
									component={headingLevel}
									size="sm"
									truncate
									weight="semibold"
								>
									{store.name}
								</Typography>
								<StoreFacts store={store} />
							</Flex>
						</Box>
						<FavouriteButton
							offline={offline}
							store={store}
						/>
					</Flex>
					{/* Every card has the same three lines, so a shelf of them lines up. */}
					<Flex>
						<StoreFootnote store={store} />
					</Flex>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** The same store as a row: logo, name, facts, and the favourite on the right. */
export function StoreRow({
	headingLevel = 'h3',
	store,
}: {
	/** h3 under a shelf's h2; h2 where the stores sit straight under the page's h1. */
	headingLevel?: StoreHeadingLevel
	store: Store
}) {
	return (
		<Card
			ariaLabel={store.name}
			href="#"
			size="sm"
		>
			<Card.Content>
				<Flex
					align="center"
					gap="md"
				>
					<Avatar
						alt={store.name}
						size="lg"
						variant="square"
					>
						{store.initials}
					</Avatar>
					<Box
						grow
						overflow="hidden"
					>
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
									component={headingLevel}
									size="sm"
									truncate
									weight="semibold"
								>
									{store.name}
								</Typography>
								<StoreHoursBadge store={store} />
								{store.promo && store.hours.status === 'open' && (
									<Badge
										size="sm"
										variant="secondary"
									>
										{store.promo}
									</Badge>
								)}
							</Flex>
							<Typography
								component="span"
								size="xs"
								variant="muted"
							>
								{`${store.category} · ${distance(store.distanceMetres)}`}
							</Typography>
							<StoreFacts store={store} />
						</Flex>
					</Box>
					<FavouriteButton store={store} />
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** A store card that has not arrived yet, in the card's own shape. */
export function StoreCardSkeleton() {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="sm"
				>
					<Skeleton height="xl" />
					<Skeleton
						height="sm"
						width="lg"
					/>
					<Skeleton
						height="xs"
						width="md"
					/>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** A store row that has not arrived yet, in the row's own shape. */
export function StoreRowSkeleton() {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="center"
					gap="md"
				>
					<Skeleton
						height="lg"
						width="lg"
					/>
					<Box grow>
						<Flex
							align="stretch"
							direction="column"
							gap="xs"
						>
							<Skeleton
								height="sm"
								width="lg"
							/>
							<Skeleton
								height="xs"
								width="md"
							/>
						</Flex>
					</Box>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** A grid of card skeletons in the columns the loaded grid will use. */
export function StoreGridSkeleton({
	columns,
	slots = 8,
}: {
	columns: CarouselPerViewResponsive
	slots?: number
}) {
	return (
		<Grid
			columns={columns}
			gap="md"
		>
			{Array.from(
				{
					length: slots,
				},
				(_, slot) => (
					// Placeholders have no identity but their position.
					// biome-ignore lint/suspicious/noArrayIndexKey: static placeholders
					<StoreCardSkeleton key={slot} />
				),
			)}
		</Grid>
	)
}

/** Title on the left, the way into the whole set on the right. */
export function SectionHeading({
	action,
	subtitle,
	title,
}: {
	action?: ReactNode
	subtitle?: string
	title: string
}) {
	return (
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
					component="h2"
					size="xl"
					weight="bold"
				>
					{title}
				</Typography>
				{subtitle && (
					<Typography
						component="p"
						size="sm"
						variant="muted"
					>
						{subtitle}
					</Typography>
				)}
			</Flex>
			{action}
		</Flex>
	)
}

/**
 * How many cards a shelf shows. The app is desktop-only (≥ 1280 px, fluid):
 * three across at the narrowest supported window, four from 1280px of
 * screen. The smaller steps only matter to a shelf inside a narrow column.
 */
export const SHELF_PER_VIEW: CarouselPerViewResponsive = {
	base: 1,
	lg: 3,
	sm: 2,
	xl: 4,
}

/**
 * The same shelf measured on its own width (`responsiveTo="container"`), for a
 * shelf narrower than the screen — beside a sidebar or in a detail column.
 * Never under 256px a card.
 */
export const SHELF_PER_CONTAINER: CarouselPerViewResponsive = {
	base: 1,
	md: 3,
	sm: 2,
	xl: 4,
}

/**
 * A shelf: a titled row that scrolls sideways, with "See all" into the full
 * list. The arrows are the carousel's own, in the margin either side of the
 * track; the `paddingX` on the box is that margin.
 */
export function Shelf({
	children,
	perView = SHELF_PER_VIEW,
	responsiveTo,
	subtitle,
	title,
}: {
	children: ReactNode[]
	perView?: CarouselPerViewResponsive
	/** Whose width `perView` measures: the screen (default) or the shelf. */
	responsiveTo?: CarouselResponsiveTo
	subtitle?: string
	title: string
}) {
	return (
		<Box paddingX="lg">
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<SectionHeading
					action={
						<Button
							href="#"
							size="sm"
							variant="link"
						>
							See all
						</Button>
					}
					subtitle={subtitle}
					title={title}
				/>
				<Carousel
					ariaLabel={title}
					perView={perView}
					responsiveTo={responsiveTo}
				>
					<Carousel.Content>
						{children.map((child, index) => (
							// Shelves are static lists; the position is the identity.
							// biome-ignore lint/suspicious/noArrayIndexKey: static content
							<Carousel.Item key={index}>
								{/* Room for the card's ring, which the track would clip. */}
								<Box padding="xs">{child}</Box>
							</Carousel.Item>
						))}
					</Carousel.Content>
					<Carousel.Previous />
					<Carousel.Next />
				</Carousel>
			</Flex>
		</Box>
	)
}
