import type { DataOutcome } from '@turystack/react-hooks'
import {
	ArrowLeftRightIcon,
	CircleCheckIcon,
	Columns2Icon,
	CopyIcon,
	DownloadIcon,
	ExternalLinkIcon,
	LayoutGridIcon,
	ListIcon,
	MailIcon,
	NotebookIcon,
	PencilIcon,
	PhoneIcon,
	PlusIcon,
	SearchIcon,
	StarIcon,
	Trash2Icon,
	TrophyIcon,
	UploadIcon,
	UserRoundIcon,
	UsersIcon,
} from '@turystack/react-icons'
import {
	ActionImpact,
	type ActionImpactData,
	ActionMenu,
	type ActionMenuItem,
	Avatar,
	BulkActions,
	Button,
	DateText,
	FilterBar,
	FilterChip,
	Flex,
	Identity,
	Input,
	MoneyText,
	Page,
	Radio,
	SegmentedControl,
	Table,
	type TableColumns,
	Tabs,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { plural } from './copy'
import {
	type ActivityKind,
	type CountsRead,
	DEAL_PAGING,
	type Deal,
	type DealStage,
	initialsOf,
	isOverdue,
	reasonOf,
	STAGES,
	stageLabel,
} from './crm-data'

/**
 * The pieces every screen that shows a deal shares: how its stage, close date
 * and owner read, the one list of actions a deal offers (the table's "…", the
 * board card's "…", the record page and the preview all draw it), the delete
 * confirmation with its impact read, the table, its stage tabs, its filters
 * and its selection bar.
 */

/* ─── How a deal reads ──────────────────────────────────────────────────── */

export const KIND_ICON: Record<ActivityKind, ReactNode> = {
	call: <PhoneIcon size={14} />,
	email: <MailIcon size={14} />,
	meeting: <UsersIcon size={14} />,
	note: <NotebookIcon size={14} />,
	stage: <TrophyIcon size={14} />,
	task: <CircleCheckIcon size={14} />,
}

/**
 * The stage is where a deal rests, not news: plain text. The exception a
 * seller acts on — a close date that passed — is painted on the date instead.
 */
export function StageText({ stage }: { stage: DealStage }) {
	return (
		<Typography
			noWrap
			size="sm"
		>
			{stageLabel(stage)}
		</Typography>
	)
}

/** The close date, in the error tone once an open deal has passed it. */
export function CloseDateText({ deal }: { deal: Deal }) {
	const overdue = isOverdue(deal)

	return (
		<DateText
			destructive={overdue}
			format="d MMM yyyy"
			muted={!overdue}
			size="sm"
			value={deal.closeDate}
			weight={overdue ? 'medium' : undefined}
		/>
	)
}

/** A person by avatar and name; the name ends in an ellipsis when narrow. */
export function Owner({ name }: { name: string }) {
	return (
		<Identity
			media={
				<Avatar
					alt=""
					size="sm"
				>
					{initialsOf(name)}
				</Avatar>
			}
			size="sm"
			title={name}
			variant="table"
		/>
	)
}

/** Whose row it is: the deal, and the company buying, on two lines. */
export function DealIdentity({ deal }: { deal: Deal }) {
	return (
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
				{deal.name}
			</Typography>
			<Typography
				size="xs"
				truncate
				variant="muted"
			>
				{deal.account}
			</Typography>
		</Flex>
	)
}

/* ─── Actions ───────────────────────────────────────────────────────────── */

/**
 * Everything that can be done to one deal, written once. Grouped by intent —
 * look, then change, then the destructive one last, red, after a divider —
 * and every gated item is enabled or inert with the reason the deal's own
 * `can` verdict gives; none is hidden. `lockReason` overrides every write
 * while the CRM is read-only (offline, maintenance).
 */
export function dealActions(
	deal: Deal,
	{
		lockReason,
		onDelete,
	}: {
		lockReason?: string
		onDelete: () => void
	},
): ActionMenuItem[] {
	return [
		{
			id: 'open',
			label: 'Open deal',
			leftSection: <ExternalLinkIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			id: 'follow',
			label: 'Follow deal',
			leftSection: <StarIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			id: 'copy',
			label: 'Copy deal ID',
			leftSection: <CopyIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			disabledReason: lockReason ?? reasonOf(deal.can.edit),
			divided: true,
			id: 'edit',
			label: 'Edit deal',
			leftSection: <PencilIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			disabledReason: lockReason ?? reasonOf(deal.can.reassign),
			id: 'reassign',
			label: 'Change owner',
			leftSection: <UserRoundIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			disabledReason: lockReason ?? reasonOf(deal.can.delete),
			divided: true,
			id: 'delete',
			label: 'Delete deal',
			leftSection: <Trash2Icon size={14} />,
			onSelect: onDelete,
			variant: 'destructive',
		},
	]
}

/**
 * What deleting a deal reaches, as `GET /deals/{id}/impact?action=delete`
 * answers it: its activities, tasks and files go with it; the contacts and
 * the company stay, only unlinked.
 */
export function deleteImpact(deal: Deal): DataOutcome<ActionImpactData> {
	return {
		data: {
			action: 'delete',
			blocking: [],
			impacted: [
				{
					count: 6,
					kind: 'activity',
					sample: [
						{
							id: 'h1',
							label: 'Email: revised proposal v3',
						},
						{
							id: 'h2',
							label: 'Call with Rafael Menezes, 24 min',
						},
						{
							id: 'h4',
							label: 'Meeting: product demo',
						},
					],
				},
				{
					count: 2,
					kind: 'task',
					sample: [
						{
							id: 't2',
							label: 'Book a call with procurement',
						},
						{
							id: 't5',
							label: 'Send the security questionnaire',
						},
					],
				},
				{
					count: 2,
					kind: 'file',
					sample: [
						{
							id: 'f1',
							label: `${deal.account.split(' ')[0]} proposal v3.pdf`,
						},
						{
							id: 'f2',
							label: 'Seat ramp model.xlsx',
						},
					],
				},
			],
			notice: `${deal.contact} and ${deal.account} stay in the CRM; they are only unlinked from the deal.`,
			reversible: false,
		},
		refreshing: false,
		retry: () => undefined,
		status: 'success',
	}
}

function impactKindLabel(kind: string, total: number): string | undefined {
	if (kind === 'activity') {
		return plural(total, {
			one: 'activity is deleted',
			other: 'activities are deleted',
		})
	}
	if (kind === 'task') {
		return plural(total, {
			one: 'open task is deleted',
			other: 'open tasks are deleted',
		})
	}
	if (kind === 'file') {
		return plural(total, {
			one: 'file is deleted',
			other: 'files are deleted',
		})
	}
	return undefined
}

/**
 * Deleting a deal reaches other records, so its confirmation reads the impact
 * from the backend first: what goes with it, what stays, and — because it
 * cannot be undone — a statement to tick before the red button unlocks.
 */
export function DeleteDealConfirm({
	deal,
	onClose,
	open,
}: {
	deal: Deal
	onClose: () => void
	open: boolean
}) {
	return (
		<ActionImpact
			action="delete"
			confirmProps={{
				variant: 'destructive',
			}}
			confirmText="Delete deal"
			description={`“${deal.name}” and what was logged on it are deleted for everyone in the workspace.`}
			impact={deleteImpact(deal)}
			kindLabel={impactKindLabel}
			onClose={onClose}
			open={open}
			title={`Delete ${deal.name}?`}
		/>
	)
}

/** The row's "…": icon-only, named after the deal it acts on. */
export function DealRowMenu({
	deal,
	lockReason,
}: {
	deal: Deal
	lockReason?: string
}) {
	const [deleting, setDeleting] = useState(false)

	return (
		<>
			<ActionMenu
				actions={dealActions(deal, {
					lockReason,
					onDelete: () => setDeleting(true),
				})}
				ariaLabel={`Options for ${deal.name}`}
			/>
			<DeleteDealConfirm
				deal={deal}
				onClose={() => setDeleting(false)}
				open={deleting}
			/>
		</>
	)
}

/* ─── The table ─────────────────────────────────────────────────────────── */

export type DealColumn =
	| 'deal'
	| 'amount'
	| 'stage'
	| 'closeDate'
	| 'owner'
	| 'actions'

const ALL_COLUMNS: DealColumn[] = [
	'deal',
	'amount',
	'stage',
	'closeDate',
	'owner',
	'actions',
]

export function dealColumns(
	visible: DealColumn[] = ALL_COLUMNS,
	lockReason?: string,
): TableColumns<Deal> {
	const columns: TableColumns<Deal> = [
		{
			key: 'deal',
			label: 'Deal',
			selector: (deal) => <DealIdentity deal={deal} />,
			// The identity stays in view while the other columns scroll under it.
			sticky: 'left',
			width: 260,
		},
		{
			align: 'right',
			key: 'amount',
			label: 'Amount',
			selector: (deal) => (
				<MoneyText
					size="sm"
					tabular
					value={deal.amount}
					weight="medium"
				/>
			),
			sorter: true,
			width: 140,
		},
		{
			key: 'stage',
			label: 'Stage',
			selector: (deal) => <StageText stage={deal.stage} />,
			width: 130,
		},
		{
			key: 'closeDate',
			label: 'Close date',
			selector: (deal) => <CloseDateText deal={deal} />,
			sorter: true,
			width: 130,
		},
		{
			key: 'owner',
			label: 'Owner',
			selector: (deal) => <Owner name={deal.owner} />,
			width: 170,
		},
		{
			align: 'center',
			fixedWidth: true,
			key: 'actions',
			selector: (deal) => (
				<DealRowMenu
					deal={deal}
					lockReason={lockReason}
				/>
			),
			sticky: 'right',
			width: 52,
		},
	]

	return columns.filter((column) => visible.includes(column.key as DealColumn))
}

export type DealsTableProps = {
	activeKey?: string
	columns?: DealColumn[]
	deniedSection?: ReactNode
	emptySection?: ReactNode
	errorSection?: ReactNode
	lockReason?: string
	onRowClick?: (deal: Deal) => void
	onSelectionChange?: (keys: string[]) => void
	/** The list read's states: pending, denied, error, empty, success. */
	outcome: DataOutcome<Deal[]>
	selectable?: boolean
	selectedKeys?: string[]
	/** The page read's total: page-mode pagination; absent, no pager. */
	total?: number
}

/**
 * The deals list: compact rows, the deal pinned on the left with the amount
 * right after it, the stage as text, the overdue close date as the one
 * exception in colour, a pinned "…" on the right, and — when the read gives a
 * total — the pager with that total and the page sizes the route allows.
 */
export function DealsTable({
	activeKey,
	columns,
	deniedSection,
	emptySection,
	errorSection,
	lockReason,
	onRowClick = () => undefined,
	onSelectionChange,
	outcome,
	selectable = false,
	selectedKeys,
	total,
}: DealsTableProps) {
	const [page, setPage] = useState(1)
	const [rowsPerPage, setRowsPerPage] = useState(DEAL_PAGING.defaultLimit)
	const tableColumns = dealColumns(columns, lockReason)

	return (
		<Table
			activeKey={activeKey}
			columns={tableColumns}
			deniedSection={deniedSection}
			density="compact"
			emptySection={emptySection}
			errorSection={errorSection}
			itemKey="id"
			// The widths of the columns shown, summed: past them the table
			// scrolls inside its frame, the deal column pinned.
			layoutWidth={tableColumns.reduce(
				(sum, column) => sum + (column.width ?? 100),
				0,
			)}
			loadingRows={8}
			onRowClick={onRowClick}
			onSelectionChange={onSelectionChange}
			outcome={outcome}
			pagination={
				total === undefined
					? undefined
					: {
							mode: 'offset',
							onPageChange: setPage,
							onRowsPerPageChange: (next) => {
								setRowsPerPage(next)
								setPage(1)
							},
							page,
							rowsPerPage,
							rowsPerPageOptions: DEAL_PAGING.limits,
							total,
						}
			}
			rowName={(deal) => `${deal.name}, ${deal.account}`}
			selectedKeys={selectedKeys}
			selection={selectable ? 'multiple' : 'none'}
			sort="closeDate"
		/>
	)
}

/* ─── Header, tabs, filters, selection ──────────────────────────────────── */

export type DealsDisplay = 'table' | 'split' | 'board'

const DISPLAYS = [
	{
		icon: <ListIcon size={14} />,
		id: 'table',
		label: 'Table',
	},
	{
		icon: <Columns2Icon size={14} />,
		id: 'split',
		label: 'Split',
	},
	{
		icon: <LayoutGridIcon size={14} />,
		id: 'board',
		label: 'Board',
	},
]

/** "Display as": the same list as a table, a split view or a board. */
export function DisplayAs({ value }: { value: DealsDisplay }) {
	return (
		<SegmentedControl
			ariaLabel="Display as"
			optionIcon="icon"
			optionLabel="label"
			options={DISPLAYS}
			optionValue="id"
			size="sm"
			value={value}
		/>
	)
}

/**
 * The Deals header: a top-level page, so no back link; one filled action
 * (New deal), Import beside it in outline, the display switch first.
 * `lockReason` leaves both writes inert with the reason (offline).
 */
export function DealsHeader({
	display,
	lockReason,
}: {
	display: DealsDisplay
	lockReason?: string
}) {
	return (
		<Page.Header
			action={
				<Flex
					align="center"
					gap="sm"
				>
					<DisplayAs value={display} />
					<Button
						disabledReason={lockReason}
						leftSection={<UploadIcon size={14} />}
						size="sm"
						variant="outline"
					>
						Import
					</Button>
					<Button
						disabledReason={lockReason}
						leftSection={<PlusIcon size={14} />}
						size="sm"
					>
						New deal
					</Button>
				</Flex>
			}
			description="Every deal in the Sales workspace, by close date."
			title="Deals"
		/>
	)
}

/** The tabs, in pipeline order; `all` reads the total. */
const TAB_ORDER: (DealStage | 'all')[] = [
	'all',
	...STAGES.map((stage) => stage.id),
]

/**
 * The stage tabs. Their numbers come from the counts read, under the same
 * search and filters as the list; while it is pending or after it failed
 * (`counts` absent) every tab still works and shows no number — never a 0
 * that would be a claim.
 */
export function StageTabs({ counts }: { counts?: CountsRead<DealStage> }) {
	const [view, setView] = useState('all')

	return (
		<Tabs
			block
			onChange={setView}
			value={view}
		>
			<Tabs.List ariaLabel="Deal stage">
				{TAB_ORDER.map((value) => (
					<Tabs.Trigger
						count={
							counts && (value === 'all' ? counts.total : counts.by[value])
						}
						key={value}
						value={value}
					>
						{value === 'all' ? 'All' : stageLabel(value)}
					</Tabs.Trigger>
				))}
			</Tabs.List>
		</Tabs>
	)
}

const OWNERS = [
	'Melissa Campos',
	'Diego Almeida',
	'Alice Ramos',
].map((name) => ({
	label: name,
	value: name,
}))

/** What one filtered view holds: the query and each chip's value. */
export type DealFilterValues = {
	amount?: string
	closeDate?: string
	owner?: string
	query: string
}

export const DEFAULT_DEAL_FILTERS: DealFilterValues = {
	// Every deal on screen closes this year, so the applied chip is true to the rows.
	closeDate: 'This year',
	query: '',
}

/**
 * Search, then one chip per filterable column, each applied filter a chip
 * with its ×, and Clear filters from the bar itself. No chip carries a count:
 * the counts read slices the stage only, and the stage is the tabs.
 */
export function DealFilters({
	onChange,
	trailing,
	value,
}: {
	onChange: (next: DealFilterValues) => void
	trailing?: ReactNode
	value: DealFilterValues
}) {
	const [ownerOpen, setOwnerOpen] = useState(false)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<Input
				ariaLabel="Search deals"
				leftSection={<SearchIcon size={14} />}
				onChange={(query) =>
					onChange({
						...value,
						query: query ?? '',
					})
				}
				placeholder="Search by deal, company or contact"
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
					trailing ?? (
						<Button
							leftSection={<DownloadIcon size={14} />}
							size="sm"
							variant="outline"
						>
							Export
						</Button>
					)
				}
			>
				<FilterChip
					label="Owner"
					onOpenChange={setOwnerOpen}
					onRemove={() =>
						onChange({
							...value,
							owner: undefined,
						})
					}
					open={ownerOpen}
					value={value.owner}
				>
					<Radio.Group
						ariaLabel="Owner"
						items={OWNERS}
						onChange={(owner) => {
							onChange({
								...value,
								owner,
							})
							setOwnerOpen(false)
						}}
						value={value.owner}
					/>
				</FilterChip>
				<FilterChip
					label="Close date"
					onRemove={() =>
						onChange({
							...value,
							closeDate: undefined,
						})
					}
					value={value.closeDate}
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
			</FilterBar>
		</Flex>
	)
}

/**
 * What can be done to the ticked deals. A verb some of them refuse stays
 * inert and says how many, so untick them and the rest go through; the
 * delete asks first and names how many deals it reaches.
 */
export function DealsSelectionBar({
	deals,
	onClear,
	selected,
}: {
	deals: Deal[]
	onClear: () => void
	selected: string[]
}) {
	const selection = deals.filter((deal) => selected.includes(deal.id))
	const refusing = (verb: keyof Deal['can']) =>
		selection.filter((deal) => !deal.can[verb].allowed).length

	return (
		<BulkActions
			actions={[
				{
					disabledReason: () => {
						const refused = refusing('reassign')

						return refused > 0
							? plural(refused, {
									one: '# selected deal cannot change owner. Untick it to reassign the rest.',
									other:
										'# selected deals cannot change owner. Untick them to reassign the rest.',
								})
							: undefined
					},
					icon: <ArrowLeftRightIcon size={14} />,
					id: 'owner',
					label: 'Change owner',
					onRun: () => undefined,
					variant: 'outline',
				},
				{
					icon: <DownloadIcon size={14} />,
					id: 'export',
					label: 'Export',
					onRun: () => undefined,
					variant: 'outline',
				},
				{
					confirm: {
						acknowledgement:
							'I understand the deals and what was logged on them cannot be restored.',
						confirmProps: {
							variant: 'destructive',
						},
						confirmText: 'Delete deals',
						description: `${plural(selection.length, {
							one: '# deal',
							other: '# deals',
						})} and their activities, tasks and files are deleted for everyone. Contacts and companies stay.`,
						mode: 'acknowledge',
						title: `Delete ${plural(selection.length, {
							one: '# deal',
							other: '# deals',
						})}?`,
					},
					disabledReason: () => {
						const refused = refusing('delete')

						return refused > 0
							? plural(refused, {
									one: '# selected deal cannot be deleted. Untick it to delete the rest.',
									other:
										'# selected deals cannot be deleted. Untick them to delete the rest.',
								})
							: undefined
					},
					icon: <Trash2Icon size={14} />,
					id: 'delete',
					label: 'Delete',
					onRun: () => undefined,
					variant: 'destructive',
				},
			]}
			onClear={onClear}
			placement="inline"
			selection={selected}
		/>
	)
}
