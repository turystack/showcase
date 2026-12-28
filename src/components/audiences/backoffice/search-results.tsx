import {
	ArrowLeftRightIcon,
	BanknoteIcon,
	Code2Icon,
	FileTextIcon,
	KeyRoundIcon,
	PlusIcon,
	RotateCcwIcon,
	SearchIcon,
	ShieldAlertIcon,
	UserRoundIcon,
	UsersIcon,
} from '@turystack/react-icons'
import {
	Badge,
	Button,
	Card,
	DateText,
	EmptyState,
	Flex,
	Input,
	Layout,
	List,
	Loaded,
	MoneyText,
	Page,
	SegmentedControl,
	SpotlightSearch,
	type SpotlightSearchGroup,
	Typography,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import { plural } from './copy'
import {
	CUSTOMERS,
	type Customer,
	PAYMENT_STATUS_COUNTS,
	PAYMENTS,
	type Payment,
} from './data'
import { type MockStatus, useMockOutcome } from './outcome'
import { PaymentsTable } from './payments-table'
import { BackofficeShell } from './shell'

/**
 * - `instant` — top hits hanging under the header field while typing
 * - `grouped` — the full results page Enter opens, one section per kind
 * - `command` — the palette: actions and navigation, not records
 * - `loading`, `no-results`, `error` — the results page while its read is
 *   pending, came back empty, or failed with a retry
 */
export type SearchResultsVariant =
	| 'instant'
	| 'grouped'
	| 'command'
	| 'loading'
	| 'no-results'
	| 'error'

const QUERY = 'ferreira'

const SCOPES = [
	{
		label: 'All',
		value: 'all',
	},
	{
		label: 'Payments',
		value: 'payments',
	},
	{
		label: 'Customers',
		value: 'customers',
	},
	{
		label: 'Invoices',
		value: 'invoices',
	},
]

/** The operators the query understands, shown where the query is typed. */
const OPERATORS = [
	'email:',
	'amount:>100',
	'is:refunded',
	'-status:failed',
]

const COMMANDS: SpotlightSearchGroup[] = [
	{
		heading: 'Actions',
		items: [
			{
				description: 'Charge a card, Pix or boleto',
				icon: <PlusIcon size={16} />,
				id: 'create-payment',
				keywords: [
					'new',
					'charge',
				],
				label: 'Create payment',
				shortcut: [
					'N',
					'P',
				],
			},
			{
				icon: <UserRoundIcon size={16} />,
				id: 'create-customer',
				keywords: [
					'new',
				],
				label: 'Create customer',
				shortcut: [
					'N',
					'C',
				],
			},
			{
				description: 'Find a payment, then refund all or part of it',
				icon: <RotateCcwIcon size={16} />,
				id: 'refund',
				label: 'Refund a payment',
			},
		],
	},
	{
		heading: 'Navigate',
		items: [
			{
				icon: <ArrowLeftRightIcon size={16} />,
				id: 'go-payments',
				label: 'Payments',
				shortcut: [
					'G',
					'P',
				],
			},
			{
				icon: <ShieldAlertIcon size={16} />,
				id: 'go-disputes',
				label: 'Disputes',
				shortcut: [
					'G',
					'D',
				],
			},
			{
				icon: <BanknoteIcon size={16} />,
				id: 'go-payouts',
				label: 'Payouts',
				shortcut: [
					'G',
					'O',
				],
			},
		],
	},
	{
		heading: 'Developers',
		items: [
			{
				icon: <KeyRoundIcon size={16} />,
				id: 'api-keys',
				keywords: [
					'secret',
					'token',
				],
				label: 'API keys',
			},
			{
				icon: <Code2Icon size={16} />,
				id: 'logs',
				keywords: [
					'requests',
				],
				label: 'Request logs',
			},
		],
	},
]

/**
 * One kind of record in the results. The count is the search read's own total
 * for that kind (the index's facet, SRC-5), never the rows drawn here.
 */
function ResultSection({
	children,
	count,
	title,
}: {
	children: ReactNode
	count: number
	title: string
}) {
	return (
		<Card size="sm">
			<Card.Header bordered>
				<Flex
					align="center"
					justify="between"
				>
					<Flex
						align="baseline"
						gap="sm"
					>
						<Card.Title headingLevel={2}>{title}</Card.Title>
						<Typography
							size="sm"
							variant="muted"
						>
							{plural(count, {
								one: '# result',
								other: '# results',
								zero: 'No results',
							})}
						</Typography>
					</Flex>
					<Button
						disabledReason={
							count === 0
								? `No ${title.toLowerCase()} match this search.`
								: undefined
						}
						href="#search"
						size="sm"
						variant="link-muted"
					>
						{`View all ${title.toLowerCase()}`}
					</Button>
				</Flex>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

/** What the search read answers: the hits per kind and each kind's total. */
type SearchHits = {
	customers: Customer[]
	payments: Payment[]
	totals: {
		customers: number
		invoices: number
		payments: number
	}
}

function hitsFor(query: string): SearchHits {
	const needle = query.toLowerCase()
	const payments = PAYMENTS.filter((payment) =>
		payment.customer.toLowerCase().includes(needle),
	)
	const customers = CUSTOMERS.filter((customer) =>
		customer.name.toLowerCase().includes(needle),
	)

	return {
		customers,
		payments,
		totals: {
			customers: customers.length,
			invoices: 0,
			payments: payments.length,
		},
	}
}

/** The query field, its scope and the operators it understands. */
function SearchToolbar({ query }: { query: string }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<Flex
				align="center"
				gap="sm"
			>
				<Input
					ariaLabel="Search payments, customers and invoices"
					defaultValue={query}
					leftSection={<SearchIcon size={16} />}
					placeholder="Search by name, email or ID"
					size="sm"
				/>
				<SegmentedControl
					ariaLabel="Search scope"
					defaultValue="all"
					optionLabel="label"
					options={SCOPES}
					optionValue="value"
					size="sm"
				/>
			</Flex>
			<Flex
				align="center"
				gap="xs"
				wrap="wrap"
			>
				<Typography
					size="xs"
					variant="muted"
				>
					Narrow it down with
				</Typography>
				{OPERATORS.map((operator) => (
					<Badge
						key={operator}
						size="sm"
						variant="outline"
					>
						{operator}
					</Badge>
				))}
			</Flex>
		</Flex>
	)
}

/** The sections, once the read landed with something in it. */
function ResultSections({ hits, query }: { hits: SearchHits; query: string }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<ResultSection
				count={hits.totals.payments}
				title="Payments"
			>
				<PaymentsTable
					columns={[
						'payment',
						'amount',
						'status',
						'date',
						'actions',
					]}
					items={hits.payments}
				/>
			</ResultSection>
			<ResultSection
				count={hits.totals.customers}
				title="Customers"
			>
				<List
					divided
					gap="none"
					itemKey="id"
					items={hits.customers}
					renderItem={(customer) => (
						<Flex
							align="center"
							gap="md"
							justify="between"
						>
							<Flex
								align="center"
								gap="sm"
							>
								<UsersIcon size={16} />
								<Flex
									align="stretch"
									direction="column"
									gap="none"
								>
									<Typography
										size="sm"
										weight="medium"
									>
										{customer.name}
									</Typography>
									<Typography
										size="xs"
										variant="muted"
									>
										{customer.email}
									</Typography>
								</Flex>
							</Flex>
							<Flex
								align="center"
								gap="md"
							>
								<MoneyText
									muted
									size="sm"
									value={customer.spent}
								/>
								<DateText
									format="d MMM yyyy"
									muted
									size="sm"
									value={customer.createdAt}
								/>
							</Flex>
						</Flex>
					)}
				/>
			</ResultSection>
			<ResultSection
				count={hits.totals.invoices}
				title="Invoices"
			>
				<EmptyState
					description="Invoices match by number, customer or email."
					icon={<FileTextIcon size={20} />}
					size="sm"
					title={`No invoices match “${query}”`}
				/>
			</ResultSection>
		</Flex>
	)
}

/** The query each variant searched for. */
const QUERIES: Record<SearchResultsVariant, string> = {
	command: '',
	error: QUERY,
	grouped: QUERY,
	instant: 'north',
	loading: QUERY,
	'no-results': 'py_3QxZ0000',
}

const READ_STATUS: Record<SearchResultsVariant, MockStatus> = {
	command: 'success',
	error: 'error',
	grouped: 'success',
	instant: 'success',
	loading: 'pending',
	'no-results': 'empty',
}

/**
 * The page Enter opens: the query, its scope, and one section per kind. The
 * frame — title, field, scope — stays in every state of the read; only the
 * body below it changes.
 */
function GroupedResults({ variant }: { variant: SearchResultsVariant }) {
	const query = QUERIES[variant]
	const hits = hitsFor(query)
	const read = useMockOutcome(hits, READ_STATUS[variant])

	return (
		<Layout.Content maxWidth="lg">
			<Page width="wide">
				<Page.Header
					description="Payments, customers and invoices. Paste an ID to open it directly."
					title={`Results for “${query}”`}
				/>
				<Page.Toolbar>
					<SearchToolbar query={query} />
				</Page.Toolbar>
				<Page.Content>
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
								description="Check the spelling, or search by email, amount or a full ID."
								headingLevel={2}
								icon={<SearchIcon size={24} />}
								title={`Nothing matches “${query}”`}
							/>
						}
						loadingRows={6}
						outcome={read}
					>
						{(landed) => (
							<ResultSections
								hits={landed}
								query={query}
							/>
						)}
					</Loaded>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** What sits behind the instant dropdown and the palette: the list itself. */
function PaymentsBehind() {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<Page.Header
					description="Every charge on this account, newest first."
					title="Payments"
				/>
				<Page.Content>
					<PaymentsTable
						items={PAYMENTS}
						total={PAYMENT_STATUS_COUNTS.total}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * Search in a payments dashboard is three surfaces for one query language.
 *
 * `instant` answers under the header field as the operator types — top hits
 * by kind, and before anything is typed the recent records and "jump to".
 * Enter opens `grouped`: the query, a scope, the operators it understands and
 * one section per kind, each with its own "View all". `command` is the other
 * palette, Cmd+K over the page, and it holds actions and places rather than
 * records.
 */
export function SearchResults({ variant }: { variant: SearchResultsVariant }) {
	if (variant !== 'instant' && variant !== 'command') {
		return (
			<BackofficeShell
				active="payments"
				searchQuery={QUERIES[variant]}
			>
				<GroupedResults variant={variant} />
			</BackofficeShell>
		)
	}

	if (variant === 'command') {
		return (
			<BackofficeShell
				active="payments"
				searchShortcut={false}
			>
				<PaymentsBehind />
				<SpotlightSearch
					ariaLabel="Command palette"
					defaultOpen
					footer={
						<Flex
							align="center"
							gap="md"
						>
							<Typography
								size="xs"
								variant="muted"
							>
								↑↓ to move&nbsp;· Enter to run&nbsp;· Esc to close
							</Typography>
						</Flex>
					}
					groups={COMMANDS}
					placeholder="Type a command or search…"
					shortcut
				/>
			</BackofficeShell>
		)
	}

	return (
		<BackofficeShell
			active="payments"
			searchOpen
			searchQuery="north"
		>
			<PaymentsBehind />
		</BackofficeShell>
	)
}
