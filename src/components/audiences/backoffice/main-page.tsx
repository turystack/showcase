import {
	Columns2Icon,
	DownloadIcon,
	ExternalLinkIcon,
	PlusIcon,
	RotateCcwIcon,
	SearchIcon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	BulkActions,
	Button,
	Card,
	CopyButton,
	DateText,
	DescriptionList,
	EmptyState,
	FilterBar,
	FilterChip,
	Flex,
	Input,
	Layout,
	MoneyText,
	Page,
	Radio,
	Separator,
	Tabs,
	Timeline,
	Typography,
} from '@turystack/react-ui'
import { useState } from 'react'

import { money, plural } from './copy'
import {
	OPEN_PAYMENT,
	PAYMENT_STATUS,
	PAYMENT_STATUS_COUNTS,
	PAYMENTS,
	type Payment,
	type PaymentStatus,
	reasonOf,
} from './data'
import { type MockStatus, useMockOutcome } from './outcome'
import {
	PaymentStatusLabel,
	PaymentsTable,
	paymentActions,
	RefundConfirm,
} from './payments-table'
import { BackofficeShell } from './shell'

/**
 * - `table`      — the canonical list: status tabs with counts, search, filter
 *   chips, compact rows, bulk actions and the pager with its total
 * - `split`      — the same list beside a preview of the row that is open
 * - `loading`    — the first load: skeleton rows, tabs still without numbers
 * - `no-results` — a search and filters that matched nothing; the way out is
 *   to clear them
 * - `error`      — the read failed: the frame stays, the body offers a retry
 */
export type MainPageVariant =
	| 'table'
	| 'split'
	| 'loading'
	| 'no-results'
	| 'error'

/** The tabs, in the order the operator acts on them; `all` reads the total. */
const TAB_ORDER: (PaymentStatus | 'all')[] = [
	'all',
	'uncaptured',
	'disputed',
	'failed',
	'pending',
	'succeeded',
	'refunded',
]

type StatusCounts = typeof PAYMENT_STATUS_COUNTS

/**
 * The status tabs. Their numbers come from the counts read, under the same
 * search and filters as the list; while it is pending or after it failed
 * (`counts` absent) every tab still works and shows no number — never a 0
 * that would be a claim.
 */
function StatusTabs({ counts }: { counts?: StatusCounts }) {
	const [view, setView] = useState('all')

	return (
		<Tabs
			block
			onChange={setView}
			value={view}
		>
			<Tabs.List ariaLabel="Payment status">
				{TAB_ORDER.map((value) => (
					<Tabs.Trigger
						count={
							counts && (value === 'all' ? counts.total : counts.by[value])
						}
						key={value}
						value={value}
					>
						{value === 'all' ? 'All' : PAYMENT_STATUS[value].label}
					</Tabs.Trigger>
				))}
			</Tabs.List>
		</Tabs>
	)
}

/** The payment methods the picker offers. No count: the counts read slices status only. */
const METHODS = [
	{
		label: 'Card',
		value: 'Card',
	},
	{
		label: 'Pix',
		value: 'Pix',
	},
	{
		label: 'Boleto',
		value: 'Boleto',
	},
	{
		label: 'Wallet',
		value: 'Wallet',
	},
]

/** What one filtered view holds: the query and each chip's value. */
type FilterValues = {
	amount?: string
	date?: string
	method?: string
	query: string
}

const DEFAULT_FILTERS: FilterValues = {
	date: 'Last 7 days',
	query: '',
}

const NO_MATCH_FILTERS: FilterValues = {
	amount: `Over ${money(5_000_000)}`,
	method: 'Pix',
	query: 'ferreira',
}

/**
 * Search, then one chip per filterable column, each applied filter a chip
 * with its ×, and Clear filters from the bar itself. Export and the column
 * editor stay at the end of the row.
 */
function Filters({
	onChange,
	value,
}: {
	onChange: (next: FilterValues) => void
	value: FilterValues
}) {
	const [methodOpen, setMethodOpen] = useState(false)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<Input
				ariaLabel="Search payments"
				leftSection={<SearchIcon size={14} />}
				onChange={(query) =>
					onChange({
						...value,
						query: query ?? '',
					})
				}
				placeholder="Search by description, email or payment ID"
				size="sm"
				value={value.query}
			/>
			<FilterBar
				onClear={() =>
					onChange({
						query: value.query,
					})
				}
				trailing={
					<Flex
						align="center"
						gap="xs"
					>
						<Button
							leftSection={<Columns2Icon size={14} />}
							size="sm"
							variant="outline"
						>
							Edit columns
						</Button>
						<Button
							leftSection={<DownloadIcon size={14} />}
							size="sm"
							variant="outline"
						>
							Export
						</Button>
					</Flex>
				}
			>
				<FilterChip
					label="Date"
					onRemove={() =>
						onChange({
							...value,
							date: undefined,
						})
					}
					value={value.date}
				/>
				<FilterChip
					label="Amount"
					onRemove={() =>
						onChange({
							...value,
							amount: undefined,
						})
					}
					value={value.amount}
				/>
				<FilterChip
					label="Payment method"
					onOpenChange={setMethodOpen}
					onRemove={() =>
						onChange({
							...value,
							method: undefined,
						})
					}
					open={methodOpen}
					value={value.method}
				>
					<Radio.Group
						ariaLabel="Payment method"
						items={METHODS}
						onChange={(method) => {
							onChange({
								...value,
								method,
							})
							setMethodOpen(false)
						}}
						value={value.method}
					/>
				</FilterChip>
				<FilterChip label="Customer" />
			</FilterBar>
		</Flex>
	)
}

/** Every status at zero: what the counts read says for a filter that matches nothing. */
const ZERO_COUNTS: StatusCounts = {
	by: {
		disputed: 0,
		failed: 0,
		pending: 0,
		refunded: 0,
		succeeded: 0,
		uncaptured: 0,
	},
	field: 'status',
	total: 0,
}

/** The right-hand pane of the split view: the open payment and what to do with it. */
export function PaymentPreview({
	openLink = true,
	payment,
}: {
	openLink?: boolean // false inside a sheet whose footer already leads to the page
	payment: Payment
}) {
	const [refunding, setRefunding] = useState(false)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Flex
				align="start"
				gap="sm"
				justify="between"
			>
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					<Typography
						size="xs"
						variant="muted"
					>
						{payment.description}
					</Typography>
					<Flex
						align="center"
						gap="sm"
						wrap="wrap"
					>
						<MoneyText
							size="2xl"
							value={payment.amount}
							weight="semibold"
						/>
						<PaymentStatusLabel status={payment.status} />
					</Flex>
					<Flex
						align="center"
						gap="xs"
					>
						<Typography
							size="xs"
							variant="muted"
						>
							{payment.id}
						</Typography>
						<CopyButton
							ariaLabel="Copy payment ID"
							size="xs"
							value={payment.id}
						/>
					</Flex>
				</Flex>
				{openLink && (
					<Button
						href="#payment"
						rightSection={<ExternalLinkIcon size={14} />}
						size="sm"
						variant="ghost"
					>
						Open
					</Button>
				)}
			</Flex>

			{/* One filled action for the pane — the dispute waits on the
			    operator — and every other verb in the "…", from the payment's
			    own verdicts. */}
			<Flex
				align="center"
				gap="sm"
			>
				<Button
					disabledReason={reasonOf(payment.can.respond)}
					size="sm"
				>
					Respond to dispute
				</Button>
				<ActionMenu
					actions={paymentActions(payment, {
						onRefund: () => setRefunding(true),
					})}
					ariaLabel={`Options for ${payment.description}`}
				/>
			</Flex>
			<RefundConfirm
				onClose={() => setRefunding(false)}
				open={refunding}
				payment={payment}
			/>

			<Separator />

			<DescriptionList
				dividers
				items={[
					{
						label: 'Customer',
						value: payment.customer,
					},
					{
						copyable: true,
						label: 'Email',
						value: payment.email,
					},
					{
						label: 'Payment method',
						value: payment.method,
					},
					{
						label: 'Created',
						value: (
							<DateText
								format="d MMM yyyy, HH:mm"
								size="inherit"
								value={payment.createdAt}
							/>
						),
					},
				]}
				layout="inline"
			/>

			<Separator />

			<Typography
				component="h2"
				size="sm"
				weight="semibold"
			>
				Timeline
			</Typography>
			<Timeline compact>
				<Timeline.Item
					meta={
						<DateText
							format="d MMM, HH:mm"
							muted
							size="xs"
							value={new Date(2026, 8, 26, 10, 51)}
						/>
					}
					status="error"
					title="Dispute opened: product not received"
				/>
				<Timeline.Item
					meta={
						<DateText
							format="d MMM, HH:mm"
							muted
							size="xs"
							value={new Date(2026, 8, 25, 16, 27)}
						/>
					}
					status="done"
					title="Payment succeeded"
				/>
			</Timeline>
		</Flex>
	)
}

/** How each variant's reads stand: the list, and the counts beside it. */
const READS: Record<
	MainPageVariant,
	{
		counts?: StatusCounts
		filters: FilterValues
		list: MockStatus
	}
> = {
	error: {
		filters: DEFAULT_FILTERS,
		list: 'error',
	},
	loading: {
		filters: DEFAULT_FILTERS,
		list: 'pending',
	},
	'no-results': {
		counts: ZERO_COUNTS,
		filters: NO_MATCH_FILTERS,
		list: 'empty',
	},
	split: {
		counts: PAYMENT_STATUS_COUNTS,
		filters: DEFAULT_FILTERS,
		list: 'success',
	},
	table: {
		counts: PAYMENT_STATUS_COUNTS,
		filters: DEFAULT_FILTERS,
		list: 'success',
	},
}

/** Ticked on arrival, so the bulk bar shows: three refundable payments. */
const PRESELECTED = [
	PAYMENTS[0].id,
	PAYMENTS[2].id,
	PAYMENTS[7].id,
]

/**
 * The page a section opens on, in a payments dashboard's shape: status tabs
 * whose numbers come from the counts read, a search and a row of filter
 * chips, compact rows with the payment pinned left, a pinned "…" per row,
 * and the pager with the read's total. Once rows are ticked the bulk actions
 * take the filter row's place; a refund that some ticked payments refuse
 * stays inert and says which.
 *
 * `split` keeps the same list and opens the clicked row in a pane beside it.
 * `loading`, `no-results` and `error` are the same frame with the list read
 * in another state — the header, tabs and filters never move.
 */
export function MainPage({ variant }: { variant: MainPageVariant }) {
	const reads = READS[variant]
	const list = useMockOutcome(PAYMENTS, reads.list)
	const [filters, setFilters] = useState(reads.filters)
	const [selected, setSelected] = useState<string[]>(
		variant === 'table' ? PRESELECTED : [],
	)
	const [openId, setOpenId] = useState(OPEN_PAYMENT.id)
	const open = PAYMENTS.find((payment) => payment.id === openId) ?? OPEN_PAYMENT
	const clearFilters = () =>
		setFilters({
			query: '',
		})

	const header = (
		<Page.Header
			action={
				<Button
					leftSection={<PlusIcon size={14} />}
					size="sm"
				>
					Create payment
				</Button>
			}
			description="Every charge on this account, newest first."
			title="Payments"
		/>
	)

	const noResults = (
		<EmptyState
			action={
				<Button
					onClick={clearFilters}
					size="sm"
					variant="outline"
				>
					Clear filters
				</Button>
			}
			description={`Nothing matches “${filters.query}” with these filters. Clear them to see every payment.`}
			icon={<SearchIcon size={24} />}
			title="No payments found"
		/>
	)

	if (variant === 'split') {
		return (
			<BackofficeShell
				active="payments"
				nav="collapsed"
			>
				<Layout.Content span={3}>
					<Page width="full">
						{header}
						<Page.Toolbar>
							<StatusTabs counts={reads.counts} />
							<Filters
								onChange={setFilters}
								value={filters}
							/>
						</Page.Toolbar>
						<Page.Content>
							<PaymentsTable
								activeKey={openId}
								columns={[
									'payment',
									'amount',
									'status',
									'actions',
								]}
								onRowClick={(row) => setOpenId(row.id)}
								outcome={list}
								total={PAYMENT_STATUS_COUNTS.total}
							/>
						</Page.Content>
					</Page>
				</Layout.Content>
				<Layout.Content
					bg="muted"
					span={2}
				>
					<Card>
						<Card.Content>
							<PaymentPreview payment={open} />
						</Card.Content>
					</Card>
				</Layout.Content>
			</BackofficeShell>
		)
	}

	const selection = PAYMENTS.filter((payment) => selected.includes(payment.id))

	return (
		<BackofficeShell active="payments">
			<Layout.Content maxWidth="lg">
				<Page width="full">
					{header}
					<Page.Toolbar>
						<StatusTabs counts={reads.counts} />
						{selected.length > 0 ? (
							<BulkActions
								actions={[
									{
										confirm: {
											confirmText: 'Refund payments',
											description: `${money(selection.reduce((sum, payment) => sum + payment.amount, 0))} goes back to ${plural(
												selection.length,
												{
													one: '# customer',
													other: '# customers',
												},
											)}. It cannot be undone, and fees are not returned.`,
											title: `Refund ${plural(selection.length, {
												one: '# payment',
												other: '# payments',
											})}?`,
										},
										disabledReason: () => {
											const refused = selection.filter(
												(payment) => !payment.can.refund.allowed,
											).length

											return refused > 0
												? plural(refused, {
														one: '# selected payment cannot be refunded. Untick it to refund the rest.',
														other:
															'# selected payments cannot be refunded. Untick them to refund the rest.',
													})
												: undefined
										},
										icon: <RotateCcwIcon size={14} />,
										id: 'refund',
										label: 'Refund',
										onRun: () => undefined,
										variant: 'destructive',
									},
									{
										icon: <DownloadIcon size={14} />,
										id: 'export',
										label: 'Export',
										onRun: () => undefined,
										variant: 'outline',
									},
								]}
								onClear={() => setSelected([])}
								placement="inline"
								selection={selected}
							/>
						) : (
							<Filters
								onChange={setFilters}
								value={filters}
							/>
						)}
					</Page.Toolbar>
					<Page.Content>
						<PaymentsTable
							emptySection={noResults}
							onSelectionChange={setSelected}
							outcome={list}
							selectable
							selectedKeys={selected}
							// The total arrives with a page that landed; a pending or
							// failed read has none, and an empty one has nothing to page.
							total={
								reads.list === 'success'
									? PAYMENT_STATUS_COUNTS.total
									: undefined
							}
						/>
					</Page.Content>
				</Page>
			</Layout.Content>
		</BackofficeShell>
	)
}
