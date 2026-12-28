import {
	ArrowRightIcon,
	ExternalLinkIcon,
	SearchIcon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	Avatar,
	Board,
	Button,
	Card,
	CopyButton,
	DateText,
	DescriptionList,
	EmptyState,
	Flex,
	Identity,
	Layout,
	MoneyText,
	Page,
	Separator,
	Timeline,
	Typography,
	toast,
} from '@turystack/react-ui'
import { useState } from 'react'

import { money, percent } from './copy'
import {
	ACTIVITIES,
	type CountsRead,
	DEAL_STAGE_COUNTS,
	DEALS,
	type Deal,
	type DealStage,
	initialsOf,
	PIPELINE_AMOUNT_BY_STAGE,
	reasonOf,
	STAGES,
	stageIndex,
	stageLabel,
	ZERO_STAGE_COUNTS,
} from './crm-data'
import { CrmShell } from './crm-shell'
import {
	CloseDateText,
	DEFAULT_DEAL_FILTERS,
	DealFilters,
	type DealFilterValues,
	DealsHeader,
	DealsSelectionBar,
	DealsTable,
	DeleteDealConfirm,
	dealActions,
	KIND_ICON,
	Owner,
	StageTabs,
	StageText,
} from './deals'
import { type MockStatus, useMockOutcome } from './outcome'

/**
 * The object home of Deals: one collection, in every state a read can be in.
 *
 * - `table`      — the canonical list: stage tabs with counts from the counts
 *   read, search, filter chips, compact rows with the deal pinned left, a "…"
 *   per row from the row's `can`, two rows ticked so the bulk bar shows (one
 *   of them refuses delete, so Delete is inert and says why), the pager with
 *   the total
 * - `split`      — the same list beside a preview of the open deal
 * - `kanban`     — the pipeline as a board, a column a stage; each card has
 *   its own "…", and a move the deal refuses is refused with its reason
 * - `loading`    — the first load: skeleton rows, tabs without numbers
 * - `no-results` — a search and filters that matched nothing; tabs at a real
 *   0, and the way out is clearing them
 * - `error`      — the read failed: header, tabs and filters stay, the body
 *   offers a retry
 */
export type MainPageVariant =
	| 'table'
	| 'split'
	| 'kanban'
	| 'loading'
	| 'no-results'
	| 'error'

const NO_MATCH_FILTERS: DealFilterValues = {
	amount: `Over ${money(50_000_000)}`,
	owner: 'Alice Ramos',
	query: 'solano',
}

/** How each variant's reads stand: the list, and the counts beside it. */
const READS: Record<
	MainPageVariant,
	{
		counts?: typeof DEAL_STAGE_COUNTS
		filters: DealFilterValues
		list: MockStatus
	}
> = {
	error: {
		filters: DEFAULT_DEAL_FILTERS,
		list: 'error',
	},
	kanban: {
		counts: DEAL_STAGE_COUNTS,
		filters: DEFAULT_DEAL_FILTERS,
		list: 'success',
	},
	loading: {
		filters: DEFAULT_DEAL_FILTERS,
		list: 'pending',
	},
	'no-results': {
		counts: ZERO_STAGE_COUNTS,
		filters: NO_MATCH_FILTERS,
		list: 'empty',
	},
	split: {
		counts: DEAL_STAGE_COUNTS,
		filters: DEFAULT_DEAL_FILTERS,
		list: 'success',
	},
	table: {
		counts: DEAL_STAGE_COUNTS,
		filters: DEFAULT_DEAL_FILTERS,
		list: 'success',
	},
}

/**
 * Ticked on arrival, so the bulk bar shows. Globex refuses delete (an
 * accepted quote is linked), so the bar's Delete is inert and says so.
 */
const PRESELECTED = [
	'D-1039',
	'D-1036',
]

/* ─── Split: the preview pane ───────────────────────────────────────────── */

/** The stage after this one, or nothing at the end of the pipeline. */
function nextStage(stage: DealStage): DealStage | undefined {
	return STAGES[stageIndex(stage) + 1]?.id
}

/**
 * The right-hand pane of the split view: the open deal and what to do with
 * it. One filled action — moving the deal on, inert with the deal's own
 * reason when it refuses — and every other verb in the "…".
 */
export function DealPreview({ deal }: { deal: Deal }) {
	const [deleting, setDeleting] = useState(false)
	const next = nextStage(deal.stage)
	const history = ACTIVITIES.filter((item) => item.record === deal.name)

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
						{deal.account}
					</Typography>
					<Typography
						component="h2"
						size="lg"
						weight="semibold"
					>
						{deal.name}
					</Typography>
					<MoneyText
						size="2xl"
						value={deal.amount}
						weight="semibold"
					/>
					<Flex
						align="center"
						gap="xs"
					>
						<Typography
							size="xs"
							tabular
							variant="muted"
						>
							{deal.id}
						</Typography>
						<CopyButton
							ariaLabel="Copy deal ID"
							size="xs"
							value={deal.id}
						/>
					</Flex>
				</Flex>
				<Button
					href={`#deals/${deal.id}`}
					rightSection={<ExternalLinkIcon size={14} />}
					size="sm"
					variant="ghost"
				>
					Open
				</Button>
			</Flex>

			<Flex
				align="center"
				gap="sm"
			>
				<Button
					disabledReason={
						next
							? reasonOf(deal.can.move)
							: 'This deal is already at the last stage.'
					}
					rightSection={<ArrowRightIcon size={14} />}
					size="sm"
				>
					{next ? `Move to ${stageLabel(next)}` : 'Move to next stage'}
				</Button>
				<ActionMenu
					actions={dealActions(deal, {
						onDelete: () => setDeleting(true),
					})}
					ariaLabel={`Options for ${deal.name}`}
				/>
			</Flex>
			<DeleteDealConfirm
				deal={deal}
				onClose={() => setDeleting(false)}
				open={deleting}
			/>

			<Separator />

			<DescriptionList
				dividers
				items={[
					{
						label: 'Stage',
						value: <StageText stage={deal.stage} />,
					},
					{
						label: 'Close date',
						value: <CloseDateText deal={deal} />,
					},
					{
						label: 'Owner',
						value: <Owner name={deal.owner} />,
					},
					{
						label: 'Primary contact',
						value: deal.contact,
					},
					{
						label: 'Probability',
						value: percent(deal.probability),
					},
				]}
				layout="inline"
			/>

			<Separator />

			<Typography
				component="h3"
				size="sm"
				weight="semibold"
			>
				Recent activity
			</Typography>
			{history.length > 0 ? (
				<Timeline compact>
					{history.map((item) => (
						<Timeline.Item
							icon={KIND_ICON[item.kind]}
							key={item.id}
							meta={
								<DateMeta
									at={item.at}
									by={item.by}
								/>
							}
							status="done"
							title={item.title}
						/>
					))}
				</Timeline>
			) : (
				<EmptyState
					bordered="dashed"
					description="Calls, emails and notes logged on this deal appear here."
					size="sm"
					title="Nothing logged yet"
				/>
			)}
		</Flex>
	)
}

/** When something happened, by the formatter, and who did it. */
function DateMeta({ at, by }: { at: Date; by: string }) {
	return (
		<Flex
			align="center"
			gap="xs"
		>
			<DateText
				format="d MMM, HH:mm"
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

/* ─── Kanban ────────────────────────────────────────────────────────────── */

/**
 * One deal on the board: its name, who is buying, the amount, the owner and
 * the close date — red once it passed — and the same "…" the table row has,
 * decided by the deal's own `can`.
 */
function DealCard({ deal }: { deal: Deal }) {
	const [deleting, setDeleting] = useState(false)

	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					{/* Identity truncates the name and keeps the "…" in view beside it. */}
					<Identity
						action={
							<ActionMenu
								actions={dealActions(deal, {
									onDelete: () => setDeleting(true),
								})}
								ariaLabel={`Options for ${deal.name}`}
							/>
						}
						description={deal.account}
						size="sm"
						title={deal.name}
						variant="table"
					/>
					<Flex
						align="center"
						gap="xs"
						justify="between"
					>
						<MoneyText
							size="sm"
							tabular
							value={deal.amount}
							variant="compact"
							weight="semibold"
						/>
						<Avatar
							alt={deal.owner}
							size="sm"
						>
							{initialsOf(deal.owner)}
						</Avatar>
					</Flex>
					<CloseDateText deal={deal} />
				</Flex>
			</Card.Content>
			<DeleteDealConfirm
				deal={deal}
				onClose={() => setDeleting(false)}
				open={deleting}
			/>
		</Card>
	)
}

/**
 * The pipeline board: a column a stage, the open amount from the pipeline
 * summary read under each heading, cards that move by drag and drop or by
 * keyboard. Each column's number is the stage's count from the counts read
 * (CTL-13), never the cards loaded into it; a move across stages shifts one
 * from the old count to the new, as an optimistic update would. A move is
 * only a request: a deal whose `can.move` refuses stays where it is and the
 * reason is said in a toast.
 */
function KanbanBoard({ counts }: { counts?: CountsRead<DealStage> }) {
	const [deals, setDeals] = useState<Deal[]>(DEALS)
	const [stageCounts, setStageCounts] = useState(counts?.by)

	const move = (id: string, stage: string, index: number) => {
		const deal = deals.find((item) => item.id === id)
		if (!deal) {
			return
		}
		if (!deal.can.move.allowed) {
			toast.error('This deal can’t move', {
				description: deal.can.move.reason,
			})
			return
		}
		if (deal.stage !== stage) {
			setStageCounts(
				(current) =>
					current && {
						...current,
						[deal.stage]: current[deal.stage] - 1,
						[stage]: current[stage as DealStage] + 1,
					},
			)
		}
		setDeals((current) => {
			const rest = current.filter((item) => item.id !== id)
			const moved = {
				...deal,
				stage: stage as DealStage,
			}
			const before = rest.filter((item) => item.stage === stage)[index]
			const at = before ? rest.indexOf(before) : rest.length
			return [
				...rest.slice(0, at),
				moved,
				...rest.slice(at),
			]
		})
	}

	return (
		<Board
			addLabel="Add deal"
			ariaLabel="Deals pipeline"
			columnOf={(deal) => deal.stage}
			columns={STAGES.map((stage) => ({
				count: stageCounts?.[stage.id],
				id: stage.id,
				label: stage.label,
				summary: (
					<MoneyText
						inheritColor
						size="inherit"
						value={PIPELINE_AMOUNT_BY_STAGE[stage.id]}
						variant="compact"
					/>
				),
			}))}
			columnWidth="sm"
			itemKey="id"
			items={deals}
			onAdd={() => undefined}
			onMove={move}
			renderCard={(deal) => <DealCard deal={deal} />}
		/>
	)
}

/* ─── The page ──────────────────────────────────────────────────────────── */

/**
 * The page a seller opens Deals on, in a CRM's shape: stage tabs whose
 * numbers come from the counts read, a search and a row of filter chips,
 * compact rows with the deal pinned left, a pinned "…" per row, and the
 * pager with the read's total. Once rows are ticked the bulk actions take the
 * filter row's place. It is a top-level page: no back link.
 *
 * `split` keeps the list and opens the clicked row in a pane beside it;
 * `kanban` is the same deals as the pipeline board. `loading`, `no-results`
 * and `error` are the same frame with the list read in another state — the
 * header, tabs and filters never move.
 */
export function MainPage({ variant }: { variant: MainPageVariant }) {
	const reads = READS[variant]
	const list = useMockOutcome(DEALS, reads.list)
	const [filters, setFilters] = useState(reads.filters)
	const [selected, setSelected] = useState<string[]>(
		variant === 'table' ? PRESELECTED : [],
	)
	const [openId, setOpenId] = useState(DEALS[0]?.id ?? '')
	const open = DEALS.find((deal) => deal.id === openId) ?? DEALS[0]
	const clearFilters = () =>
		setFilters({
			query: '',
		})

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
			description={`Nothing matches “${filters.query}” with these filters. Clear them to see every deal.`}
			icon={<SearchIcon size={24} />}
			title="No deals found"
		/>
	)

	if (variant === 'split' && open) {
		return (
			<CrmShell
				active="deals"
				nav="sidebar-collapsed"
			>
				<Layout.Content span={3}>
					<Page width="full">
						<DealsHeader display="split" />
						<Page.Toolbar>
							<StageTabs counts={reads.counts} />
							<DealFilters
								onChange={setFilters}
								value={filters}
							/>
						</Page.Toolbar>
						<Page.Content>
							<DealsTable
								activeKey={openId}
								columns={[
									'deal',
									'amount',
									'stage',
									'actions',
								]}
								onRowClick={(row) => setOpenId(row.id)}
								outcome={list}
								total={DEAL_STAGE_COUNTS.total}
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
							<DealPreview deal={open} />
						</Card.Content>
					</Card>
				</Layout.Content>
			</CrmShell>
		)
	}

	if (variant === 'kanban') {
		return (
			<CrmShell active="deals">
				<Layout.Content>
					<Page width="full">
						<DealsHeader display="board" />
						<Page.Toolbar>
							<DealFilters
								onChange={setFilters}
								value={filters}
							/>
						</Page.Toolbar>
						<Page.Content>
							<KanbanBoard counts={reads.counts} />
						</Page.Content>
					</Page>
				</Layout.Content>
			</CrmShell>
		)
	}

	return (
		<CrmShell active="deals">
			<Layout.Content maxWidth="lg">
				<Page width="full">
					<DealsHeader display="table" />
					<Page.Toolbar>
						<StageTabs counts={reads.counts} />
						{selected.length > 0 ? (
							<DealsSelectionBar
								deals={DEALS}
								onClear={() => setSelected([])}
								selected={selected}
							/>
						) : (
							<DealFilters
								onChange={setFilters}
								value={filters}
							/>
						)}
					</Page.Toolbar>
					<Page.Content>
						<DealsTable
							emptySection={noResults}
							onSelectionChange={setSelected}
							outcome={list}
							selectable
							selectedKeys={selected}
							// The total arrives with a page that landed; a pending or
							// failed read has none, and an empty one has nothing to page.
							total={
								reads.list === 'success' ? DEAL_STAGE_COUNTS.total : undefined
							}
						/>
					</Page.Content>
				</Page>
			</Layout.Content>
		</CrmShell>
	)
}
