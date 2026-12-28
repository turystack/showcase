import {
	BriefcaseIcon,
	CloudOffIcon,
	FileTextIcon,
	ListTodoIcon,
	PlusIcon,
	SearchIcon,
	UploadIcon,
} from '@turystack/react-icons'
import {
	Avatar,
	Button,
	Card,
	Checklist,
	EmptyState,
	Grid,
	Identity,
	Layout,
	List,
	Page,
	Unavailable,
} from '@turystack/react-ui'
import { useState } from 'react'

import { count, money } from './copy'
import {
	DEAL_STAGE_COUNTS,
	DEALS,
	type Deal,
	initialsOf,
	ME,
	ZERO_STAGE_COUNTS,
} from './crm-data'
import { CrmShell } from './crm-shell'
import {
	DEFAULT_DEAL_FILTERS,
	DealFilters,
	type DealFilterValues,
	DealsHeader,
	DealsTable,
	StageTabs,
} from './deals'
import { useMockOutcome } from './outcome'

/**
 * Nothing to show, at the sizes and for the causes it happens — each cause
 * its own words and its own way out (UST-10).
 *
 * - `empty`       — no deal exists yet: the table keeps its columns, the card
 *   says when it fills; New deal stays the header's one filled action
 * - `first-run`   — a workspace created today: the setup checklist first
 * - `in-card`     — one section of a record page has nothing; small, dashed
 * - `no-results`  — a search and filters that matched nothing: tabs at a real
 *   0, the way out is clearing them, never "create"
 * - `fetch-error` — the read failed: the frame stays and the body retries
 * - `denied`      — the reader's role may not see deals: the reason, no retry
 */
export type EmptyStateVariant =
	| 'empty'
	| 'first-run'
	| 'in-card'
	| 'no-results'
	| 'fetch-error'
	| 'denied'

/** The workspace's setup, as the onboarding read returns it. */
const SETUP_STEPS = [
	{
		description: 'Bring in the people you already sell to',
		done: true,
		id: 'import',
		label: 'Import your contacts',
	},
	{
		action: (
			<Button
				size="sm"
				variant="outline"
			>
				Connect
			</Button>
		),
		description: 'Emails you send and receive are logged on the record',
		done: false,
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
		description: 'Deals can be assigned once they have an account',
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
				Customise
			</Button>
		),
		description: 'Match the stages to how your team sells',
		done: false,
		id: 'pipeline',
		label: 'Set up your pipeline stages',
	},
	{
		action: (
			<Button
				size="sm"
				variant="outline"
			>
				Connect
			</Button>
		),
		description: 'Put meetings on deals automatically',
		done: false,
		id: 'calendar',
		label: 'Connect your calendar',
	},
]

/**
 * First use: the table keeps its columns, so the reader sees what will be
 * there; the card says when it fills and offers the other way in. Creating
 * stays the header's one filled action.
 */
function NoDeals() {
	const read = useMockOutcome<Deal[]>([], 'empty')

	return (
		<Page width="full">
			<DealsHeader display="table" />
			<Page.Content>
				<DealsTable
					emptySection={
						<EmptyState
							action={
								<Button
									leftSection={<UploadIcon size={14} />}
									size="sm"
									variant="outline"
								>
									Import from a spreadsheet
								</Button>
							}
							description="A deal appears here when you create one, import a pipeline, or convert a lead."
							headingLevel={2}
							icon={<BriefcaseIcon size={28} />}
							title="No deals yet"
						/>
					}
					outcome={read}
				/>
			</Page.Content>
		</Page>
	)
}

/** A workspace created today: the checklist, and an empty task block. */
function FirstRun() {
	return (
		<Page width="full">
			<Page.Header
				action={
					<Button
						leftSection={<PlusIcon size={14} />}
						size="sm"
					>
						New deal
					</Button>
				}
				description="Acme Logistics was created today. Five steps and your team can start selling."
				title={`Welcome to Acme, ${ME.name.split(' ')[0]}`}
			/>
			<Page.Content>
				<Grid
					columns={3}
					gap="md"
				>
					<Grid.Item span={2}>
						<Card>
							<Card.Content>
								<Checklist
									items={SETUP_STEPS}
									title="Set up your workspace"
								/>
							</Card.Content>
						</Card>
					</Grid.Item>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>My tasks</Card.Title>
						</Card.Header>
						<Card.Content>
							<EmptyState
								bordered="dashed"
								description="Tasks you create or are assigned appear here."
								headingLevel={3}
								icon={<ListTodoIcon size={20} />}
								size="sm"
								title="Nothing due"
							/>
						</Card.Content>
					</Card>
				</Grid>
			</Page.Content>
		</Page>
	)
}

const CONTACTS = [
	{
		name: 'Helena Prado',
		title: 'Fleet manager',
	},
	{
		name: 'Caio Martins',
		title: 'CFO',
	},
]

/**
 * The company's collection counts, as its record read publishes them; the
 * card titles print them, never the rows a card happened to load.
 */
const COMPANY_COLLECTION_COUNTS = {
	contacts: 2,
	files: 0,
	openDeals: 0,
	quotes: 0,
}

/** A company with contacts but nothing else yet: each empty block on its own. */
function InCard() {
	return (
		<Page width="wide">
			<Page.Header
				back={{
					href: '#companies',
					label: 'Companies',
				}}
				description="Tourism · Rio de Janeiro · customer since 2024"
				title="Globex Tours"
			/>
			<Page.Content>
				<Grid
					columns={2}
					gap="md"
				>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>
								{`Contacts · ${count(COMPANY_COLLECTION_COUNTS.contacts)}`}
							</Card.Title>
						</Card.Header>
						<Card.Content>
							<List
								divided
								itemKey="name"
								items={CONTACTS}
								renderItem={(contact) => (
									<Identity
										description={contact.title}
										media={
											<Avatar
												alt=""
												size="sm"
											>
												{initialsOf(contact.name)}
											</Avatar>
										}
										size="sm"
										title={contact.name}
										variant="compact"
									/>
								)}
							/>
						</Card.Content>
					</Card>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>
								{`Open deals · ${count(COMPANY_COLLECTION_COUNTS.openDeals)}`}
							</Card.Title>
						</Card.Header>
						<Card.Content>
							<EmptyState
								action={
									<Button
										leftSection={<PlusIcon size={14} />}
										size="sm"
										variant="outline"
									>
										New deal
									</Button>
								}
								bordered="dashed"
								description="The last one was won in August. A new deal for Globex appears here."
								headingLevel={3}
								size="sm"
								title="No open deals"
							/>
						</Card.Content>
					</Card>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>
								{`Quotes · ${count(COMPANY_COLLECTION_COUNTS.quotes)}`}
							</Card.Title>
						</Card.Header>
						<Card.Content>
							<EmptyState
								bordered="dashed"
								description="Quotes sent from Globex deals appear here."
								headingLevel={3}
								icon={<FileTextIcon size={20} />}
								size="sm"
								title="No quotes sent"
							/>
						</Card.Content>
					</Card>
					<Card>
						<Card.Header bordered>
							<Card.Title headingLevel={2}>
								{`Files · ${count(COMPANY_COLLECTION_COUNTS.files)}`}
							</Card.Title>
						</Card.Header>
						<Card.Content>
							<EmptyState
								bordered="dashed"
								description="Contracts and proposals you attach appear here."
								headingLevel={3}
								size="sm"
								title="No files"
							/>
						</Card.Content>
					</Card>
				</Grid>
			</Page.Content>
		</Page>
	)
}

const NO_MATCH_FILTERS: DealFilterValues = {
	amount: `Over ${money(50_000_000)}`,
	owner: 'Alice Ramos',
	query: 'fleet',
}

/** Filtered to nothing: the way out is the filters, never "create". */
function NoResults() {
	const read = useMockOutcome<Deal[]>([], 'empty')
	const [filters, setFilters] = useState(NO_MATCH_FILTERS)
	const clear = () =>
		setFilters({
			query: '',
		})

	return (
		<Page width="full">
			<DealsHeader display="table" />
			<Page.Toolbar>
				<StageTabs counts={ZERO_STAGE_COUNTS} />
				<DealFilters
					onChange={setFilters}
					value={filters}
				/>
			</Page.Toolbar>
			<Page.Content>
				<DealsTable
					emptySection={
						<EmptyState
							action={
								<Button
									onClick={clear}
									size="sm"
									variant="outline"
								>
									Clear filters
								</Button>
							}
							description={
								filters.query
									? `Nothing matches “${filters.query}” with these filters. Clear them to see every deal.`
									: 'Adjust or clear the filters to see every deal.'
							}
							headingLevel={2}
							icon={<SearchIcon size={24} />}
							title="No deals found"
						/>
					}
					outcome={read}
				/>
			</Page.Content>
		</Page>
	)
}

/**
 * The read failed. The table keeps its header, the tabs work without
 * numbers, and the body offers the retry — the only one of these cards that
 * does, because only a failure can pass.
 */
function FetchError() {
	const read = useMockOutcome(DEALS, 'error')
	const [filters, setFilters] = useState(DEFAULT_DEAL_FILTERS)

	return (
		<Page width="full">
			<DealsHeader display="table" />
			<Page.Toolbar>
				<StageTabs />
				<DealFilters
					onChange={setFilters}
					value={filters}
				/>
			</Page.Toolbar>
			<Page.Content>
				<DealsTable
					errorSection={
						<EmptyState
							action={
								<Button
									onClick={read.retry}
									size="sm"
									variant="outline"
								>
									Try again
								</Button>
							}
							description="The request took too long. Nothing was changed."
							headingLevel={2}
							icon={<CloudOffIcon size={24} />}
							title="Deals could not be loaded"
						/>
					}
					outcome={read}
					total={
						read.status === 'success' ? DEAL_STAGE_COUNTS.total : undefined
					}
				/>
			</Page.Content>
		</Page>
	)
}

const DENIED_REASON =
	'Your role, Read only, sees reports but not single deals. An administrator can change your role.'

/**
 * Denied: the list exists, this role may not read it. The card names what is
 * missing and who grants it — never a retry, never a glimpse of the rows.
 */
function Denied() {
	const read = useMockOutcome(DEALS, 'denied', DENIED_REASON)

	return (
		<Page width="full">
			<DealsHeader
				display="table"
				lockReason="Your role, Read only, cannot create deals."
			/>
			<Page.Content>
				<DealsTable
					deniedSection={
						<Unavailable
							action={
								<Button
									size="sm"
									variant="outline"
								>
									Request access
								</Button>
							}
							headingLevel={2}
							reason={DENIED_REASON}
							title="You don't have access to deals"
							variant="plain"
						/>
					}
					outcome={read}
				/>
			</Page.Content>
		</Page>
	)
}

export function EmptyStates({ variant }: { variant: EmptyStateVariant }) {
	return (
		<CrmShell
			active={
				variant === 'first-run'
					? 'home'
					: variant === 'in-card'
						? 'companies'
						: 'deals'
			}
		>
			<Layout.Content maxWidth="lg">
				{variant === 'empty' && <NoDeals />}
				{variant === 'first-run' && <FirstRun />}
				{variant === 'in-card' && <InCard />}
				{variant === 'no-results' && <NoResults />}
				{variant === 'fetch-error' && <FetchError />}
				{variant === 'denied' && <Denied />}
			</Layout.Content>
		</CrmShell>
	)
}
