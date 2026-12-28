import {
	CalendarIcon,
	CircleAlertIcon,
	DownloadIcon,
	ListTodoIcon,
	MailIcon,
	NotebookIcon,
	PhoneIcon,
	SearchIcon,
} from '@turystack/react-icons'
import {
	Button,
	Card,
	Checkbox,
	DateText,
	EmptyState,
	FilterBar,
	FilterChip,
	Flex,
	Layout,
	Page,
	Select,
	Table,
	type TableColumns,
	Tabs,
	Textarea,
	Timeline,
	Typography,
} from '@turystack/react-ui'
import { useState } from 'react'

import { TaskDue } from './app-shell'
import { plural } from './copy'
import {
	ACTIVITIES,
	ACTIVITY_KIND_LABEL,
	ACTIVITY_PAGING,
	type Activity,
	DEAL_COLLECTION_COUNTS,
	DEAL_HISTORY,
	FOCUS_DEAL,
	isTaskOverdue,
	TASKS,
} from './crm-data'
import { CrmShell } from './crm-shell'
import { KIND_ICON, Owner } from './deals'

/**
 * Who did what, and when — twice.
 *
 * - `timeline`        — the activity of one record, the CRM way: a composer
 *   across the top, then what is still to do — overdue and upcoming — and
 *   then the history, grouped by month so a long record stays scannable. A
 *   child page of the deal, so its header carries the link back to it
 * - `feed`            — the workspace's activity log: one event per row, the
 *   event pinned on the left, filter chips, a cursor pager with no total
 * - `feed-no-results` — the same log with filters that match nothing: the
 *   columns stay, and the way out is Clear filters
 */
export type ActivityVariant = 'timeline' | 'feed' | 'feed-no-results'

const PLACEHOLDER: Record<string, string> = {
	call: 'What was said, and what happens next?',
	email: `Write an email to ${FOCUS_DEAL.contact}`,
	note: 'What should the team know about this deal?',
	task: 'What needs to be done?',
}

const SUBMIT: Record<string, string> = {
	call: 'Log call',
	email: 'Send email',
	note: 'Save note',
	task: 'Create task',
}

/**
 * Log a call, write an email, create a task, leave a note — one strip, its
 * own context with its own single filled action. `compact` is the same strip
 * in a side column: the follow-up option goes, because at that width it
 * wraps into three lines beside the button.
 */
export function Composer({ compact = false }: { compact?: boolean }) {
	const [tab, setTab] = useState('call')

	return (
		<Card size="sm">
			<Tabs
				block
				onChange={setTab}
				value={tab}
			>
				<Tabs.List
					ariaLabel="Activity type"
					block
				>
					<Tabs.Trigger
						icon={<PhoneIcon size={14} />}
						value="call"
					>
						Call
					</Tabs.Trigger>
					<Tabs.Trigger
						icon={<MailIcon size={14} />}
						value="email"
					>
						Email
					</Tabs.Trigger>
					<Tabs.Trigger
						icon={<ListTodoIcon size={14} />}
						value="task"
					>
						Task
					</Tabs.Trigger>
					<Tabs.Trigger
						icon={<NotebookIcon size={14} />}
						value="note"
					>
						Note
					</Tabs.Trigger>
				</Tabs.List>
				<Card.Content>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<Textarea
							ariaLabel="What happened"
							placeholder={PLACEHOLDER[tab]}
							rows={2}
						/>
						{!compact && <Checkbox label="Create a follow-up task" />}
						<Flex
							align="center"
							gap="sm"
							justify="between"
						>
							{tab === 'call' ? (
								<Select
									ariaLabel="Call outcome"
									clearable={false}
									defaultValue="connected"
									mode="single"
									optionLabel="label"
									options={[
										{
											id: 'connected',
											label: 'Connected',
										},
										{
											id: 'voicemail',
											label: 'Left voicemail',
										},
										{
											id: 'no-answer',
											label: 'No answer',
										},
									]}
									optionValue="id"
									size="sm"
									width="auto"
								/>
							) : (
								<Flex />
							)}
							<Button size="sm">{SUBMIT[tab]}</Button>
						</Flex>
					</Flex>
				</Card.Content>
			</Tabs>
		</Card>
	)
}

/** When an entry happened, written by the formatter, and who did it. */
function Meta({ at, by }: { at: Date; by: string }) {
	return (
		<Flex
			align="center"
			gap="xs"
		>
			<DateText
				format="d MMM yyyy, HH:mm"
				muted
				size="xs"
				value={at}
			/>
			<Typography
				size="xs"
				variant="muted"
			>
				· {by}
			</Typography>
		</Flex>
	)
}

function historyItems(items: Activity[]) {
	return items.map((item) => (
		<Timeline.Item
			icon={KIND_ICON[item.kind]}
			key={item.id}
			meta={
				<Meta
					at={item.at}
					by={item.by}
				/>
			}
			status="done"
			title={item.title}
		>
			<Typography
				size="sm"
				variant="muted"
			>
				{item.detail}
			</Typography>
		</Timeline.Item>
	))
}

const monthFormat = new Intl.DateTimeFormat('en-GB', {
	month: 'long',
	year: 'numeric',
})

/** The history in month groups, newest month first, labelled by the formatter. */
function byMonth(items: Activity[]): {
	items: Activity[]
	key: string
	label: string
}[] {
	const groups = new Map<string, Activity[]>()
	for (const item of items) {
		const key = `${item.at.getFullYear()}-${item.at.getMonth()}`
		groups.set(key, [
			...(groups.get(key) ?? []),
			item,
		])
	}

	return [
		...groups,
	].map(([key, group]) => ({
		items: group,
		key,
		label: monthFormat.format(group[0]?.at ?? new Date()),
	}))
}

/** One record's activity: composer, what is next, then the history by month. */
export function RecordTimeline() {
	const tasks = TASKS.filter((task) => task.record === FOCUS_DEAL.name)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Composer />
			<Timeline>
				<Timeline.Group
					headingLevel={2}
					label="Overdue and upcoming"
				>
					{tasks.map((task) => (
						<Timeline.Item
							icon={
								isTaskOverdue(task) ? (
									<CircleAlertIcon size={14} />
								) : (
									<CalendarIcon size={14} />
								)
							}
							key={task.id}
							meta={<TaskDue task={task} />}
							status={isTaskOverdue(task) ? 'error' : 'pending'}
							title={task.title}
						/>
					))}
				</Timeline.Group>
				{byMonth(DEAL_HISTORY).map((group) => (
					<Timeline.Group
						headingLevel={2}
						key={group.key}
						label={group.label}
					>
						{historyItems(group.items)}
					</Timeline.Group>
				))}
			</Timeline>
		</Flex>
	)
}

/* ─── The log ───────────────────────────────────────────────────────────── */

/** The event and the record it happened on: the identity, pinned left. */
function EventCell({ item }: { item: Activity }) {
	return (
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
					truncate
					weight="medium"
				>
					{item.title}
				</Typography>
				<Typography
					size="xs"
					truncate
					variant="muted"
				>
					{item.record}
				</Typography>
			</Flex>
		</Flex>
	)
}

const LOG_COLUMNS: TableColumns<Activity> = [
	{
		key: 'what',
		label: 'Event',
		selector: (item) => <EventCell item={item} />,
		// What happened stays in view while the other columns scroll.
		sticky: 'left',
		width: 320,
	},
	{
		key: 'kind',
		label: 'Type',
		selector: (item) => (
			<Typography
				noWrap
				size="sm"
			>
				{ACTIVITY_KIND_LABEL[item.kind]}
			</Typography>
		),
		width: 130,
	},
	{
		key: 'by',
		label: 'Who',
		selector: (item) => <Owner name={item.by} />,
		width: 170,
	},
	{
		key: 'at',
		label: 'When',
		selector: (item) => (
			<DateText
				format="d MMM yyyy, HH:mm"
				muted
				size="sm"
				value={item.at}
			/>
		),
		sorter: true,
		width: 170,
	},
]

const LOG_LAYOUT_WIDTH = LOG_COLUMNS.reduce(
	(sum, column) => sum + (column.width ?? 100),
	0,
)

type LogFilters = {
	date?: string
	object?: string
	owner?: string
	type?: string
}

const LOG_FILTERS: LogFilters = {
	date: 'Last 30 days',
}

const NO_MATCH_LOG_FILTERS: LogFilters = {
	date: 'Today',
	owner: 'Paula Moraes',
	type: 'Meetings',
}

/**
 * The workspace's log: one event per row, filter chips that carry their
 * values with Clear filters on the bar, and a cursor pager — a feed does not
 * promise a total, so none is shown.
 */
function Feed({ empty }: { empty: boolean }) {
	const [filters, setFilters] = useState<LogFilters>(
		empty ? NO_MATCH_LOG_FILTERS : LOG_FILTERS,
	)
	const [rowsPerPage, setRowsPerPage] = useState(ACTIVITY_PAGING.defaultLimit)
	const set = (patch: LogFilters) =>
		setFilters((current) => ({
			...current,
			...patch,
		}))

	return (
		<Page width="full">
			<Page.Header
				action={
					<Button
						leftSection={<DownloadIcon size={14} />}
						size="sm"
						variant="outline"
					>
						Export log
					</Button>
				}
				description="Everything logged in Acme Logistics, newest first."
				title="Activity log"
			/>
			<Page.Toolbar>
				<FilterBar onClear={() => setFilters({})}>
					<FilterChip
						label="Type"
						onRemove={() =>
							set({
								type: undefined,
							})
						}
						value={filters.type}
					/>
					<FilterChip
						label="Who"
						onRemove={() =>
							set({
								owner: undefined,
							})
						}
						value={filters.owner}
					/>
					<FilterChip
						label="Record"
						onRemove={() =>
							set({
								object: undefined,
							})
						}
						value={filters.object}
					/>
					<FilterChip
						label="Date"
						onRemove={() =>
							set({
								date: undefined,
							})
						}
						value={filters.date}
					/>
				</FilterBar>
			</Page.Toolbar>
			<Page.Content>
				<Table
					columns={LOG_COLUMNS}
					density="compact"
					emptySection={
						<EmptyState
							action={
								<Button
									onClick={() => setFilters({})}
									size="sm"
									variant="outline"
								>
									Clear filters
								</Button>
							}
							description="No activity matches these filters. Clear them to see the whole log."
							icon={<SearchIcon size={24} />}
							title="No activity found"
						/>
					}
					itemKey="id"
					items={empty ? [] : ACTIVITIES}
					layoutWidth={LOG_LAYOUT_WIDTH}
					pagination={
						empty
							? undefined
							: {
									hasNextPage: true,
									mode: 'cursor',
									onNextPage: () => undefined,
									onRowsPerPageChange: setRowsPerPage,
									rowsPerPage,
									rowsPerPageOptions: ACTIVITY_PAGING.limits,
								}
					}
					rowName={(item) => `${item.title}, ${item.record}`}
					sort="-at"
				/>
			</Page.Content>
		</Page>
	)
}

export function ActivityPage({ variant }: { variant: ActivityVariant }) {
	if (variant !== 'timeline') {
		return (
			<CrmShell active="reports">
				<Layout.Content maxWidth="lg">
					<Feed empty={variant === 'feed-no-results'} />
				</Layout.Content>
			</CrmShell>
		)
	}

	return (
		<CrmShell active="deals">
			<Layout.Content maxWidth="lg">
				<Page width="detail">
					<Page.Header
						back={{
							href: `#deals/${FOCUS_DEAL.id}`,
							label: FOCUS_DEAL.name,
						}}
						description={`${FOCUS_DEAL.account} · ${plural(
							DEAL_COLLECTION_COUNTS.activities,
							{
								one: '# activity',
								other: '# activities',
							},
						)}`}
						title="Activity"
					/>
					<Page.Content>
						<RecordTimeline />
					</Page.Content>
				</Page>
			</Layout.Content>
		</CrmShell>
	)
}
