import { Chart, Sparkline } from '@turystack/react-charts'
import {
	CalendarDaysIcon,
	DownloadIcon,
	PlusIcon,
} from '@turystack/react-icons'
import {
	AttentionStrip,
	type AttentionStripItem,
	Button,
	Card,
	Checklist,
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
	Timeline,
	Typography,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import { TaskRow } from './app-shell'
import { compactMoney, month, plural } from './copy'
import {
	ACTIVITIES,
	type CountsRead,
	DEAL_STAGE_COUNTS,
	DEALS,
	type DealStage,
	ME,
	MY_TASK_COUNTS,
	PIPELINE_AMOUNT_BY_STAGE,
	STAGES,
	TASKS,
} from './crm-data'
import { CrmShell } from './crm-shell'
import { CloseDateText, DealIdentity, KIND_ICON } from './deals'
import { type MockStatus, useMockOutcome } from './outcome'

/**
 * The first page after signing in. A top-level page: no back link, one
 * filled action (New deal), the period and Export beside it in outline.
 *
 * Above every variant, "Needs your attention" lists what waits on the reader,
 * its numbers from counts reads; it draws nothing when nothing waits. Each
 * block reads its own data inside its own Loaded and has its own way out, so
 * one failed read is one card with "Try again", never a spinner over the
 * page.
 *
 * - `metrics`      — the figures with deltas, then the charts, all landed
 * - `activity`     — what changed lately first, figures in the side column
 * - `my-work`      — the seller's own tasks, deals, setup and meetings
 * - `block-states` — each block alone: one failed with a retry, one the role
 *   may not see, one still loading — the rest of the page reads on
 * - `empty-period` — a period with no deals: real zeros, no deltas (there is
 *   no base), the charts say so
 */
export type DashboardVariant =
	| 'metrics'
	| 'activity'
	| 'my-work'
	| 'block-states'
	| 'empty-period'

/* ─── Reads ─────────────────────────────────────────────────────────────── */

/**
 * `GET /deals/counts?by=overdue` for open deals: how many passed their close
 * date. The attention strip reads it; it never counts the rows it loaded.
 */
const OPEN_DEAL_OVERDUE_COUNTS: CountsRead<'overdue' | 'on_track'> = {
	by: {
		on_track: 150,
		overdue: 7,
	},
	field: 'overdue',
	total: 157,
}

/** `GET /leads/counts?by=owner_assigned`: new leads nobody owns yet. */
const UNASSIGNED_LEADS = 3

/**
 * The monthly pipeline report, in integer cents, against last year. Each
 * month is written by the same en-GB formatter as every date on the page.
 */
const MONTHS = [
	{
		created: 61_200_000,
		lastYear: 48_000_000,
		month: month(2026, 3),
		won: 21_000_000,
	},
	{
		created: 68_400_000,
		lastYear: 52_000_000,
		month: month(2026, 4),
		won: 23_600_000,
	},
	{
		created: 70_200_000,
		lastYear: 55_500_000,
		month: month(2026, 5),
		won: 25_100_000,
	},
	{
		created: 77_800_000,
		lastYear: 59_000_000,
		month: month(2026, 6),
		won: 29_800_000,
	},
	{
		created: 84_600_000,
		lastYear: 61_000_000,
		month: month(2026, 7),
		won: 31_200_000,
	},
	{
		created: 90_500_000,
		lastYear: 64_000_000,
		month: month(2026, 8),
		won: 34_700_000,
	},
]

/** The open amount per stage, straight from the pipeline summary read. */
const OPEN_BY_STAGE = STAGES.filter((stage) => stage.id !== 'closed_won').map(
	(stage) => ({
		amount: PIPELINE_AMOUNT_BY_STAGE[stage.id as DealStage],
		stage: stage.label,
	}),
)

type Kpi = {
	chart?: ReactNode
	delta?: number // absent without a base: the absolute figure alone
	goodWhenUp?: boolean
	hint: string
	label: string
	tone?: 'positive' | 'warning'
	value: ReactNode
}

const OPEN_DEALS = DEAL_STAGE_COUNTS.total - DEAL_STAGE_COUNTS.by.closed_won

/** The dashboard summary read: every figure comes from the backend. */
const KPIS: Kpi[] = [
	{
		delta: 0.124,
		hint: plural(OPEN_DEALS, {
			one: '# open deal',
			other: '# open deals',
		}),
		label: 'Open pipeline',
		value: (
			<MoneyText
				size="inherit"
				value={289_550_000}
				variant="compact"
				weight="inherit"
			/>
		),
	},
	{
		delta: 0.081,
		hint: plural(DEAL_STAGE_COUNTS.by.closed_won, {
			one: '# deal won this quarter',
			other: '# deals won this quarter',
		}),
		label: 'Won',
		tone: 'positive',
		value: (
			<MoneyText
				size="inherit"
				value={PIPELINE_AMOUNT_BY_STAGE.closed_won}
				variant="compact"
				weight="inherit"
			/>
		),
	},
	{
		delta: -0.02,
		hint: 'Below the 35% target',
		label: 'Win rate',
		tone: 'warning',
		value: (
			<NumberText
				size="inherit"
				value={0.32}
				variant="percent"
				weight="inherit"
			/>
		),
	},
	{
		chart: (
			<Sparkline
				data={[
					46,
					44,
					45,
					41,
					40,
					38,
				]}
				label="Sales cycle, last six months"
				trend="up"
			/>
		),
		delta: -0.05,
		goodWhenUp: false,
		hint: 'Days from created to won',
		label: 'Sales cycle',
		value: (
			<NumberText
				size="inherit"
				unit="days"
				value={38}
				weight="inherit"
			/>
		),
	},
]

/**
 * A period with no deals: every figure a real zero, no delta (there is no
 * base to compare with), and a win rate that cannot exist reads "—".
 */
const EMPTY_KPIS: Kpi[] = [
	{
		hint: 'No open deals in this period',
		label: 'Open pipeline',
		value: (
			<MoneyText
				size="inherit"
				value={0}
				weight="inherit"
			/>
		),
	},
	{
		hint: 'No deals won in this period',
		label: 'Won',
		value: (
			<MoneyText
				size="inherit"
				value={0}
				weight="inherit"
			/>
		),
	},
	{
		hint: 'No deals closed in this period',
		label: 'Win rate',
		value: (
			<NumberText
				size="inherit"
				value={null}
				variant="percent"
				weight="inherit"
			/>
		),
	},
	{
		hint: 'No deals won in this period',
		label: 'Sales cycle',
		value: (
			<NumberText
				size="inherit"
				unit="days"
				value={null}
				weight="inherit"
			/>
		),
	},
]

/** The deals the "Closing soon" read returns: in negotiation, by close date. */
const CLOSING_SOON = DEALS.filter((deal) => deal.stage === 'negotiation')

/** The reader's open deals, as the "My open deals" read returns them. */
const MY_OPEN_DEALS = DEALS.filter(
	(deal) => deal.owner === ME.name && deal.stage !== 'closed_won',
)

/** The reader's open tasks, as the tasks read returns them. */
const MY_TASKS = TASKS.filter((task) => task.assignee === ME.name)

/** Today's meetings, as the calendar read returns them. */
const MEETINGS = [
	{
		end: new Date(2026, 8, 25, 14, 30),
		id: 'm1',
		place: 'Video call',
		start: new Date(2026, 8, 25, 14, 0),
		title: 'Globex — pricing review',
	},
	{
		end: new Date(2026, 8, 25, 16, 45),
		id: 'm2',
		place: 'Northwind office',
		start: new Date(2026, 8, 25, 16, 0),
		title: 'Northwind — procurement call',
	},
]

/** How each block's read stands, per variant: every block loads alone. */
const BLOCKS: Record<
	DashboardVariant,
	{
		byStage: MockStatus
		created: MockStatus
		won: MockStatus
	}
> = {
	activity: {
		byStage: 'success',
		created: 'success',
		won: 'success',
	},
	'block-states': {
		byStage: 'denied',
		created: 'error',
		won: 'pending',
	},
	'empty-period': {
		byStage: 'empty',
		created: 'success',
		won: 'empty',
	},
	metrics: {
		byStage: 'success',
		created: 'success',
		won: 'success',
	},
	'my-work': {
		byStage: 'success',
		created: 'success',
		won: 'success',
	},
}

/* ─── Needs your attention ──────────────────────────────────────────────── */

/** What is waiting on the reader, each number from a counts read. */
const ATTENTION: AttentionStripItem[] = [
	{
		action: (
			<Button
				href="#tasks"
				size="sm"
				variant="link"
			>
				Review tasks
			</Button>
		),
		id: 'overdue-tasks',
		label: plural(MY_TASK_COUNTS.by.overdue, {
			one: 'task of yours is overdue',
			other: 'tasks of yours are overdue',
		}),
		tone: 'danger',
		value: MY_TASK_COUNTS.by.overdue,
	},
	{
		action: (
			<Button
				href="#deals"
				size="sm"
				variant="link"
			>
				Open deals
			</Button>
		),
		id: 'past-close',
		label: plural(OPEN_DEAL_OVERDUE_COUNTS.by.overdue, {
			one: 'open deal passed its close date',
			other: 'open deals passed their close date',
		}),
		value: OPEN_DEAL_OVERDUE_COUNTS.by.overdue,
	},
	{
		action: (
			<Button
				href="#leads"
				size="sm"
				variant="link"
			>
				Assign
			</Button>
		),
		id: 'unassigned',
		label: plural(UNASSIGNED_LEADS, {
			one: 'new lead nobody owns yet',
			other: 'new leads nobody owns yet',
		}),
		tone: 'info',
		value: UNASSIGNED_LEADS,
	},
]

/* ─── Blocks ────────────────────────────────────────────────────────────── */

/** A block's frame: its title, its way out, its own read inside. */
function Widget({
	action,
	children,
	description,
	title,
}: {
	action: ReactNode
	children: ReactNode
	description?: string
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
						align="stretch"
						direction="column"
						gap="none"
					>
						<Card.Title headingLevel={2}>{title}</Card.Title>
						{description ? (
							<Card.Description>{description}</Card.Description>
						) : null}
					</Flex>
					{action}
				</Flex>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

function ViewLink({ children, href }: { children: string; href: string }) {
	return (
		<Button
			href={href}
			size="sm"
			variant="link-muted"
		>
			{children}
		</Button>
	)
}

/** One figure: the change under it, the comparison as the hint, the report below. */
function KpiTile({ kpi, loading }: { kpi: Kpi; loading?: boolean }) {
	return (
		<Card size="sm">
			<Card.Content>
				<Stat
					chart={kpi.chart}
					{...(kpi.delta === undefined
						? {
								trend: undefined,
							}
						: {
								delta: kpi.delta,
								deltaGoodWhenUp: kpi.goodWhenUp,
							})}
					footer={<ViewLink href="#reports">View report</ViewLink>}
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

/** Desktop-only: four across at every width a management app supports. */
function KpiRow({ kpis = KPIS, loading }: { kpis?: Kpi[]; loading?: boolean }) {
	return (
		<Grid
			columns={4}
			gap="md"
		>
			{kpis.map((kpi) => (
				<KpiTile
					key={kpi.label}
					kpi={kpi}
					loading={loading}
				/>
			))}
		</Grid>
	)
}

function Kpis({ quiet }: { quiet: boolean }) {
	const kpis = useMockOutcome(quiet ? EMPTY_KPIS : KPIS, 'success')

	return (
		<Loaded
			loadingSection={<KpiRow loading />}
			outcome={kpis}
			size="sm"
		>
			{(figures) => <KpiRow kpis={figures} />}
		</Loaded>
	)
}

function CreatedChart({
	quiet,
	status,
}: {
	quiet: boolean
	status: MockStatus
}) {
	const months = useMockOutcome(MONTHS, status)

	return (
		<Widget
			action={<ViewLink href="#reports">View report</ViewLink>}
			description="New pipeline per month, against the same month last year."
			title="Pipeline created"
		>
			<Loaded
				outcome={months}
				size="sm"
			>
				{(rows) => (
					<Chart
						compare={{
							key: 'lastYear',
							label: 'Last year',
						}}
						data={quiet ? [] : rows}
						emptyText="No deals created in this period"
						height="md"
						legend
						loadingText="Loading pipeline"
						series={[
							{
								color: 1,
								key: 'created',
								label: 'Created',
							},
						]}
						title="Pipeline created per month"
						type="area"
						valueFormat={compactMoney}
						xKey="month"
					/>
				)}
			</Loaded>
		</Widget>
	)
}

function ByStageChart({ status }: { status: MockStatus }) {
	const stages = useMockOutcome(
		OPEN_BY_STAGE,
		status,
		'Your role, Sales rep, sees your own pipeline only. Ask a sales manager for the team’s.',
	)

	return (
		<Widget
			action={<ViewLink href="#deals">View deals</ViewLink>}
			description="Every open deal, by the stage it is in."
			title="Open amount by stage"
		>
			<Loaded
				emptySection={
					<EmptyState
						description="Deals opened in this period show up here by stage."
						size="sm"
						title="No open deals in this period"
					/>
				}
				outcome={stages}
				size="sm"
			>
				{(rows) => (
					<Chart
						data={rows}
						emptyText="No open deals"
						height="sm"
						loadingText="Loading open deals"
						series={[
							{
								color: 2,
								key: 'amount',
								label: 'Amount',
							},
						]}
						title="Open amount by stage"
						type="bar"
						valueFormat={compactMoney}
						xKey="stage"
					/>
				)}
			</Loaded>
		</Widget>
	)
}

function WonChart({ status }: { status: MockStatus }) {
	const months = useMockOutcome(MONTHS, status)

	return (
		<Widget
			action={<ViewLink href="#reports">View report</ViewLink>}
			description="Closed won, per month."
			title="Won per month"
		>
			<Loaded
				emptySection={
					<EmptyState
						description="Deals marked as won in this period show up here."
						size="sm"
						title="No deals won in this period"
					/>
				}
				outcome={months}
				size="sm"
			>
				{(rows) => (
					<Chart
						data={rows}
						emptyText="No deals won yet"
						height="sm"
						loadingText="Loading won deals"
						series={[
							{
								color: 3,
								key: 'won',
								label: 'Won',
							},
						]}
						title="Won per month"
						type="line"
						valueFormat={compactMoney}
						xKey="month"
					/>
				)}
			</Loaded>
		</Widget>
	)
}

/** KPIs, then the full-width chart, then two charts side by side. */
function Metrics({ variant }: { variant: DashboardVariant }) {
	const blocks = BLOCKS[variant]
	const quiet = variant === 'empty-period'

	return (
		<>
			<Kpis quiet={quiet} />
			<CreatedChart
				quiet={quiet}
				status={blocks.created}
			/>
			<Grid
				columns={2}
				gap="md"
			>
				<ByStageChart status={blocks.byStage} />
				<WonChart status={blocks.won} />
			</Grid>
		</>
	)
}

/** The latest activity across the team, as the activity read returns it. */
function ActivityTimeline() {
	const activities = useMockOutcome(ACTIVITIES.slice(0, 6), 'success')

	return (
		<Loaded
			outcome={activities}
			size="sm"
		>
			{(items) => (
				<Timeline>
					{items.map((item) => (
						<Timeline.Item
							icon={KIND_ICON[item.kind]}
							key={item.id}
							meta={
								<>
									<DateText
										format="d MMM, HH:mm"
										inheritColor
										size="inherit"
										value={item.at}
									/>{' '}
									· {item.by}
								</>
							}
							status="done"
							title={item.title}
						>
							<Typography
								size="sm"
								variant="muted"
							>
								{item.record}: {item.detail}
							</Typography>
						</Timeline.Item>
					))}
				</Timeline>
			)}
		</Loaded>
	)
}

/** Deals as two-line rows, the amount and the close date on the right. */
function DealList({ deals }: { deals: typeof DEALS }) {
	const read = useMockOutcome(deals, 'success')

	return (
		<Loaded
			outcome={read}
			size="sm"
		>
			{(items) => (
				<List
					divided
					itemKey="id"
					items={items}
					renderItem={(deal) => (
						<Flex
							align="center"
							gap="md"
							justify="between"
						>
							<DealIdentity deal={deal} />
							<Flex
								align="end"
								direction="column"
								gap="none"
							>
								<MoneyText
									size="sm"
									tabular
									value={deal.amount}
									variant="compact"
									weight="medium"
								/>
								<CloseDateText deal={deal} />
							</Flex>
						</Flex>
					)}
				/>
			)}
		</Loaded>
	)
}

function ActivityFirst() {
	return (
		<Grid
			columns={3}
			gap="md"
		>
			<Grid.Item span={2}>
				<Widget
					action={<ViewLink href="#activity">View all activity</ViewLink>}
					title="Recent activity"
				>
					<ActivityTimeline />
				</Widget>
			</Grid.Item>
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<KpiTile kpi={KPIS[0] as Kpi} />
				<Widget
					action={<ViewLink href="#deals">View all</ViewLink>}
					description="In negotiation, by close date."
					title="Closing soon"
				>
					<DealList deals={CLOSING_SOON} />
				</Widget>
			</Flex>
		</Grid>
	)
}

/** The workspace's setup assistant: it stays until every step is done. */
const SETUP_STEPS = [
	{
		description: plural(1284, {
			one: '# contact imported from a spreadsheet',
			other: '# contacts imported from a spreadsheet',
		}),
		done: true,
		id: 'import',
		label: 'Import your contacts',
	},
	{
		description: 'Emails you send and receive are logged on the record.',
		done: true,
		id: 'inbox',
		label: 'Connect your inbox',
	},
	{
		action: (
			<Button
				size="sm"
				variant="outline"
			>
				Invite
			</Button>
		),
		description: 'Deals can be assigned once they have an account.',
		done: false,
		id: 'team',
		label: 'Invite your sales team',
	},
	{
		action: (
			<Button
				size="sm"
				variant="outline"
			>
				Customize
			</Button>
		),
		description: 'Match the stages to how your team sells.',
		done: false,
		id: 'pipeline',
		label: 'Set up your pipeline stages',
	},
]

function MyWork() {
	const tasks = useMockOutcome(MY_TASKS, 'success')
	const meetings = useMockOutcome(MEETINGS, 'success')

	return (
		<Grid
			columns={3}
			gap="md"
		>
			<Grid.Item span={2}>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<Widget
						action={<ViewLink href="#tasks">View all</ViewLink>}
						// The figures come from the tasks counts read; overdue is the
						// strip's red, not a badge here.
						description={`${plural(MY_TASK_COUNTS.total, {
							one: '# open task',
							other: '# open tasks',
						})}, oldest first.`}
						title="My tasks"
					>
						<Loaded
							outcome={tasks}
							size="sm"
						>
							{(items) => (
								<List
									divided
									itemKey="id"
									items={items}
									renderItem={(task) => <TaskRow task={task} />}
								/>
							)}
						</Loaded>
					</Widget>
					<Widget
						action={<ViewLink href="#deals">View all</ViewLink>}
						description="By close date."
						title="My open deals"
					>
						<DealList deals={MY_OPEN_DEALS} />
					</Widget>
				</Flex>
			</Grid.Item>
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<Card size="sm">
					<Card.Content>
						<Checklist
							items={SETUP_STEPS}
							title="Set up your workspace"
						/>
					</Card.Content>
				</Card>
				<Widget
					action={<ViewLink href="#calendar">Open calendar</ViewLink>}
					title="Today’s meetings"
				>
					<Loaded
						emptySection={
							<EmptyState
								description="Meetings on your calendar today show up here."
								size="sm"
								title="No meetings today"
							/>
						}
						outcome={meetings}
						size="sm"
					>
						{(items) => (
							<Timeline compact>
								{items.map((meeting) => (
									<Timeline.Item
										icon={<CalendarDaysIcon size={14} />}
										key={meeting.id}
										meta={
											<>
												<DateText
													format="HH:mm"
													inheritColor
													mode="range"
													size="inherit"
													value={{
														from: meeting.start,
														to: meeting.end,
													}}
												/>{' '}
												· {meeting.place}
											</>
										}
										status="pending"
										title={meeting.title}
									/>
								))}
							</Timeline>
						)}
					</Loaded>
				</Widget>
			</Flex>
		</Grid>
	)
}

/* ─── The page ──────────────────────────────────────────────────────────── */

const PERIODS = [
	{
		label: 'This quarter',
		value: 'this_quarter',
	},
	{
		label: 'Last quarter',
		value: 'last_quarter',
	},
	{
		label: 'Next quarter',
		value: 'next_quarter',
	},
	{
		label: 'This year',
		value: 'this_year',
	},
]

const TITLES: Record<DashboardVariant, string> = {
	activity: 'Sales activity',
	'block-states': 'Sales dashboard',
	'empty-period': 'Sales dashboard',
	metrics: 'Sales dashboard',
	'my-work': 'My work',
}

/** The period the page answers to, written by the formatter. */
function PeriodLine({ quiet }: { quiet: boolean }) {
	return (
		<>
			<DateText
				format="d MMM yyyy"
				inheritColor
				mode="range"
				size="inherit"
				value={
					quiet
						? {
								from: new Date(2026, 9, 1),
								to: new Date(2026, 11, 31),
							}
						: {
								from: new Date(2026, 6, 1),
								to: new Date(2026, 8, 30),
							}
				}
			/>{' '}
			· Sales workspace
		</>
	)
}

export function Dashboard({ variant }: { variant: DashboardVariant }) {
	const quiet = variant === 'empty-period'

	return (
		<CrmShell active="home">
			<Layout.Content maxWidth="lg">
				<Page width="full">
					<Page.Header
						action={
							<Flex
								align="center"
								gap="sm"
							>
								<Select
									ariaLabel="Period"
									clearable={false}
									defaultValue={quiet ? 'next_quarter' : 'this_quarter'}
									mode="single"
									optionLabel="label"
									options={PERIODS}
									optionValue="value"
									size="sm"
									width="auto"
								/>
								<Button
									leftSection={<DownloadIcon size={14} />}
									size="sm"
									variant="outline"
								>
									Export
								</Button>
								<Button
									leftSection={<PlusIcon size={14} />}
									size="sm"
								>
									New deal
								</Button>
							</Flex>
						}
						description={<PeriodLine quiet={quiet} />}
						title={TITLES[variant]}
					/>
					<Page.Content>
						{/* The pending facts come before any figure; a quiet period
						    has nothing waiting, so the strip draws nothing. */}
						<AttentionStrip items={quiet ? [] : ATTENTION} />
						{(variant === 'metrics' ||
							variant === 'block-states' ||
							variant === 'empty-period') && <Metrics variant={variant} />}
						{variant === 'activity' && <ActivityFirst />}
						{variant === 'my-work' && <MyWork />}
					</Page.Content>
				</Page>
			</Layout.Content>
		</CrmShell>
	)
}
