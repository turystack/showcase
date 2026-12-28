import {
	BriefcaseIcon,
	Building2Icon,
	CalendarPlusIcon,
	ContactIcon,
	FileUpIcon,
	HomeIcon,
	ListTodoIcon,
	PhoneIcon,
	PlusIcon,
	SearchIcon,
	SettingsIcon,
} from '@turystack/react-icons'
import {
	Box,
	Button,
	Card,
	DateText,
	EmptyState,
	Flex,
	Grid,
	Identity,
	Layout,
	List,
	Loaded,
	Page,
	SpotlightSearch,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { HomeOverview } from './app-shell'
import { count, plural } from './copy'
import { ACTIVITIES, type Activity, DEALS, type Deal } from './crm-data'
import { CrmShell, GlobalSearch } from './crm-shell'
import { DealsTable, KIND_ICON } from './deals'
import { type MockStatus, useMockOutcome } from './outcome'

/**
 * Finding a record, from the least to the most committed.
 *
 * - `instant`     — the dropdown under the header search that answers as you
 *   type, grouped by object, each group with a way to its full list
 * - `top-results` — Enter there opens the query as a page: the object scopes
 *   down the left, the best few of each on the right, each with "View all"
 * - `command`     — the keyboard palette, which mixes records with actions:
 *   "New deal" and "Log a call" are found the same way "Northwind" is
 * - `loading`, `no-results`, `error` — the results page while its read is
 *   pending, came back empty, or failed with a retry
 */
export type SearchResultsVariant =
	| 'instant'
	| 'top-results'
	| 'command'
	| 'loading'
	| 'no-results'
	| 'error'

const QUERY = 'north'

/** What the search read answers for one query: hits per object and totals. */
type SearchHits = {
	activities: Activity[]
	companies: {
		description: string
		name: string
	}[]
	contacts: {
		description: string
		name: string
	}[]
	deals: Deal[]
	/**
	 * The totals per object come from the search read's facets (SRC-5): a
	 * free-text match is the index's to count, never the hits on screen.
	 */
	totals: {
		activities: number
		companies: number
		contacts: number
		deals: number
	}
}

function hitsFor(query: string): SearchHits {
	const deals = DEALS.filter((deal) =>
		`${deal.name} ${deal.account} ${deal.contact}`
			.toLowerCase()
			.includes(query),
	)

	return {
		activities: ACTIVITIES.filter((item) =>
			item.record.toLowerCase().includes(query),
		),
		companies: [
			{
				description: 'Logistics · São Paulo, SP',
				name: 'Northwind Logistics',
			},
		],
		contacts: [
			{
				description: 'Head of operations · Northwind Logistics',
				name: 'Rafael Menezes',
			},
		],
		deals,
		totals: {
			activities: 3,
			companies: 1,
			contacts: 1,
			deals: deals.length,
		},
	}
}

const SCOPES: {
	id: 'top' | keyof SearchHits['totals']
	label: string
}[] = [
	{
		id: 'top',
		label: 'Top results',
	},
	{
		id: 'deals',
		label: 'Deals',
	},
	{
		id: 'companies',
		label: 'Companies',
	},
	{
		id: 'contacts',
		label: 'Contacts',
	},
	{
		id: 'activities',
		label: 'Activities',
	},
]

/** One object's hits: its name, a plain count, the way to all of them. */
function ResultGroup({
	children,
	total,
	title,
}: {
	children: ReactNode
	total: number
	title: string
}) {
	return (
		<Card>
			<Card.Header bordered>
				<Flex
					align="center"
					justify="between"
				>
					<Flex
						align="center"
						gap="sm"
					>
						<Card.Title headingLevel={2}>{title}</Card.Title>
						<Typography
							size="sm"
							tabular
							variant="muted"
						>
							{count(total)}
						</Typography>
					</Flex>
					<Button
						size="sm"
						variant="link"
					>
						View all
					</Button>
				</Flex>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

function ResultSections({ hits }: { hits: SearchHits }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<ResultGroup
				title="Deals"
				total={hits.totals.deals}
			>
				<DealsTable
					columns={[
						'deal',
						'amount',
						'stage',
						'actions',
					]}
					outcome={{
						data: hits.deals,
						refreshing: false,
						retry: () => undefined,
						status: 'success',
					}}
				/>
			</ResultGroup>
			<Grid
				columns={2}
				gap="md"
			>
				<ResultGroup
					title="Companies"
					total={hits.totals.companies}
				>
					<List
						divided
						itemKey="name"
						items={hits.companies}
						renderItem={(company) => (
							<Identity
								description={company.description}
								media={<Building2Icon size={16} />}
								size="sm"
								title={company.name}
								variant="compact"
							/>
						)}
					/>
				</ResultGroup>
				<ResultGroup
					title="Contacts"
					total={hits.totals.contacts}
				>
					<List
						divided
						itemKey="name"
						items={hits.contacts}
						renderItem={(contact) => (
							<Identity
								description={contact.description}
								media={<ContactIcon size={16} />}
								size="sm"
								title={contact.name}
								variant="compact"
							/>
						)}
					/>
				</ResultGroup>
			</Grid>
			<ResultGroup
				title="Activities"
				total={hits.totals.activities}
			>
				<List
					divided
					itemKey="id"
					items={hits.activities}
					renderItem={(item) => (
						<Flex
							align="center"
							gap="md"
							justify="between"
						>
							<Flex
								align="center"
								gap="sm"
							>
								{KIND_ICON[item.kind]}
								<Flex
									align="stretch"
									direction="column"
									gap="none"
								>
									<Typography
										size="sm"
										weight="medium"
									>
										{item.title}
									</Typography>
									<Typography
										size="xs"
										variant="muted"
									>
										{item.record}
									</Typography>
								</Flex>
							</Flex>
							<DateText
								format="d MMM yyyy"
								muted
								size="xs"
								value={item.at}
							/>
						</Flex>
					)}
				/>
			</ResultGroup>
		</Flex>
	)
}

/** The query each variant searched for. */
const QUERIES: Record<SearchResultsVariant, string> = {
	command: '',
	error: QUERY,
	instant: QUERY,
	loading: QUERY,
	'no-results': 'zephyr',
	'top-results': QUERY,
}

const READ_STATUS: Record<SearchResultsVariant, MockStatus> = {
	command: 'success',
	error: 'error',
	instant: 'success',
	loading: 'pending',
	'no-results': 'empty',
	'top-results': 'success',
}

/**
 * The page Enter opens: the query, the scopes down the left with the
 * totals the search read's facets give, and one group per object. The frame
 * — title and scopes — stays in every state of the read; only the body
 * changes, and the scopes show no number until the read lands.
 */
function TopResults({ variant }: { variant: SearchResultsVariant }) {
	const query = QUERIES[variant]
	const hits = hitsFor(query)
	const read = useMockOutcome(hits, READ_STATUS[variant])
	const [scope, setScope] = useState<(typeof SCOPES)[number]['id']>('top')
	const landed = read.status === 'success'
	const totalHits = Object.values(hits.totals).reduce((sum, n) => sum + n, 0)

	return (
		<Layout.Content maxWidth="lg">
			<Page width="wide">
				<Page.Header
					description={
						landed
							? `${plural(totalHits, {
									one: '# result',
									other: '# results',
								})} across every record you can see.`
							: 'Deals, companies, contacts and activities you can see.'
					}
					title={`Results for “${query}”`}
				/>
				<Page.Content>
					<Grid
						columns={4}
						gap="md"
					>
						<Card size="sm">
							<Card.Content>
								<List
									activeKey={scope}
									gap="xs"
									itemKey="id"
									items={SCOPES}
									onItemClick={(item) => setScope(item.id)}
									renderItem={(item) => (
										<Box
											paddingX="sm"
											paddingY="xs"
										>
											<Flex
												align="center"
												justify="between"
											>
												<Typography
													size="sm"
													weight={item.id === scope ? 'medium' : 'normal'}
												>
													{item.label}
												</Typography>
												{landed && item.id !== 'top' ? (
													<Typography
														size="xs"
														tabular
														variant="muted"
													>
														{count(hits.totals[item.id])}
													</Typography>
												) : null}
											</Flex>
										</Box>
									)}
								/>
							</Card.Content>
						</Card>
						<Grid.Item span={3}>
							<Loaded
								emptySection={
									<EmptyState
										action={
											<Button
												size="sm"
												variant="outline"
											>
												Clear search
											</Button>
										}
										description="Check the spelling, or search by company, contact or deal ID."
										headingLevel={2}
										icon={<SearchIcon size={24} />}
										title={`Nothing matches “${query}”`}
									/>
								}
								loadingRows={6}
								outcome={read}
							>
								{(result) => <ResultSections hits={result} />}
							</Loaded>
						</Grid.Item>
					</Grid>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** The palette: actions first, then where to go, then records. */
function CommandPalette() {
	const [open, setOpen] = useState(true)

	return (
		<SpotlightSearch
			ariaLabel="Command palette"
			emptyQueryGroups={[
				{
					heading: 'Create',
					items: [
						{
							icon: <PlusIcon size={16} />,
							id: 'new-deal',
							keywords: [
								'create',
								'opportunity',
							],
							label: 'New deal',
							shortcut: [
								'N',
								'D',
							],
						},
						{
							icon: <PhoneIcon size={16} />,
							id: 'log-call',
							label: 'Log a call',
							shortcut: [
								'L',
								'C',
							],
						},
						{
							icon: <ListTodoIcon size={16} />,
							id: 'new-task',
							label: 'Create a task',
							shortcut: [
								'N',
								'T',
							],
						},
						{
							icon: <CalendarPlusIcon size={16} />,
							id: 'meeting',
							label: 'Schedule a meeting',
						},
						{
							icon: <FileUpIcon size={16} />,
							id: 'import',
							label: 'Import contacts',
						},
					],
				},
				{
					heading: 'Go to',
					items: [
						{
							icon: <HomeIcon size={16} />,
							id: 'go-home',
							label: 'Home',
							shortcut: [
								'G',
								'H',
							],
						},
						{
							icon: <BriefcaseIcon size={16} />,
							id: 'go-deals',
							label: 'Deals',
							shortcut: [
								'G',
								'D',
							],
						},
						{
							icon: <SettingsIcon size={16} />,
							id: 'go-setup',
							label: 'Setup',
						},
					],
				},
			]}
			footer={
				<Typography
					size="xs"
					variant="muted"
				>
					↑↓ to move · Enter to run · Esc to close
				</Typography>
			}
			groups={[
				{
					heading: 'Create',
					items: [
						{
							icon: <PlusIcon size={16} />,
							id: 'q-new-deal',
							label: 'New deal',
						},
						{
							icon: <PhoneIcon size={16} />,
							id: 'q-log-call',
							label: 'Log a call',
						},
					],
				},
				{
					heading: 'Deals',
					items: DEALS.map((deal) => ({
						description: `${deal.account} · ${deal.id}`,
						icon: <BriefcaseIcon size={16} />,
						id: `q-${deal.id}`,
						keywords: [
							deal.account,
							deal.contact,
						],
						label: deal.name,
					})),
				},
			]}
			onOpenChange={setOpen}
			open={open}
			placeholder="Type a command or search"
		/>
	)
}

export function SearchResults({ variant }: { variant: SearchResultsVariant }) {
	if (variant === 'instant') {
		return (
			<CrmShell
				active="home"
				search={
					<GlobalSearch
						defaultOpen
						defaultQuery={QUERY}
					/>
				}
			>
				<HomeOverview />
			</CrmShell>
		)
	}

	if (variant === 'command') {
		return (
			<CrmShell active="home">
				<HomeOverview />
				<CommandPalette />
			</CrmShell>
		)
	}

	return (
		<CrmShell
			active="home"
			search={<GlobalSearch defaultQuery={QUERIES[variant]} />}
		>
			<TopResults variant={variant} />
		</CrmShell>
	)
}
