import {
	Grid2x2Icon,
	ListIcon,
	SearchIcon,
	StoreIcon,
} from '@turystack/react-icons'
import {
	Button,
	Checkbox,
	EmptyState,
	FilterBar,
	FilterChip,
	Flex,
	Grid,
	Layout,
	List,
	Loaded,
	Page,
	Pagination,
	Radio,
	Toggle,
} from '@turystack/react-ui'
import { useState } from 'react'

import { ConsumerShell } from '@/components/audiences/customer/app-shell'
import { plural } from '@/components/audiences/customer/copy'
import {
	CUSTOMER,
	OPEN_STORE_TOTAL,
	STORE_FLAG_COUNTS,
	STORES,
	type Store,
} from '@/components/audiences/customer/data'
import {
	type MockStatus,
	useMockOutcome,
} from '@/components/audiences/customer/outcome'
import {
	SHELF_PER_VIEW,
	StoreCard,
	StoreGridSkeleton,
	StoreRow,
	StoreRowSkeleton,
} from '@/components/audiences/customer/parts'

/**
 * The page a section opens on: one collection of stores, never a table.
 *
 * - `grid` — image-first cards: name, rating, time, fee and a favourite
 * - `list` — the same stores as rows, logo and facts side by side, for
 *   scanning more of them at once
 * - `loading` — the first read pending: the header and the filters stay, the
 *   cards are skeletons in the grid's own columns
 * - `no-results` — three filters narrowed the stores to none: the chips stay
 *   visible, the empty state says so and offers Clear filters
 * - `error` — the read failed: the frame stays, the collection shows the
 *   error with a retry, which lands the stores
 *
 * The page carries the grid/list toggle — a shopper switches, so the product
 * must let them; the variant only decides which view it opens on.
 *
 * Every filter applied is a chip with ×, and Clear filters is the bar's own.
 * Only the yes/no filters show a count, and it comes from the collection's
 * counts read (CTL-13) — never from the cards on screen. The list is a cursor
 * read, so its foot is "Load more" with no total; the header's number is the
 * counts read's `total`.
 */
export type MainPageVariant =
	| 'grid'
	| 'list'
	| 'loading'
	| 'no-results'
	| 'error'

type View = 'grid' | 'list'

type FlagFilter = keyof typeof STORE_FLAG_COUNTS

type Filters = {
	flags: FlagFilter[]
	rating?: '4.0' | '4.5' | '4.8'
}

const FLAG_LABELS: Record<FlagFilter, string> = {
	free_delivery: 'Free delivery',
	has_offer: 'Offers',
	under_30_min: 'Under 30 min',
}

const FLAG_ORDER: FlagFilter[] = [
	'free_delivery',
	'under_30_min',
	'has_offer',
]

const RATING_LABELS = {
	'4.0': '4.0+',
	'4.5': '4.5+',
	'4.8': '4.8+',
} as const

/** Where each variant starts: the view, the read's state and the filters applied. */
const START: Record<
	MainPageVariant,
	{
		filters: Filters
		status: MockStatus
		view: View
	}
> = {
	error: {
		filters: {
			flags: [],
		},
		status: 'error',
		view: 'grid',
	},
	grid: {
		filters: {
			flags: [],
			rating: '4.5',
		},
		status: 'success',
		view: 'grid',
	},
	list: {
		filters: {
			flags: [],
			rating: '4.5',
		},
		status: 'success',
		view: 'list',
	},
	loading: {
		filters: {
			flags: [],
		},
		status: 'pending',
		view: 'grid',
	},
	'no-results': {
		filters: {
			flags: [
				'free_delivery',
				'under_30_min',
			],
			rating: '4.8',
		},
		status: 'empty',
		view: 'grid',
	},
}

function SortPicker() {
	return (
		<Radio.Group
			ariaLabel="Sort by"
			defaultValue="recommended"
			items={[
				{
					label: 'Recommended',
					value: 'recommended',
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
					label: 'Lowest fee',
					value: 'fee',
				},
			]}
		/>
	)
}

/** The stores themselves, in the read's state — the frame around them stays. */
function Stores({
	filtered,
	onClear,
	status,
	view,
}: {
	filtered: boolean
	onClear: () => void
	status: MockStatus
	view: View
}) {
	const read = useMockOutcome<Store[]>(STORES, status)
	const [loadingMore, setLoadingMore] = useState(false)

	return (
		<Loaded
			emptySection={
				filtered ? (
					<EmptyState
						action={
							<Button
								onClick={onClear}
								size="sm"
								variant="outline"
							>
								Clear filters
							</Button>
						}
						description="No store near you matches every filter. Loosen one or clear them to see all."
						headingLevel={2}
						icon={<SearchIcon size={24} />}
						title="No stores match these filters"
					/>
				) : (
					<EmptyState
						description="When a store starts delivering here, it shows up on this page."
						headingLevel={2}
						icon={<StoreIcon size={24} />}
						title={`No stores deliver to ${CUSTOMER.street} yet`}
					/>
				)
			}
			loadingSection={
				view === 'grid' ? (
					<StoreGridSkeleton columns={SHELF_PER_VIEW} />
				) : (
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<StoreRowSkeleton />
						<StoreRowSkeleton />
						<StoreRowSkeleton />
						<StoreRowSkeleton />
					</Flex>
				)
			}
			outcome={read}
		>
			{(stores) => (
				<Flex
					align="stretch"
					direction="column"
					gap="lg"
				>
					{view === 'grid' ? (
						<Grid
							columns={SHELF_PER_VIEW}
							gap="md"
						>
							{stores.map((store) => (
								<StoreCard
									headingLevel="h2"
									key={store.id}
									store={store}
								/>
							))}
						</Grid>
					) : (
						<List
							gap="sm"
							itemKey="id"
							items={stores}
							renderItem={(store) => (
								<StoreRow
									headingLevel="h2"
									store={store}
								/>
							)}
						/>
					)}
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
			)}
		</Loaded>
	)
}

function Collection({ variant }: { variant: MainPageVariant }) {
	const start = START[variant]
	const [view, setView] = useState<View>(start.view)
	const [filters, setFilters] = useState<Filters>(start.filters)
	const filtered = filters.flags.length > 0 || filters.rating !== undefined
	// A no-results read lands on success once its filters are cleared.
	const status: MockStatus =
		start.status === 'empty' && !filtered ? 'success' : start.status

	const toggleFlag = (flag: FlagFilter, on: boolean) =>
		setFilters((current) => ({
			...current,
			flags: on
				? [
						...current.flags,
						flag,
					]
				: current.flags.filter((item) => item !== flag),
		}))
	const clear = () =>
		setFilters({
			flags: [],
		})

	return (
		<Page width={view === 'list' ? 'collection' : 'full'}>
			<Page.Header
				action={
					<Toggle.Group
						ariaLabel="View"
						mode="single"
						onChange={(value) => {
							const next = value[0]
							if (next === 'grid' || next === 'list') {
								setView(next)
							}
						}}
						value={[
							view,
						]}
						variant="outline"
					>
						<Toggle
							ariaLabel="Grid"
							value="grid"
						>
							<Grid2x2Icon size={16} />
						</Toggle>
						<Toggle
							ariaLabel="List"
							value="list"
						>
							<ListIcon size={16} />
						</Toggle>
					</Toggle.Group>
				}
				back={{
					href: '#',
					label: 'Home',
				}}
				description={plural(OPEN_STORE_TOTAL, {
					one: `# store open now, delivering to ${CUSTOMER.street}`,
					other: `# stores open now, delivering to ${CUSTOMER.street}`,
				})}
				icon={<StoreIcon size={18} />}
				title="Restaurants"
			/>
			<Page.Toolbar>
				{/*
				 * Sort is not a filter: it sits outside the bar, so Clear filters
				 * only shows while a filter is applied, and never resets the order.
				 */}
				<Flex
					align="center"
					gap="sm"
					justify="between"
				>
					<FilterBar onClear={clear}>
						<FilterChip
							label="Rating"
							onRemove={() =>
								setFilters((current) => ({
									...current,
									rating: undefined,
								}))
							}
							value={filters.rating ? RATING_LABELS[filters.rating] : undefined}
						>
							<Radio.Group
								ariaLabel="Minimum rating"
								items={[
									{
										label: '4.0 and up',
										value: '4.0',
									},
									{
										label: '4.5 and up',
										value: '4.5',
									},
									{
										label: '4.8 and up',
										value: '4.8',
									},
								]}
								onChange={(value) => {
									if (value === '4.0' || value === '4.5' || value === '4.8') {
										setFilters((current) => ({
											...current,
											rating: value,
										}))
									}
								}}
								value={filters.rating}
							/>
						</FilterChip>
						{FLAG_ORDER.map((flag) => {
							const on = filters.flags.includes(flag)

							return (
								<FilterChip
									count={STORE_FLAG_COUNTS[flag].by.true}
									key={flag}
									label={FLAG_LABELS[flag]}
									onRemove={() => toggleFlag(flag, false)}
									value={on ? 'Yes' : undefined}
								>
									<Checkbox
										checked={on}
										label={`Only ${FLAG_LABELS[flag].toLowerCase()}`}
										onChange={(checked) => toggleFlag(flag, checked)}
									/>
								</FilterChip>
							)
						})}
					</FilterBar>
					<FilterChip
						label="Sort"
						value="Recommended"
					>
						<SortPicker />
					</FilterChip>
				</Flex>
			</Page.Toolbar>
			<Page.Content>
				<Stores
					filtered={filtered}
					key={status}
					onClear={clear}
					status={status}
					view={view}
				/>
			</Page.Content>
		</Page>
	)
}

export function MainPage({ variant }: { variant: MainPageVariant }) {
	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				{/* Keyed by the variant, so picking one re-opens the page on it. */}
				<Collection
					key={variant}
					variant={variant}
				/>
			</Layout.Content>
		</ConsumerShell>
	)
}
