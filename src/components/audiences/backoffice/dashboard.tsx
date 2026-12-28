import { Chart, Sparkline, type SparklineTrend } from '@turystack/react-charts'
import {
	GripVerticalIcon,
	LayoutGridIcon,
	PlusIcon,
	XIcon,
} from '@turystack/react-icons'
import {
	AttentionStrip,
	type AttentionStripItem,
	Button,
	Card,
	DateText,
	EmptyState,
	Flex,
	Grid,
	Layout,
	List,
	Loaded,
	MoneyText,
	NumberText,
	Page,
	Select,
	Stat,
	Typography,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import { compactMoney, day, plural } from './copy'
import { PAYMENT_STATUS_COUNTS, PAYMENTS } from './data'
import { type MockStatus, useMockOutcome } from './outcome'
import { PaymentStatusLabel } from './payments-table'
import { BackofficeShell } from './shell'

/**
 * - `overview`     — the home page as it is read: what needs you, figures, the
 *   chart and the modules beside it
 * - `block-states` — the same page while each block stands alone: the chart
 *   failed with a retry, payouts denied to this role, recent payments loading
 * - `empty-period` — a period with no movement: real zeros, no deltas, the
 *   chart saying so
 * - `customize`    — the same page while its widgets are being arranged
 */
export type DashboardVariant =
	| 'overview'
	| 'block-states'
	| 'empty-period'
	| 'customize'

type Kpi = {
	/** The change against the comparison period, as a ratio; none without a base. */
	delta?: number
	/** False for a cost: a rise reads as bad news. */
	goodWhenUp: boolean
	history: number[]
	/** The same figure for the comparison period, already written out. */
	hint: string
	label: string
	tone?: 'warning'
	trend: SparklineTrend
	value: ReactNode
}

const KPIS: Kpi[] = [
	{
		delta: 0.124,
		goodWhenUp: true,
		hint: `vs. ${compactMoney(114_270_000)}`,
		history: [
			31,
			34,
			30,
			38,
			41,
			39,
			44,
			47,
			43,
			49,
			52,
			50,
		],
		label: 'Gross volume',
		trend: 'up',
		value: (
			<MoneyText
				currency="brl"
				size="inherit"
				value={128_431_000}
				variant="compact"
				weight="inherit"
			/>
		),
	},
	{
		delta: 0.098,
		goodWhenUp: true,
		hint: `vs. ${compactMoney(109_170_000)}`,
		history: [
			28,
			30,
			27,
			33,
			35,
			34,
			38,
			40,
			37,
			42,
			44,
			43,
		],
		label: 'Net volume',
		trend: 'up',
		value: (
			<MoneyText
				currency="brl"
				size="inherit"
				value={119_870_450}
				variant="compact"
				weight="inherit"
			/>
		),
	},
	{
		delta: 0.081,
		goodWhenUp: true,
		hint: `vs. ${plural(316, {
			one: '# customer',
			other: '# customers',
		})}`,
		history: [
			22,
			25,
			21,
			27,
			26,
			29,
			31,
			28,
			33,
			32,
			35,
			36,
		],
		label: 'New customers',
		trend: 'up',
		value: (
			<NumberText
				size="inherit"
				value={342}
				weight="inherit"
			/>
		),
	},
	{
		delta: 0.064,
		goodWhenUp: false,
		hint: 'Up for the third week running',
		history: [
			12,
			11,
			13,
			12,
			14,
			13,
			15,
			14,
			16,
			15,
			17,
			18,
		],
		label: 'Refunded',
		tone: 'warning',
		trend: 'down',
		value: (
			<MoneyText
				currency="brl"
				size="inherit"
				value={312_040}
				weight="inherit"
			/>
		),
	},
]

/** Four weeks by day, this period and the one before it. */
const VOLUME = Array.from(
	{
		length: 28,
	},
	(_, index) => {
		const day = new Date(2026, 7, 30 + index)
		const weekly = [
			0.82,
			1,
			1.05,
			1.02,
			1.1,
			1.24,
			0.9,
		][index % 7]
		const current = Math.round((38_000 + index * 620) * weekly)
		const previous = Math.round((35_500 + index * 410) * weekly * 0.96)

		return {
			current,
			day: day.toLocaleDateString('en-GB', {
				day: 'numeric',
				month: 'short',
			}),
			previous,
		}
	},
)

/** The chart's axis: the series is in reais, the formatter takes cents. */
const axisMoney = (value: number) => compactMoney(value * 100)

const RANGES = [
	{
		label: 'Last 4 weeks',
		value: '4w',
	},
	{
		label: 'Last 7 days',
		value: '7d',
	},
	{
		label: 'Month to date',
		value: 'mtd',
	},
	{
		label: 'Last 12 months',
		value: '12m',
	},
]

const COMPARISONS = [
	{
		label: 'Previous period',
		value: 'previous',
	},
	{
		label: 'Previous year',
		value: 'year',
	},
	{
		label: 'No comparison',
		value: 'none',
	},
]

const PAYOUTS = [
	{
		amount: 3_912_004,
		at: new Date(2026, 8, 29),
		id: 'po_1',
		status: 'In transit',
	},
	{
		amount: 4_821_055,
		at: new Date(2026, 8, 26),
		id: 'po_2',
		status: 'Paid',
	},
	{
		amount: 2_764_310,
		at: new Date(2026, 8, 23),
		id: 'po_3',
		status: 'Paid',
	},
]

/**
 * A picker that is sized by what it says, the way dashboard period pills are:
 * a `width="auto"` Select that fits its current choice, named by `ariaLabel`
 * because the pill has no visible label of its own.
 */
function PeriodPicker({
	label,
	options,
}: {
	label: string
	options: {
		label: string
		value: string
	}[]
}) {
	return (
		<Select
			ariaLabel={label}
			clearable={false}
			defaultValue={options[0].value}
			mode="single"
			optionLabel="label"
			options={options}
			optionValue="value"
			size="sm"
			width="auto"
		/>
	)
}

/** The period the whole page answers to, and what it is compared with. */
function PeriodControls() {
	return (
		<Flex
			align="center"
			gap="xs"
		>
			<PeriodPicker
				label="Date range"
				options={RANGES}
			/>
			<Typography
				noWrap
				size="sm"
				variant="muted"
			>
				compared to
			</Typography>
			<PeriodPicker
				label="Comparison"
				options={COMPARISONS}
			/>
		</Flex>
	)
}

/**
 * "Needs you": the facts the page is waiting on the operator for. The strip
 * draws nothing when the list is empty, so a quiet day has no strip at all.
 */
const NEEDS_YOU: AttentionStripItem[] = [
	{
		action: (
			<Button
				href="#disputes"
				size="sm"
				variant="link"
			>
				Review disputes
			</Button>
		),
		id: 'disputes',
		label: `${plural(PAYMENT_STATUS_COUNTS.by.disputed, {
			one: 'dispute needs',
			other: 'disputes need',
		})} a response by ${day(new Date(2026, 9, 3))}`,
		tone: 'danger',
		value: PAYMENT_STATUS_COUNTS.by.disputed,
	},
	{
		action: (
			<Button
				href="#payments"
				size="sm"
				variant="link"
			>
				Capture
			</Button>
		),
		id: 'uncaptured',
		label: plural(PAYMENT_STATUS_COUNTS.by.uncaptured, {
			one: 'payment authorized and not captured',
			other: 'payments authorized and not captured',
		}),
		value: PAYMENT_STATUS_COUNTS.by.uncaptured,
	},
	{
		action: (
			<Button
				href="#settings"
				size="sm"
				variant="link"
			>
				Confirm address
			</Button>
		),
		id: 'address',
		label: `business address to confirm before payouts pause on ${day(new Date(2026, 9, 10))}`,
		tone: 'info',
		value: 1,
	},
]

/**
 * A widget's frame. While the page is being customised it grows a grip and a
 * remove control, and nothing inside it changes — the operator arranges the
 * page they already know.
 */
function Widget({
	children,
	editing,
	title,
	action,
}: {
	action?: ReactNode
	children: ReactNode
	editing: boolean
	title: string
}) {
	return (
		<Card size="sm">
			<Card.Header>
				<Flex
					align="center"
					gap="sm"
					justify="between"
				>
					<Flex
						align="center"
						gap="xs"
					>
						{editing && (
							<Button
								ariaLabel={`Move ${title}`}
								size="icon-xs"
								variant="ghost"
							>
								<GripVerticalIcon size={14} />
							</Button>
						)}
						<Card.Title headingLevel={2}>{title}</Card.Title>
					</Flex>
					{editing ? (
						<Button
							ariaLabel={`Remove ${title}`}
							size="icon-xs"
							variant="ghost"
						>
							<XIcon size={14} />
						</Button>
					) : (
						action
					)}
				</Flex>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

/**
 * One figure: the change sits under it, coloured by whether it is good news
 * (a rise in refunds is not), the comparison as the hint, the last twelve
 * weeks beside it and the way to the report in the footer.
 */
function KpiTile({
	editing,
	kpi,
	loading,
}: {
	editing: boolean
	kpi: Kpi
	loading?: boolean
}) {
	return (
		<Card size="sm">
			<Card.Content>
				<Stat
					action={
						editing ? (
							<Button
								ariaLabel={`Remove ${kpi.label}`}
								size="icon-xs"
								variant="ghost"
							>
								<XIcon size={14} />
							</Button>
						) : undefined
					}
					chart={
						kpi.history.length > 0 ? (
							<Sparkline
								data={kpi.history}
								height="sm"
								label={`${kpi.label}, last 12 weeks`}
								trend={kpi.trend}
								variant="area"
							/>
						) : undefined
					}
					// Without a base there is no delta: the absolute figure alone.
					{...(kpi.delta === undefined
						? {
								trend: undefined,
							}
						: {
								delta: kpi.delta,
								deltaGoodWhenUp: kpi.goodWhenUp,
							})}
					footer={
						<Button
							href="#reports"
							size="sm"
							variant="link-muted"
						>
							View report
						</Button>
					}
					hint={kpi.hint}
					label={kpi.label}
					loading={loading}
					tone={kpi.tone}
					trendPlacement="below"
					value={kpi.value}
				/>
			</Card.Content>
		</Card>
	)
}

/**
 * A period with no payments: every figure a real zero, no delta (there is no
 * base to compare with) and no sparkline to draw.
 */
const EMPTY_KPIS: Kpi[] = KPIS.map((kpi) => ({
	...kpi,
	delta: undefined,
	hint: 'No movement in this period',
	history: [],
	tone: undefined,
	value:
		kpi.label === 'New customers' ? (
			<NumberText
				size="inherit"
				value={0}
				weight="inherit"
			/>
		) : (
			<MoneyText
				size="inherit"
				value={0}
				weight="inherit"
			/>
		),
}))

/** Desktop-only: four across at every width the back office supports. */
function KpiRow({
	editing,
	kpis = KPIS,
	loading,
}: {
	editing: boolean
	kpis?: Kpi[]
	loading?: boolean
}) {
	return (
		<Grid
			columns={4}
			gap="md"
		>
			{kpis.map((kpi) => (
				<KpiTile
					editing={editing}
					key={kpi.label}
					kpi={kpi}
					loading={loading}
				/>
			))}
		</Grid>
	)
}

/** How each block's read stands, per variant: every block loads alone. */
const BLOCKS: Record<
	DashboardVariant,
	{
		payouts: MockStatus
		recent: MockStatus
		volume: MockStatus
	}
> = {
	'block-states': {
		payouts: 'denied',
		recent: 'pending',
		volume: 'error',
	},
	customize: {
		payouts: 'success',
		recent: 'success',
		volume: 'success',
	},
	'empty-period': {
		payouts: 'empty',
		recent: 'empty',
		volume: 'success',
	},
	overview: {
		payouts: 'success',
		recent: 'success',
		volume: 'success',
	},
}

/** The period the page answers to, and the one it is compared with. */
function PeriodLine() {
	return (
		<Flex
			align="center"
			gap="xs"
			wrap="wrap"
		>
			<DateText
				format="d MMM yyyy"
				mode="range"
				muted
				size="sm"
				value={{
					from: new Date(2026, 8, 1),
					to: new Date(2026, 8, 26),
				}}
			/>
			<Typography
				size="sm"
				variant="muted"
			>
				compared to
			</Typography>
			<DateText
				format="d MMM yyyy"
				mode="range"
				muted
				size="sm"
				value={{
					from: new Date(2026, 7, 4),
					to: new Date(2026, 7, 29),
				}}
			/>
		</Flex>
	)
}

/**
 * The home page of the operation, in the usual order: what needs the
 * operator, then the figures for the chosen period with the previous one
 * beside them, then the modules an operator checks every morning. Every block
 * loads inside its own `Loaded`, so one that fails shows its own error with a
 * retry, one this role may not see shows why, and the rest of the page stays
 * readable. It is a top-level page: no breadcrumb, no back link.
 *
 * `customize` is the same page with its widgets unlocked — a grip and a remove
 * control on each, a dashed slot to add one, and Apply / Cancel where the
 * period picker was. `empty-period` is a period with no movement.
 */
export function Dashboard({ variant }: { variant: DashboardVariant }) {
	const editing = variant === 'customize'
	const quiet = variant === 'empty-period'
	const blocks = BLOCKS[variant]
	const kpis = useMockOutcome(quiet ? EMPTY_KPIS : KPIS, 'success')
	const volume = useMockOutcome(
		quiet
			? VOLUME.map((point) => ({
					...point,
					current: 0,
					previous: 0,
				}))
			: VOLUME,
		blocks.volume,
	)
	const payouts = useMockOutcome(
		PAYOUTS,
		blocks.payouts,
		'Your role, Support specialist, cannot view payouts.',
	)
	const recent = useMockOutcome(PAYMENTS.slice(0, 4), blocks.recent)

	return (
		<BackofficeShell active="home">
			<Layout.Content maxWidth="lg">
				<Page width="full">
					<Page.Header
						action={
							editing ? (
								<Flex
									align="center"
									gap="sm"
								>
									<Button
										size="sm"
										variant="ghost"
									>
										Cancel
									</Button>
									<Button size="sm">Apply</Button>
								</Flex>
							) : (
								<Button
									leftSection={<LayoutGridIcon size={14} />}
									size="sm"
									variant="outline"
								>
									Edit
								</Button>
							)
						}
						description={
							editing ? (
								'Drag widgets to reorder them, or remove what you do not use.'
							) : (
								<PeriodLine />
							)
						}
						title={editing ? 'Customize your overview' : 'Home'}
					/>
					{/* The period sits on its own row under the title:
					    beside the title it took the width the date line needed. */}
					{!editing && (
						<Page.Toolbar>
							<PeriodControls />
						</Page.Toolbar>
					)}
					<Page.Content>
						{!editing && !quiet && <AttentionStrip items={NEEDS_YOU} />}

						<Loaded
							loadingSection={
								<KpiRow
									editing={editing}
									loading
								/>
							}
							outcome={kpis}
							size="sm"
						>
							{(figures) => (
								<KpiRow
									editing={editing}
									kpis={figures}
								/>
							)}
						</Loaded>

						<Grid
							columns={3}
							gap="md"
						>
							<Grid.Item span={2}>
								<Widget
									action={
										<Button
											href="#reports"
											size="sm"
											variant="link-muted"
										>
											View report
										</Button>
									}
									editing={editing}
									title="Gross volume by day"
								>
									<Loaded
										outcome={volume}
										size="sm"
									>
										{(days) => (
											<Chart
												compare={{
													key: 'previous',
													label: 'Previous period',
												}}
												data={quiet ? [] : days}
												description="Daily gross volume for the last four weeks, drawn over the four weeks before."
												emptyText="No movement in this period"
												height="md"
												legend
												loadingText="Loading gross volume"
												series={[
													{
														color: 1,
														key: 'current',
														label: 'This period',
													},
												]}
												title="Gross volume by day"
												type="area"
												valueFormat={axisMoney}
												xKey="day"
											/>
										)}
									</Loaded>
								</Widget>
							</Grid.Item>

							<Flex
								align="stretch"
								direction="column"
								gap="md"
							>
								<Widget
									action={
										<Button
											href="#payouts"
											size="sm"
											variant="link-muted"
										>
											View all
										</Button>
									}
									editing={editing}
									title="Payouts"
								>
									<Loaded
										emptySection={
											<EmptyState
												description="Your next payout is scheduled two days after a sale."
												size="sm"
												title="No payouts in this period"
											/>
										}
										loadingRows={3}
										outcome={payouts}
										size="sm"
									>
										{(items) => (
											<List
												divided
												gap="none"
												itemKey="id"
												items={items}
												renderItem={(payout) => (
													<Flex
														align="center"
														gap="sm"
														justify="between"
													>
														<Flex
															align="stretch"
															direction="column"
															gap="none"
														>
															<MoneyText
																size="sm"
																value={payout.amount}
																weight="medium"
															/>
															<DateText
																format="d MMM yyyy"
																muted
																size="xs"
																value={payout.at}
															/>
														</Flex>
														{/* Paid and in transit are both the normal
														    course of a payout: text, not a badge. */}
														<Typography
															size="sm"
															variant="muted"
														>
															{payout.status}
														</Typography>
													</Flex>
												)}
											/>
										)}
									</Loaded>
								</Widget>

								<Widget
									action={
										<Button
											href="#payments"
											size="sm"
											variant="link-muted"
										>
											View all
										</Button>
									}
									editing={editing}
									title="Recent payments"
								>
									<Loaded
										emptySection={
											<EmptyState
												description="Payments show up here the moment they are made."
												size="sm"
												title="No payments in this period"
											/>
										}
										loadingRows={4}
										outcome={recent}
										size="sm"
									>
										{(items) => (
											<List
												divided
												gap="none"
												itemKey="id"
												items={items}
												renderItem={(payment) => (
													<Flex
														align="center"
														gap="sm"
														justify="between"
													>
														<Flex
															align="stretch"
															direction="column"
															gap="none"
														>
															<MoneyText
																size="sm"
																value={payment.amount}
																weight="medium"
															/>
															<Typography
																size="xs"
																truncate
																variant="muted"
															>
																{payment.customer}
															</Typography>
														</Flex>
														<PaymentStatusLabel status={payment.status} />
													</Flex>
												)}
											/>
										)}
									</Loaded>
								</Widget>
							</Flex>
						</Grid>

						{editing && (
							<EmptyState
								action={
									<Button
										leftSection={<PlusIcon size={14} />}
										size="sm"
										variant="outline"
									>
										Add widget
									</Button>
								}
								bordered="dashed"
								description="Charts, lists and figures from any product."
								headingLevel={2}
								size="sm"
								title="Add a widget"
							/>
						)}
					</Page.Content>
				</Page>
			</Layout.Content>
		</BackofficeShell>
	)
}
