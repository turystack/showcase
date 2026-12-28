import {
	HistoryIcon,
	PlusIcon,
	SearchIcon,
	SlidersHorizontalIcon,
} from '@turystack/react-icons'
import {
	Avatar,
	Badge,
	Box,
	Button,
	Card,
	Checkbox,
	EmptyState,
	FilterBar,
	FilterChip,
	Flex,
	Grid,
	Image,
	Layout,
	List,
	Loaded,
	Page,
	Pagination,
	Radio,
	Separator,
	Sheet,
	Skeleton,
	Slider,
	Switch,
	Tag,
	Toggle,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { ConsumerShell } from '@/components/audiences/customer/app-shell'
import { count, money, plural } from '@/components/audiences/customer/copy'
import {
	CATEGORIES,
	type CountsRead,
	CUSTOMER,
	DISHES,
	type Dish,
	PIZZA_SEARCH_FACETS,
	PIZZA_STORES,
	reasonOf,
	type SearchKind,
	type Store,
} from '@/components/audiences/customer/data'
import {
	type MockStatus,
	useMockOutcome,
} from '@/components/audiences/customer/outcome'
import {
	SectionHeading,
	SHELF_PER_VIEW,
	StoreCard,
	StoreFacts,
	StoreGridSkeleton,
	StoreRow,
} from '@/components/audiences/customer/parts'

/**
 * Search, before and after the query.
 *
 * - `categories` — the field is empty: recent searches, and every category
 *   as a tile to browse by instead of typing
 * - `top-result` — "pizza": the best match large, the dishes beside it, and
 *   the rest grouped by kind under a row of scope pills, each with its count
 * - `sidebar-filters` — the same results as a list, its filters always open
 *   in a column beside it, every applied one also a chip above the list
 * - `sheet-filters` — the filters behind one button, in a side sheet, for a
 *   results page that keeps its whole width for the cards
 * - `loading` — the results read pending: the query and the scopes stay, the
 *   scopes without numbers, the results as skeletons
 * - `no-results` — a query nothing matches: what to try instead
 * - `error` — the read failed: the frame stays, the results area retries
 *
 * The scope counts are the search read's facets (SRC-5): the index counts a
 * free-text match, never the hits on screen, and until the read lands the
 * pills carry no number. The store list is a cursor read: "Load more", no
 * total.
 */
export type SearchResultsVariant =
	| 'categories'
	| 'top-result'
	| 'sidebar-filters'
	| 'sheet-filters'
	| 'loading'
	| 'no-results'
	| 'error'

const QUERY = 'pizza'

const NO_MATCH_QUERY = 'acarajé'

/** What the search read answers for one query: hits per kind and the facets. */
type SearchHits = {
	dishes: Dish[]
	facets: CountsRead<SearchKind>
	stores: Store[]
	top: Store
}

const PIZZA_HITS: SearchHits = {
	dishes: DISHES,
	facets: PIZZA_SEARCH_FACETS,
	stores: PIZZA_STORES,
	top: PIZZA_STORES.find((store) => store.id === 'forno') ?? PIZZA_STORES[0],
}

const SCOPES: {
	id: 'all' | SearchKind
	label: string
}[] = [
	{
		id: 'all',
		label: 'All',
	},
	{
		id: 'stores',
		label: 'Stores',
	},
	{
		id: 'dishes',
		label: 'Dishes',
	},
	{
		id: 'grocery',
		label: 'Grocery',
	},
	{
		id: 'offers',
		label: 'Offers',
	},
]

/**
 * One choice among the kinds of result, as a single-choice pill group: the
 * one in force is filled and pressed. Each pill carries its facet count once
 * the read has landed, and none while it is pending or failed.
 */
function ScopeChips({ facets }: { facets?: CountsRead<SearchKind> }) {
	const [scope, setScope] = useState<(typeof SCOPES)[number]['id']>('all')

	return (
		<Toggle.Group
			ariaLabel="Result kind"
			mode="single"
			onChange={([next]) => {
				const picked = SCOPES.find((option) => option.id === next)
				if (picked) {
					setScope(picked.id)
				}
			}}
			shape="pill"
			size="sm"
			value={[
				scope,
			]}
			variant="outline"
		>
			{SCOPES.map((option) => (
				<Toggle
					key={option.id}
					value={option.id}
				>
					{option.label}
					{facets ? (
						<Typography
							component="span"
							size="xs"
							tabular
							variant="inherit"
						>
							{count(option.id === 'all' ? facets.total : facets.by[option.id])}
						</Typography>
					) : null}
				</Toggle>
			))}
		</Toggle.Group>
	)
}

/** The page's title: the query, and — once the read lands — what it found. */
function ResultsHeader({
	facets,
	query,
}: {
	facets?: CountsRead<SearchKind>
	query: string
}) {
	return (
		<Page.Header
			description={
				facets
					? `${plural(facets.by.stores, {
							one: '# store',
							other: '# stores',
						})} and ${plural(facets.by.dishes, {
							one: '# dish',
							other: '# dishes',
						})} deliver to ${CUSTOMER.street}`
					: `Stores, dishes and groceries that deliver to ${CUSTOMER.street}`
			}
			title={`Results for “${query}”`}
		/>
	)
}

type SearchFilters = {
	dietary: string[]
	freeDelivery: boolean
	pickup: boolean
	rating: 'any' | '4.0' | '4.5'
}

const START_FILTERS: SearchFilters = {
	dietary: [
		'vegetarian',
	],
	freeDelivery: true,
	pickup: false,
	rating: '4.5',
}

const NO_FILTERS: SearchFilters = {
	dietary: [],
	freeDelivery: false,
	pickup: false,
	rating: 'any',
}

const DIETARY = [
	{
		label: 'Vegetarian',
		value: 'vegetarian',
	},
	{
		label: 'Vegan',
		value: 'vegan',
	},
	{
		label: 'Gluten-free',
		value: 'gluten-free',
	},
	{
		label: 'Lactose-free',
		value: 'lactose-free',
	},
]

const RATINGS = [
	{
		label: 'Any rating',
		value: 'any',
	},
	{
		label: '4.0 and up',
		value: '4.0',
	},
	{
		label: '4.5 and up',
		value: '4.5',
	},
] as const

/** How many filters are applied — the screen's own state, not data. */
function appliedCount(filters: SearchFilters): number {
	return (
		Number(filters.freeDelivery) +
		Number(filters.pickup) +
		Number(filters.rating !== 'any') +
		filters.dietary.length
	)
}

function FilterGroup({
	children,
	title,
}: {
	children: ReactNode
	title: string
}) {
	return (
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
				{title}
			</Typography>
			{children}
		</Flex>
	)
}

function Filters({
	onChange,
	value,
}: {
	onChange: (next: SearchFilters) => void
	value: SearchFilters
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="lg"
		>
			<FilterGroup title="Sort by">
				<Radio.Group
					ariaLabel="Sort by"
					defaultValue="relevance"
					items={[
						{
							label: 'Relevance',
							value: 'relevance',
						},
						{
							label: 'Fastest delivery',
							value: 'fastest',
						},
						{
							label: 'Highest rated',
							value: 'rating',
						},
						{
							label: 'Distance',
							value: 'distance',
						},
					]}
				/>
			</FilterGroup>
			<Separator />
			<FilterGroup title="Delivery">
				<Switch
					checked={value.freeDelivery}
					label="Free delivery"
					onCheckedChange={(freeDelivery) =>
						onChange({
							...value,
							freeDelivery,
						})
					}
				/>
				<Switch
					checked={value.pickup}
					label="Pickup available"
					onCheckedChange={(pickup) =>
						onChange({
							...value,
							pickup,
						})
					}
				/>
			</FilterGroup>
			<Separator />
			<FilterGroup title="Delivery time">
				{/* The value row follows the thumb, and the thumb speaks the unit. */}
				<Slider
					ariaLabel="Delivery time"
					defaultValue={60}
					formatValue={(minutes) => `Up to ${minutes} min`}
					max={60}
					min={10}
					mode="single"
					orientation="horizontal"
					showValue
					step={5}
				/>
			</FilterGroup>
			<Separator />
			<FilterGroup title="Rating">
				<Radio.Group
					ariaLabel="Rating"
					items={[
						...RATINGS,
					]}
					onChange={(rating) => {
						const picked = RATINGS.find((option) => option.value === rating)
						if (picked) {
							onChange({
								...value,
								rating: picked.value,
							})
						}
					}}
					value={value.rating}
				/>
			</FilterGroup>
			<Separator />
			<FilterGroup title="Dietary">
				<Checkbox.Group
					ariaLabel="Dietary"
					items={DIETARY}
					onChange={(dietary) =>
						onChange({
							...value,
							dietary,
						})
					}
					value={value.dietary}
				/>
			</FilterGroup>
		</Flex>
	)
}

/** Every applied filter as a chip with ×; Clear filters is the bar's own. */
function AppliedFilters({
	onChange,
	value,
}: {
	onChange: (next: SearchFilters) => void
	value: SearchFilters
}) {
	const rating = RATINGS.find((option) => option.value === value.rating)

	return (
		<FilterBar onClear={() => onChange(NO_FILTERS)}>
			<FilterChip
				label="Free delivery"
				onRemove={() =>
					onChange({
						...value,
						freeDelivery: false,
					})
				}
				value={value.freeDelivery ? 'Yes' : undefined}
			/>
			<FilterChip
				label="Pickup"
				onRemove={() =>
					onChange({
						...value,
						pickup: false,
					})
				}
				value={value.pickup ? 'Yes' : undefined}
			/>
			<FilterChip
				label="Rating"
				onRemove={() =>
					onChange({
						...value,
						rating: 'any',
					})
				}
				value={value.rating === 'any' ? undefined : rating?.label}
			/>
			<FilterChip
				label="Dietary"
				onRemove={() =>
					onChange({
						...value,
						dietary: [],
					})
				}
				value={
					value.dietary.length > 0
						? DIETARY.filter((option) => value.dietary.includes(option.value))
								.map((option) => option.label)
								.join(', ')
						: undefined
				}
			/>
		</FilterBar>
	)
}

function DishRow({ dish }: { dish: Dish }) {
	return (
		<Flex
			align="center"
			gap="sm"
		>
			<Avatar
				alt={dish.name}
				size="lg"
				variant="square"
			>
				{dish.name.slice(0, 2)}
			</Avatar>
			<Box
				grow
				overflow="hidden"
			>
				<Flex
					align="stretch"
					direction="column"
					gap="none"
				>
					<Flex
						align="center"
						gap="sm"
					>
						<Typography
							component="p"
							size="sm"
							truncate
							weight="semibold"
						>
							{dish.name}
						</Typography>
						{dish.soldOut && (
							<Badge
								dot
								size="sm"
								variant="warning"
							>
								Sold out today
							</Badge>
						)}
					</Flex>
					<Typography
						component="p"
						size="xs"
						tabular
						truncate
						variant="muted"
					>
						{`${dish.store} · ${money(dish.priceCents)}`}
					</Typography>
				</Flex>
			</Box>
			<Button
				ariaLabel={`Add ${dish.name} to the cart`}
				disabledReason={reasonOf(dish.can.add)}
				size="icon-sm"
				variant="outline"
			>
				<PlusIcon size={16} />
			</Button>
		</Flex>
	)
}

/** The results body of the `top-result` page, once the read has landed. */
function TopResultBody({ hits }: { hits: SearchHits }) {
	const top = hits.top

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="xl"
		>
			<Grid
				columns={5}
				gap="lg"
			>
				<Grid.Item span={2}>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<Typography
							component="h2"
							size="xl"
							weight="bold"
						>
							Top result
						</Typography>
						<Card
							ariaLabel={top.name}
							href="#"
						>
							<Card.Content>
								<Flex
									align="stretch"
									direction="column"
									gap="md"
								>
									<Image
										alt={top.name}
										fallback={<top.icon />}
										ratio="16/9"
										rounded="lg"
										src={top.image}
									/>
									<Flex
										align="stretch"
										direction="column"
										gap="xs"
									>
										<Typography
											component="h3"
											size="2xl"
											weight="bold"
										>
											{top.name}
										</Typography>
										<Flex
											align="center"
											gap="sm"
										>
											<Typography
												component="span"
												size="xs"
												variant="muted"
											>
												Store
											</Typography>
											<StoreFacts store={top} />
										</Flex>
									</Flex>
									<Flex>
										<Button href="#">View menu</Button>
									</Flex>
								</Flex>
							</Card.Content>
						</Card>
					</Flex>
				</Grid.Item>
				<Grid.Item span={3}>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<SectionHeading
							action={
								<Button
									href="#"
									size="sm"
									variant="link"
								>
									See all dishes
								</Button>
							}
							title="Dishes"
						/>
						<List
							divided
							gap="sm"
							itemKey="id"
							items={hits.dishes.slice(0, 4)}
							renderItem={(dish) => <DishRow dish={dish} />}
						/>
					</Flex>
				</Grid.Item>
			</Grid>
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
							See all stores
						</Button>
					}
					title="Stores"
				/>
				<Grid
					columns={SHELF_PER_VIEW}
					gap="md"
				>
					{hits.stores.map((store) => (
						<StoreCard
							key={store.id}
							store={store}
						/>
					))}
				</Grid>
			</Flex>
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<SectionHeading title="Offers" />
				<Grid
					columns={2}
					gap="md"
				>
					{hits.stores
						.filter((store) => store.promo)
						.map((store) => (
							<StoreRow
								key={store.id}
								store={store}
							/>
						))}
				</Grid>
			</Flex>
		</Flex>
	)
}

/** The results area before the read lands: the top result, the dishes, the stores. */
function ResultsSkeleton() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="xl"
		>
			<Grid
				columns={5}
				gap="lg"
			>
				<Grid.Item span={2}>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<Skeleton
							height="sm"
							width="md"
						/>
						<Skeleton height="xl" />
						<Skeleton
							height="md"
							width="lg"
						/>
					</Flex>
				</Grid.Item>
				<Grid.Item span={3}>
					<Flex
						align="stretch"
						direction="column"
						gap="md"
					>
						<Skeleton
							height="sm"
							width="md"
						/>
						<Skeleton height="md" />
						<Skeleton height="md" />
						<Skeleton height="md" />
						<Skeleton height="md" />
					</Flex>
				</Grid.Item>
			</Grid>
			<StoreGridSkeleton
				columns={SHELF_PER_VIEW}
				slots={4}
			/>
		</Flex>
	)
}

/** Each results variant's query and the state its read is in. */
const RESULTS_READ: Partial<
	Record<
		SearchResultsVariant,
		{
			query: string
			status: MockStatus
		}
	>
> = {
	error: {
		query: QUERY,
		status: 'error',
	},
	loading: {
		query: QUERY,
		status: 'pending',
	},
	'no-results': {
		query: NO_MATCH_QUERY,
		status: 'empty',
	},
	'top-result': {
		query: QUERY,
		status: 'success',
	},
}

/**
 * The results page: the query and the scopes are the frame and stay in every
 * state of the read; only the body below them changes.
 */
function TopResult({ query, status }: { query: string; status: MockStatus }) {
	const read = useMockOutcome(PIZZA_HITS, status)
	const facets = read.status === 'success' ? read.data.facets : undefined

	return (
		<Page width="full">
			<ResultsHeader
				facets={facets}
				query={query}
			/>
			<Page.Toolbar>
				<ScopeChips facets={facets} />
			</Page.Toolbar>
			<Page.Content>
				<Loaded
					emptySection={
						<EmptyState
							action={
								<Button
									href="#categories"
									size="sm"
									variant="outline"
								>
									Browse categories
								</Button>
							}
							description="Check the spelling, or search for a dish, a store or a kind of food."
							headingLevel={2}
							icon={<SearchIcon size={24} />}
							title={`Nothing matches “${query}” near you`}
						/>
					}
					loadingSection={<ResultsSkeleton />}
					outcome={read}
				>
					{(hits) => <TopResultBody hits={hits} />}
				</Loaded>
			</Page.Content>
		</Page>
	)
}

const RECENT_SEARCHES = [
	'pizza margherita',
	'açaí',
	'Padaria Aurora',
	'sushi combo',
	'pharmacy',
]

function Categories() {
	// Each recent search is a Tag: its × is a real button that takes the term
	// off the list, and Clear empties it.
	const [recent, setRecent] = useState(RECENT_SEARCHES)

	return (
		<Page width="full">
			<Page.Header
				description={`Stores, dishes and groceries that deliver to ${CUSTOMER.street}`}
				title="Search"
			/>
			<Page.Content>
				{recent.length > 0 && (
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<SectionHeading
							action={
								<Button
									onClick={() => setRecent([])}
									size="sm"
									variant="link"
								>
									Clear
								</Button>
							}
							title="Recent searches"
						/>
						<Flex
							gap="sm"
							wrap="wrap"
						>
							{recent.map((term) => (
								<Tag
									icon={<HistoryIcon size={14} />}
									key={term}
									onRemove={() =>
										setRecent((terms) => terms.filter((item) => item !== term))
									}
								>
									{term}
								</Tag>
							))}
						</Flex>
					</Flex>
				)}
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<SectionHeading title="Browse all" />
					<Grid
						columns={4}
						gap="md"
					>
						{CATEGORIES.map((category) => (
							<Card
								ariaLabel={category.label}
								href={`#category-${category.id}`}
								key={category.id}
							>
								<Card.Content>
									<Flex
										align="center"
										gap="md"
										justify="between"
									>
										<Typography
											component="h3"
											size="lg"
											weight="bold"
										>
											{category.label}
										</Typography>
										<category.icon size={40} />
									</Flex>
								</Card.Content>
							</Card>
						))}
					</Grid>
				</Flex>
			</Page.Content>
		</Page>
	)
}

/** The store hits as rows, with the cursor read's "Load more" at the foot. */
function ResultList({ stores }: { stores: Store[] }) {
	const [loadingMore, setLoadingMore] = useState(false)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<SectionHeading title="Stores" />
			<List
				gap="sm"
				itemKey="id"
				items={stores}
				renderItem={(store) => <StoreRow store={store} />}
			/>
			<Pagination
				hasMore
				loading={loadingMore}
				mode="load-more"
				onLoadMore={() => {
					setLoadingMore(true)
					setTimeout(() => setLoadingMore(false), 900)
				}}
			/>
		</Flex>
	)
}

function SidebarFilters() {
	const [filters, setFilters] = useState(START_FILTERS)

	// The page's h1 comes first in the source and spans both columns, so the
	// filters' own heading reads as a section of the results page.
	return (
		<Page width="full">
			<ResultsHeader
				facets={PIZZA_SEARCH_FACETS}
				query={QUERY}
			/>
			<Page.Content>
				<Grid
					align="start"
					columns={4}
					gap="lg"
				>
					<Card size="sm">
						<Card.Content>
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
										Filters
									</Typography>
									<Button
										disabledReason={
											appliedCount(filters) === 0
												? 'No filters are applied'
												: undefined
										}
										onClick={() => setFilters(NO_FILTERS)}
										size="sm"
										variant="link"
									>
										Clear all
									</Button>
								</Flex>
								<Filters
									onChange={setFilters}
									value={filters}
								/>
							</Flex>
						</Card.Content>
					</Card>
					<Grid.Item span={3}>
						<Flex
							align="stretch"
							direction="column"
							gap="lg"
						>
							<ScopeChips facets={PIZZA_SEARCH_FACETS} />
							<AppliedFilters
								onChange={setFilters}
								value={filters}
							/>
							<ResultList stores={PIZZA_STORES} />
						</Flex>
					</Grid.Item>
				</Grid>
			</Page.Content>
		</Page>
	)
}

function SheetFilters() {
	const [open, setOpen] = useState(true)
	const [filters, setFilters] = useState(START_FILTERS)
	const applied = appliedCount(filters)
	const matching = PIZZA_SEARCH_FACETS.by.stores

	return (
		<Page width="full">
			<ResultsHeader
				facets={PIZZA_SEARCH_FACETS}
				query={QUERY}
			/>
			<Page.Toolbar>
				<Flex
					align="center"
					gap="sm"
					wrap="wrap"
				>
					<Button
						leftSection={<SlidersHorizontalIcon size={16} />}
						onClick={() => setOpen(true)}
						size="sm"
						variant="outline"
					>
						{applied === 0 ? 'Filters' : `Filters · ${count(applied)}`}
					</Button>
					<ScopeChips facets={PIZZA_SEARCH_FACETS} />
				</Flex>
			</Page.Toolbar>
			<Page.Content>
				<AppliedFilters
					onChange={setFilters}
					value={filters}
				/>
				<SectionHeading title="Stores" />
				<Grid
					columns={SHELF_PER_VIEW}
					gap="md"
				>
					{PIZZA_STORES.map((store) => (
						<StoreCard
							key={store.id}
							store={store}
						/>
					))}
				</Grid>
			</Page.Content>
			<Sheet
				onChange={setOpen}
				open={open}
				side="right"
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>Filters</Sheet.Header.Title>
					<Sheet.Header.Description>
						{plural(matching, {
							one: '# store matches right now',
							other: '# stores match right now',
						})}
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<Filters
						onChange={setFilters}
						value={filters}
					/>
				</Sheet.Body>
				<Sheet.Footer bordered>
					<Flex
						block
						gap="sm"
						justify="between"
					>
						<Button
							disabledReason={
								applied === 0 ? 'No filters are applied' : undefined
							}
							onClick={() => setFilters(NO_FILTERS)}
							variant="ghost"
						>
							Clear filters
						</Button>
						<Button onClick={() => setOpen(false)}>
							{plural(matching, {
								one: 'Show # store',
								other: 'Show # stores',
							})}
						</Button>
					</Flex>
				</Sheet.Footer>
			</Sheet>
		</Page>
	)
}

export function SearchResults({ variant }: { variant: SearchResultsVariant }) {
	const results = RESULTS_READ[variant]

	return (
		<ConsumerShell
			active="search"
			query={
				variant === 'categories'
					? undefined
					: variant === 'no-results'
						? NO_MATCH_QUERY
						: QUERY
			}
		>
			<Layout.Content maxWidth="lg">
				{variant === 'categories' && <Categories />}
				{variant === 'sidebar-filters' && <SidebarFilters />}
				{variant === 'sheet-filters' && <SheetFilters />}
				{results && (
					<TopResult
						query={results.query}
						status={results.status}
					/>
				)}
			</Layout.Content>
		</ConsumerShell>
	)
}
