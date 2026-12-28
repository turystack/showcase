import {
	Building2Icon,
	CalendarDaysIcon,
	CalendarPlusIcon,
	CheckIcon,
	FileTextIcon,
	ListTodoIcon,
	MailIcon,
	NotebookIcon,
	PaperclipIcon,
	PencilIcon,
	PhoneIcon,
	PlusIcon,
	TicketIcon,
	TriangleAlertIcon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	Alert,
	Avatar,
	Badge,
	Button,
	Card,
	CopyButton,
	DateText,
	DescriptionList,
	EmptyState,
	Flex,
	Grid,
	Layout,
	List,
	Loaded,
	MoneyText,
	NumberText,
	Page,
	Sheet,
	Skeleton,
	Stepper,
	Table,
	Tabs,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { day, daysBetween, plural } from './copy'
import {
	DEAL_COLLECTION_COUNTS,
	DEAL_HISTORY,
	DEAL_STAGE_COUNTS,
	DEALS,
	type Deal,
	FOCUS_DEAL,
	initialsOf,
	isOverdue,
	reasonOf,
	STAGES,
	stageIndex,
	stageLabel,
	TODAY,
} from './crm-data'
import { CrmShell } from './crm-shell'
import {
	DealsHeader,
	DealsTable,
	DeleteDealConfirm,
	dealActions,
	KIND_ICON,
	Owner,
	StageTabs,
} from './deals'
import { type MockStatus, useMockOutcome } from './outcome'

/**
 * Reading one deal, the CRM record page.
 *
 * Every variant opens the same way: a link back to Deals (never a trail), the
 * name with its stage beside it, the deal ID with a copy button, Edit and the
 * deal's "…" — every item enabled or inert with the deal's own `can` — then
 * the situation before the data, and the Path, whose "Mark stage as complete"
 * is the one filled action on the page.
 *
 * - `page-horizontal-tabs` — a detail-width column; Details, Related and
 *   Activity as tabs whose counts come from the record read
 * - `three-column`         — properties left, tabs in the middle, associated
 *   records right
 * - `page`                 — the same record with every section stacked
 * - `preview-panel`        — the quick look: the list stays, the deal opens in
 *   a compact side sheet with the way to the full page
 * - `loading`              — the record read is pending: header and sections
 *   as skeletons
 * - `not-found`            — the id resolves to nothing (deleted, mistyped or
 *   another organization's): the reason and the way back, no retry
 * - `denied`               — the reader's role may not see this deal: the
 *   reason, no retry
 */
export type DetailsVariant =
	| 'page-horizontal-tabs'
	| 'three-column'
	| 'page'
	| 'preview-panel'
	| 'loading'
	| 'not-found'
	| 'denied'

const deal = FOCUS_DEAL

/** The way back every deal page shows: one back link, never a trail. */
const BACK_TO_DEALS = {
	href: '#deals',
	label: 'Deals',
}

type Contact = {
	email: string
	id: string
	name: string
	role: string
	title: string
}

const CONTACTS: Contact[] = [
	{
		email: 'rafael.menezes@northwind.example',
		id: 'c1',
		name: 'Rafael Menezes',
		role: 'Decision maker',
		title: 'Head of operations',
	},
	{
		email: 'luiza.campos@northwind.example',
		id: 'c2',
		name: 'Luiza Campos',
		role: 'Economic buyer',
		title: 'CFO',
	},
	{
		email: 'tiago.nunes@northwind.example',
		id: 'c3',
		name: 'Tiago Nunes',
		role: 'Technical evaluator',
		title: 'IT manager',
	},
]

/** The files on the deal, as Related lists them. */
const FILES = [
	{
		at: new Date(2026, 8, 25),
		id: 'f1',
		name: 'Northwind proposal v3.pdf',
		size: '412 KB',
		type: 'PDF',
	},
	{
		at: new Date(2026, 8, 17),
		id: 'f2',
		name: 'Seat ramp model.xlsx',
		size: '38 KB',
		type: 'XLSX',
	},
]

/* ─── Header, situation and path ────────────────────────────────────────── */

/** The deal ID under the title: text and a copy button, no block inside a paragraph. */
function DealId({ record }: { record: Deal }) {
	return (
		<>
			{record.account} · {record.id}{' '}
			<CopyButton
				ariaLabel="Copy deal ID"
				size="xs"
				value={record.id}
			/>
		</>
	)
}

/**
 * The record's identity: back to Deals, the name with its stage beside it,
 * Edit in outline and every other verb in the "…" — the same list the
 * table's row menu opens, decided by the deal's own `can`.
 */
export function RecordHeader({ record = deal }: { record?: Deal }) {
	const [deleting, setDeleting] = useState(false)

	return (
		<>
			<Page.Header
				action={
					<Flex
						align="center"
						gap="sm"
					>
						<Button
							disabledReason={reasonOf(record.can.edit)}
							leftSection={<PencilIcon size={14} />}
							size="sm"
							variant="outline"
						>
							Edit
						</Button>
						<ActionMenu
							actions={dealActions(record, {
								onDelete: () => setDeleting(true),
							}).filter(
								(action) => action.id !== 'open' && action.id !== 'edit',
							)}
							ariaLabel={`Options for ${record.name}`}
						/>
					</Flex>
				}
				back={BACK_TO_DEALS}
				badge={
					<Badge
						size="sm"
						variant="secondary"
					>
						{stageLabel(record.stage)}
					</Badge>
				}
				description={<DealId record={record} />}
				title={record.name}
			/>
			<DeleteDealConfirm
				deal={record}
				onClose={() => setDeleting(false)}
				open={deleting}
			/>
		</>
	)
}

/**
 * The situation before the data: when the deal closes and how far that is.
 * A close date that passed is the exception, so only then is it an alert in
 * the error tone; on track, it is one quiet line.
 */
export function Situation({ record = deal }: { record?: Deal }) {
	const days = daysBetween(TODAY, record.closeDate)

	if (isOverdue(record)) {
		return (
			<Alert variant="destructive">
				<Alert.Icon>
					<TriangleAlertIcon size={16} />
				</Alert.Icon>
				<Alert.Title>
					{plural(-days, {
						one: 'The close date passed # day ago',
						other: 'The close date passed # days ago',
					})}
				</Alert.Title>
				<Alert.Description>
					Move the close date or mark the deal as lost, so the forecast stays
					true.
				</Alert.Description>
			</Alert>
		)
	}

	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="center"
					gap="sm"
				>
					<CalendarDaysIcon size={16} />
					<Typography size="sm">
						Closes{' '}
						<DateText
							format="d MMM yyyy"
							size="inherit"
							value={record.closeDate}
							weight="medium"
						/>{' '}
						·{' '}
						{plural(days, {
							one: '# day left',
							other: '# days left',
							zero: 'closes today',
						})}{' '}
						· next step: call with procurement
					</Typography>
				</Flex>
			</Card.Content>
		</Card>
	)
}

function Highlight({ label, value }: { label: string; value: ReactNode }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="xs"
		>
			<Typography
				size="xs"
				variant="muted"
			>
				{label}
			</Typography>
			<Typography
				component="div"
				size="sm"
				tabular
				weight="semibold"
			>
				{value}
			</Typography>
		</Flex>
	)
}

/** The four fields a seller checks first. The stage is the badge and the Path. */
export function Highlights({ record = deal }: { record?: Deal }) {
	return (
		<Grid
			columns={4}
			gap="md"
		>
			<Highlight
				label="Amount"
				value={
					<MoneyText
						size="inherit"
						value={record.amount}
					/>
				}
			/>
			<Highlight
				label="Close date"
				value={
					<DateText
						destructive={isOverdue(record)}
						format="d MMM yyyy"
						size="inherit"
						value={record.closeDate}
					/>
				}
			/>
			<Highlight
				label="Probability"
				value={
					<NumberText
						size="inherit"
						value={record.probability / 100}
						variant="percent"
					/>
				}
			/>
			<Highlight
				label="Owner"
				value={<Owner name={record.owner} />}
			/>
		</Grid>
	)
}

/**
 * The Path: where the deal is in the pipeline, and the page's one filled
 * action that moves it on — inert with the reason the deal's `can.move`
 * gives when it may not move.
 */
export function Path({ record = deal }: { record?: Deal }) {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="sm"
				>
					<Stepper
						active={stageIndex(record.stage)}
						variant="path"
					>
						{STAGES.map((stage) => (
							<Stepper.Step
								key={stage.id}
								label={stage.label}
							/>
						))}
					</Stepper>
					<Flex justify="end">
						<Button
							disabledReason={reasonOf(record.can.move)}
							leftSection={<CheckIcon size={14} />}
							size="sm"
						>
							Mark stage as complete
						</Button>
					</Flex>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/* ─── Body parts ────────────────────────────────────────────────────────── */

/** A card with a titled header and, when it has one, an action on its right. */
function Section({
	action,
	children,
	title,
}: {
	action?: ReactNode
	children: ReactNode
	title: string
}) {
	return (
		<Card>
			<Card.Header bordered>
				<Flex
					align="center"
					gap="sm"
					justify="between"
				>
					<Card.Title headingLevel={2}>{title}</Card.Title>
					{action}
				</Flex>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

/** A small outline "Add …" for a related collection. */
function AddButton({ label }: { label: string }) {
	return (
		<Button
			leftSection={<PlusIcon size={14} />}
			size="sm"
			variant="outline"
		>
			{label}
		</Button>
	)
}

function DetailsSection({ record = deal }: { record?: Deal }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Section title="About this deal">
				<DescriptionList
					columns={2}
					dividers
					items={[
						{
							label: 'Company',
							value: record.account,
						},
						{
							label: 'Primary contact',
							value: record.contact,
						},
						{
							label: 'Amount',
							value: (
								<MoneyText
									size="inherit"
									value={record.amount}
								/>
							),
						},
						{
							label: 'Expected close',
							value: (
								<DateText
									format="d MMM yyyy"
									size="inherit"
									value={record.closeDate}
								/>
							),
						},
						{
							label: 'Deal type',
							value: 'New business',
						},
						{
							label: 'Lead source',
							value: 'Webinar: logistics 2026',
						},
					]}
				/>
			</Section>
			<Section title="Additional information">
				<DescriptionList
					columns={2}
					dividers
					items={[
						{
							label: 'Next step',
							value: `Call with procurement, week of ${day(new Date('2026-09-29T12:00:00-03:00'))}`,
						},
						{
							label: 'Competitor',
							value: 'Rota Fleet',
						},
						{
							label: 'Description',
							value:
								'120 driver seats on the annual plan, with a 12-month ramp from 60 seats.',
						},
						{
							// A deal that is still open has no loss reason: the
							// absence is normal, so the cell shows "—".
							label: 'Loss reason',
							value: null,
						},
					]}
				/>
			</Section>
		</Flex>
	)
}

/** The deal's contacts: the person pinned on the left, the role as plain text. */
function ContactsCard() {
	return (
		<Section
			action={<AddButton label="Add contact" />}
			title={`Contacts · ${DEAL_COLLECTION_COUNTS.contacts}`}
		>
			<Table
				columns={[
					{
						key: 'name',
						label: 'Name',
						selector: (contact) => (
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
									{contact.name}
								</Typography>
								<Typography
									size="xs"
									truncate
									variant="muted"
								>
									{contact.email}
								</Typography>
							</Flex>
						),
						sticky: 'left',
						width: 240,
					},
					{
						key: 'title',
						label: 'Title',
						width: 160,
					},
					{
						key: 'role',
						label: 'Role on the deal',
						width: 180,
					},
				]}
				density="compact"
				itemKey="id"
				items={CONTACTS}
				layoutWidth={240 + 160 + 180}
				rowName={(contact) => contact.name}
			/>
		</Section>
	)
}

function FileRow({ file }: { file: (typeof FILES)[number] }) {
	return (
		<Flex
			align="center"
			gap="sm"
		>
			<PaperclipIcon size={16} />
			<Flex
				align="stretch"
				direction="column"
				gap="none"
			>
				<Typography
					size="sm"
					weight="medium"
				>
					{file.name}
				</Typography>
				<Typography
					size="xs"
					variant="muted"
				>
					{file.type} · {file.size} ·{' '}
					<DateText
						format="d MMM"
						inheritColor
						size="inherit"
						value={file.at}
					/>
				</Typography>
			</Flex>
		</Flex>
	)
}

function RelatedSection() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<ContactsCard />
			<Section title={`Quotes · ${DEAL_COLLECTION_COUNTS.quotes}`}>
				<EmptyState
					action={<AddButton label="New quote" />}
					bordered="dashed"
					description="A quote sent from this deal appears here, with its status."
					headingLevel={3}
					icon={<FileTextIcon size={20} />}
					size="sm"
					title="No quotes yet"
				/>
			</Section>
			<Section
				action={<AddButton label="Upload file" />}
				title={`Files · ${DEAL_COLLECTION_COUNTS.files}`}
			>
				<List
					divided
					itemKey="id"
					items={FILES}
					renderItem={(file) => <FileRow file={file} />}
				/>
			</Section>
		</Flex>
	)
}

/** The recent history, compact, for a side column or a preview. */
export function RecentActivity({ limit = 4 }: { limit?: number }) {
	return (
		<List
			divided
			itemKey="id"
			items={DEAL_HISTORY.slice(0, limit)}
			renderItem={(item) => (
				<Flex
					align="start"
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
							<DateText
								format="d MMM, HH:mm"
								inheritColor
								size="inherit"
								value={item.at}
							/>{' '}
							· {item.by}
						</Typography>
						<Typography
							size="sm"
							variant="muted"
						>
							{item.detail}
						</Typography>
					</Flex>
				</Flex>
			)}
		/>
	)
}

/* ─── Variants ──────────────────────────────────────────────────────────── */

/** The record page with tabs: every count read from the record, never counted. */
function RecordHome({ record }: { record: Deal }) {
	const [tab, setTab] = useState('details')

	return (
		<>
			<RecordHeader record={record} />
			<Page.Content>
				<Situation record={record} />
				<Highlights record={record} />
				<Path record={record} />
				<Tabs
					justified={false}
					onChange={setTab}
					value={tab}
				>
					<Tabs.List
						ariaLabel="Deal sections"
						justified={false}
					>
						<Tabs.Trigger value="details">Details</Tabs.Trigger>
						<Tabs.Trigger
							count={
								DEAL_COLLECTION_COUNTS.contacts +
								DEAL_COLLECTION_COUNTS.quotes +
								DEAL_COLLECTION_COUNTS.files
							}
							value="related"
						>
							Related
						</Tabs.Trigger>
						<Tabs.Trigger
							count={DEAL_COLLECTION_COUNTS.activities}
							value="activity"
						>
							Activity
						</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="details">
						<DetailsSection record={record} />
					</Tabs.Content>
					<Tabs.Content value="related">
						<RelatedSection />
					</Tabs.Content>
					<Tabs.Content value="activity">
						<Section
							action={
								<Button
									href="#activity"
									size="sm"
									variant="link"
								>
									View all
								</Button>
							}
							title="Activity"
						>
							<RecentActivity limit={DEAL_HISTORY.length} />
						</Section>
					</Tabs.Content>
				</Tabs>
			</Page.Content>
		</>
	)
}

/** The same record with every section stacked, no tabs. */
function NoTabs({ record }: { record: Deal }) {
	return (
		<>
			<RecordHeader record={record} />
			<Page.Content>
				<Situation record={record} />
				<Highlights record={record} />
				<Path record={record} />
				<DetailsSection record={record} />
				<ContactsCard />
				<Section
					action={
						<Button
							href="#activity"
							size="sm"
							variant="link"
						>
							View all
						</Button>
					}
					title={`Activity · ${DEAL_COLLECTION_COUNTS.activities}`}
				>
					<RecentActivity />
				</Section>
			</Page.Content>
		</>
	)
}

/** Note, email, call, task, meeting: icon buttons, each named, with its word under it. */
function QuickActions() {
	const actions = [
		{
			icon: <NotebookIcon size={16} />,
			label: 'Note',
		},
		{
			icon: <MailIcon size={16} />,
			label: 'Email',
		},
		{
			icon: <PhoneIcon size={16} />,
			label: 'Call',
		},
		{
			icon: <ListTodoIcon size={16} />,
			label: 'Task',
		},
		{
			icon: <CalendarPlusIcon size={16} />,
			label: 'Meeting',
		},
	]

	return (
		<Flex
			gap="xs"
			justify="between"
		>
			{actions.map((action) => (
				<Flex
					align="center"
					direction="column"
					gap="xs"
					key={action.label}
				>
					<Button
						ariaLabel={`Log ${action.label.toLowerCase()}`}
						size="icon-md"
						variant="outline"
					>
						{action.icon}
					</Button>
					<Typography
						size="xs"
						variant="muted"
					>
						{action.label}
					</Typography>
				</Flex>
			))}
		</Flex>
	)
}

/** One associated collection in the right column: its count, its Add, its rows. */
function AssociationCard({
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
			<Card.Header>
				<Flex
					align="center"
					justify="between"
				>
					<Card.Title headingLevel={2}>
						{title} · {count}
					</Card.Title>
					<Button
						ariaLabel={`Add ${title.toLowerCase()}`}
						leftSection={<PlusIcon size={14} />}
						size="sm"
						variant="ghost"
					>
						Add
					</Button>
				</Flex>
			</Card.Header>
			<Card.Content>{children}</Card.Content>
		</Card>
	)
}

function ThreeColumn({ record }: { record: Deal }) {
	const [tab, setTab] = useState('overview')

	return (
		<>
			<RecordHeader record={record} />
			<Page.Content>
				<Situation record={record} />
				{/* The highlights and the path run across the page, under the
				    situation, so every value and every stage keeps its whole
				    name instead of sharing the middle column. */}
				<Card>
					<Card.Content>
						<Highlights record={record} />
					</Card.Content>
				</Card>
				<Path record={record} />
				<Grid
					columns={12}
					gap="md"
				>
					<Grid.Item span={3}>
						<Card>
							<Card.Content>
								<Flex
									align="stretch"
									direction="column"
									gap="md"
								>
									<QuickActions />
									<Typography
										component="h2"
										size="sm"
										weight="semibold"
									>
										About this deal
									</Typography>
									<DescriptionList
										items={[
											{
												label: 'Owner',
												value: <Owner name={record.owner} />,
											},
											{
												label: 'Pipeline',
												value: 'Sales pipeline',
											},
											{
												label: 'Deal type',
												value: 'New business',
											},
											{
												label: 'Probability',
												value: (
													<NumberText
														size="inherit"
														value={record.probability / 100}
														variant="percent"
													/>
												),
											},
											{
												label: 'Lead source',
												value: 'Webinar: logistics 2026',
											},
										]}
									/>
								</Flex>
							</Card.Content>
						</Card>
					</Grid.Item>
					<Grid.Item span={6}>
						<Tabs
							justified={false}
							onChange={setTab}
							value={tab}
						>
							<Tabs.List
								ariaLabel="Deal sections"
								justified={false}
							>
								<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
								<Tabs.Trigger
									count={DEAL_COLLECTION_COUNTS.activities}
									value="activities"
								>
									Activities
								</Tabs.Trigger>
							</Tabs.List>
							<Tabs.Content value="overview">
								<Flex
									align="stretch"
									direction="column"
									gap="md"
								>
									<Section
										action={
											<Button
												onClick={() => setTab('activities')}
												size="sm"
												variant="link"
											>
												View all
											</Button>
										}
										title="Recent activity"
									>
										<RecentActivity limit={3} />
									</Section>
								</Flex>
							</Tabs.Content>
							<Tabs.Content value="activities">
								<Card>
									<Card.Content>
										<RecentActivity limit={DEAL_HISTORY.length} />
									</Card.Content>
								</Card>
							</Tabs.Content>
						</Tabs>
					</Grid.Item>
					<Grid.Item span={3}>
						<Flex
							align="stretch"
							direction="column"
							gap="md"
						>
							<AssociationCard
								count={1}
								title="Company"
							>
								<Flex
									align="center"
									gap="sm"
								>
									<Avatar
										alt=""
										size="sm"
										variant="square"
									>
										<Building2Icon size={14} />
									</Avatar>
									<Flex
										align="stretch"
										direction="column"
										gap="none"
									>
										<Typography
											size="sm"
											weight="medium"
										>
											{record.account}
										</Typography>
										<Typography
											size="xs"
											variant="muted"
										>
											northwind.example · São Paulo
										</Typography>
									</Flex>
								</Flex>
							</AssociationCard>
							<AssociationCard
								count={DEAL_COLLECTION_COUNTS.contacts}
								title="Contacts"
							>
								<List
									divided
									itemKey="id"
									items={CONTACTS}
									renderItem={(contact) => (
										<Flex
											align="center"
											gap="sm"
										>
											<Avatar
												alt=""
												size="sm"
											>
												{initialsOf(contact.name)}
											</Avatar>
											<Flex
												align="stretch"
												direction="column"
												gap="none"
											>
												<Typography
													size="sm"
													weight="medium"
												>
													{contact.name}
												</Typography>
												<Typography
													size="xs"
													variant="muted"
												>
													{contact.role}
												</Typography>
											</Flex>
										</Flex>
									)}
								/>
							</AssociationCard>
							<AssociationCard
								count={0}
								title="Tickets"
							>
								<EmptyState
									description="A support ticket linked to this deal appears here."
									icon={<TicketIcon size={18} />}
									size="sm"
									title="No tickets"
								/>
							</AssociationCard>
						</Flex>
					</Grid.Item>
				</Grid>
			</Page.Content>
		</>
	)
}

/** The list that stays behind the preview, as the Deals page draws it. */
function DealsBackdrop() {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<DealsHeader display="table" />
				<Page.Toolbar>
					<StageTabs counts={DEAL_STAGE_COUNTS} />
				</Page.Toolbar>
				<Page.Content>
					<DealsTable
						activeKey={deal.id}
						outcome={{
							data: DEALS,
							refreshing: false,
							retry: () => undefined,
							status: 'success',
						}}
						total={DEAL_STAGE_COUNTS.total}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * The quick look: the list stays, the deal opens in a compact side sheet
 * (TBL-7). One filled action — open the full page — and the "…" beside it.
 */
function PreviewPanel() {
	const [open, setOpen] = useState(true)
	const [deleting, setDeleting] = useState(false)

	return (
		<>
			<DealsBackdrop />
			<Sheet
				onChange={setOpen}
				open={open}
				side="right"
				size="md"
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>{deal.name}</Sheet.Header.Title>
					<Sheet.Header.Description>
						{deal.account} · {stageLabel(deal.stage)}
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<Situation />
						<DescriptionList
							columns={2}
							items={[
								{
									label: 'Amount',
									value: (
										<MoneyText
											size="inherit"
											value={deal.amount}
										/>
									),
								},
								{
									label: 'Close date',
									value: (
										<DateText
											format="d MMM yyyy"
											size="inherit"
											value={deal.closeDate}
										/>
									),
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
									copyable: true,
									label: 'Deal ID',
									value: deal.id,
								},
								{
									label: 'Probability',
									value: (
										<NumberText
											size="inherit"
											value={deal.probability / 100}
											variant="percent"
										/>
									),
								},
							]}
						/>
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
								Recent activity
							</Typography>
							<RecentActivity limit={3} />
						</Flex>
					</Flex>
				</Sheet.Body>
				<Sheet.Footer bordered>
					<Flex
						align="center"
						block
						gap="sm"
						justify="end"
					>
						<ActionMenu
							actions={dealActions(deal, {
								onDelete: () => setDeleting(true),
							}).filter((action) => action.id !== 'open')}
							ariaLabel={`Options for ${deal.name}`}
						/>
						<Button
							href={`#${deal.id}`}
							size="sm"
						>
							Open deal
						</Button>
					</Flex>
				</Sheet.Footer>
			</Sheet>
			<DeleteDealConfirm
				deal={deal}
				onClose={() => setDeleting(false)}
				open={deleting}
			/>
		</>
	)
}

/** The record page's shape while its read is pending. */
function RecordSkeleton() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Card size="sm">
				<Card.Content>
					<Skeleton height="sm" />
				</Card.Content>
			</Card>
			<Grid
				columns={4}
				gap="md"
			>
				{[
					'amount',
					'close',
					'probability',
					'owner',
				].map((key) => (
					<Skeleton
						height="md"
						key={key}
					/>
				))}
			</Grid>
			{[
				'about',
				'more',
			].map((key) => (
				<Card key={key}>
					<Card.Content>
						<Flex
							align="stretch"
							direction="column"
							gap="sm"
						>
							<Skeleton
								height="sm"
								width="md"
							/>
							<Skeleton height="sm" />
							<Skeleton height="sm" />
							<Skeleton
								height="sm"
								width="lg"
							/>
						</Flex>
					</Card.Content>
				</Card>
			))}
		</Flex>
	)
}

/** What each record-page variant's read does. */
const RECORD_READ: Partial<Record<DetailsVariant, MockStatus>> = {
	denied: 'denied',
	loading: 'pending',
	'not-found': 'not_found',
}

const RECORD_REASON: Partial<Record<DetailsVariant, string>> = {
	denied:
		'Your role, Sales rep, sees the deals of the Sales workspace only. This one is in Enterprise.',
	'not-found':
		'This deal does not exist, or it belongs to another organization.',
}

/**
 * The deal page through its read, in UST-10's order: pending draws the page's
 * skeleton; a denial and a missing record keep the way back and say why, with
 * no retry; only a landed read draws the record.
 */
function DealPage({ variant }: { variant: DetailsVariant }) {
	const read = useMockOutcome(
		deal,
		RECORD_READ[variant] ?? 'success',
		RECORD_REASON[variant],
	)

	return (
		<Layout.Content maxWidth="lg">
			<Page width={variant === 'three-column' ? 'full' : 'wide'}>
				{read.status === 'success' ? null : (
					<Page.Header
						back={BACK_TO_DEALS}
						title={
							read.status === 'pending' ? (
								<Skeleton
									height="lg"
									width="md"
								/>
							) : (
								'Deal'
							)
						}
					/>
				)}
				<Loaded
					loadingSection={<RecordSkeleton />}
					notFoundAction={
						<Button
							href="#deals"
							variant="outline"
						>
							Back to deals
						</Button>
					}
					outcome={read}
					size="lg"
				>
					{(record) => {
						if (variant === 'three-column') {
							return <ThreeColumn record={record} />
						}
						if (variant === 'page') {
							return <NoTabs record={record} />
						}
						return <RecordHome record={record} />
					}}
				</Loaded>
			</Page>
		</Layout.Content>
	)
}

export function Details({ variant }: { variant: DetailsVariant }) {
	return (
		<CrmShell
			active="deals"
			// Three columns need the room the rail takes: it folds to icons.
			nav={variant === 'three-column' ? 'sidebar-collapsed' : 'sidebar'}
		>
			{variant === 'preview-panel' ? (
				<PreviewPanel />
			) : (
				<DealPage variant={variant} />
			)}
		</CrmShell>
	)
}
