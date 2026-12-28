import {
	ExternalLinkIcon,
	MailIcon,
	PencilIcon,
	PlusIcon,
	ShieldAlertIcon,
	TerminalIcon,
	Trash2Icon,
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
	Stat,
	Tabs,
	Timeline,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { CustomerDeleteConfirm, initialsOf } from './customers-table'
import {
	CUSTOMER_COLLECTION_COUNTS,
	CUSTOMERS,
	OPEN_PAYMENT,
	PAYMENT_STATUS_COUNTS,
	PAYMENTS,
	type Payment,
	reasonOf,
} from './data'
import { PaymentPreview } from './main-page'
import { type MockStatus, useMockOutcome } from './outcome'
import {
	PaymentStatusLabel,
	PaymentsTable,
	paymentActions,
	RefundConfirm,
} from './payments-table'
import { BackofficeShell } from './shell'

/**
 * - `page`                 — the canonical record page: the situation first,
 *   then sections stacked in one narrow column
 * - `page-horizontal-tabs` — the same page split into tabs, for a record with
 *   several collections of its own (a customer)
 * - `sheet`                — a peek over the list, with the way to the page
 * - `loading`              — the record page while its read is pending
 * - `not-found`            — the id resolves to nothing: the reason and the
 *   way back, no retry
 * - `denied`               — the reader's role may not see the record
 */
export type DetailsVariant =
	| 'page'
	| 'page-horizontal-tabs'
	| 'sheet'
	| 'loading'
	| 'not-found'
	| 'denied'

/** A titled block of the primary column. */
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
		<Card size="sm">
			<Card.Header bordered>
				<Flex
					align="center"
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

/** The identifier, small and copyable, under a record's title. */
function RecordId({ label, value }: { label: string; value: string }) {
	// Text and a button only: the header's description is a paragraph, and a
	// block (Flex) inside it is invalid HTML.
	return (
		<>
			{value}{' '}
			<CopyButton
				ariaLabel={`Copy ${label}`}
				size="xs"
				value={value}
			/>
		</>
	)
}

/** When something happened, written by the formatter. */
function At({ value }: { value: Date }) {
	return (
		<DateText
			format="d MMM yyyy, HH:mm"
			muted
			size="xs"
			value={value}
		/>
	)
}

const payment = OPEN_PAYMENT

/** The way back every payment page shows: one back link, never a trail. */
const BACK_TO_PAYMENTS = {
	href: '#payments',
	label: 'Payments',
}

/** What the payment's page lists, newest first, in words — never event codes. */
const EVENTS = [
	{
		at: new Date(2026, 8, 26, 10, 51),
		id: 'evt_1',
		label: 'Dispute opened by the issuer',
	},
	{
		at: new Date(2026, 8, 25, 16, 40),
		id: 'evt_2',
		label: 'Refund declined: the dispute was already under review',
	},
	{
		at: new Date(2026, 8, 25, 16, 27),
		id: 'evt_3',
		label: 'Payment succeeded',
	},
]

/**
 * The payment's "…" on its own page: the shared list without "View details"
 * (this is the details), with "View in logs" among the reading verbs — the
 * writes and the red refund stay last.
 */
function recordActions(record: Payment, onRefund: () => void) {
	const actions = paymentActions(record, {
		onRefund,
	}).filter((action) => action.id !== 'view')
	const reads = actions.filter(
		(action) => action.id === 'customer' || action.id === 'copy',
	)
	const writes = actions.filter(
		(action) => action.id !== 'customer' && action.id !== 'copy',
	)

	return [
		...reads,
		{
			id: 'logs',
			label: 'View in logs',
			leftSection: <TerminalIcon size={14} />,
			onSelect: () => undefined,
		},
		...writes,
	]
}

/** The dispute's deadline, the date the situation card leads with. */
const EVIDENCE_DUE = new Date(2026, 9, 3)

/** The detail page for a payment: the situation first, then the sections. */
function PaymentRecord({ record }: { record: Payment }) {
	const [refunding, setRefunding] = useState(false)

	return (
		<>
			<Page.Header
				action={
					<Flex
						align="center"
						gap="sm"
					>
						<Button
							leftSection={<MailIcon size={14} />}
							size="sm"
							variant="outline"
						>
							Send receipt
						</Button>
						<ActionMenu
							actions={recordActions(record, () => setRefunding(true))}
							ariaLabel={`Options for ${record.description}`}
						/>
					</Flex>
				}
				back={BACK_TO_PAYMENTS}
				badge={<PaymentStatusLabel status={record.status} />}
				description={
					<RecordId
						label="payment ID"
						value={record.id}
					/>
				}
				title={
					<MoneyText
						size="2xl"
						value={record.amount}
						weight="semibold"
					/>
				}
			/>
			<RefundConfirm
				onClose={() => setRefunding(false)}
				open={refunding}
				payment={record}
			/>
			<Page.Content>
				{/* The situation before the data: what is wrong, by when, and
				    the one filled action of the page. */}
				<Alert variant="warning">
					<Alert.Icon>
						<ShieldAlertIcon size={16} />
					</Alert.Icon>
					<Alert.Title>The customer disputed this payment</Alert.Title>
					<Alert.Description>
						Reason: product not received. Submit evidence by{' '}
						<DateText
							format="d MMM yyyy"
							size="inherit"
							value={EVIDENCE_DUE}
						/>{' '}
						or the funds go back to the customer.
					</Alert.Description>
					<Alert.Action>
						<Button
							disabledReason={reasonOf(record.can.respond)}
							size="sm"
						>
							Respond to dispute
						</Button>
					</Alert.Action>
				</Alert>
				<Section title="Timeline">
					<Timeline compact>
						<Timeline.Item
							meta={<At value={new Date(2026, 8, 26, 10, 51)} />}
							status="error"
							title="Dispute opened: product not received"
						/>
						<Timeline.Item
							meta={<At value={new Date(2026, 8, 25, 16, 40)} />}
							status="error"
							title="Refund attempt declined"
						/>
						<Timeline.Item
							meta={<At value={new Date(2026, 8, 25, 16, 27)} />}
							status="done"
							title="Payment succeeded"
						/>
					</Timeline>
				</Section>
				<Section title="Payment breakdown">
					<DescriptionList
						dividers
						items={[
							{
								label: 'Payment amount',
								value: (
									<MoneyText
										size="inherit"
										value={record.amount}
									/>
								),
							},
							{
								label: 'Acme fee',
								value: (
									<MoneyText
										size="inherit"
										value={-2_625}
									/>
								),
							},
							{
								label: 'Dispute withheld',
								value: (
									<MoneyText
										destructive
										size="inherit"
										value={-record.amount}
									/>
								),
							},
							{
								label: 'Net',
								value: (
									<MoneyText
										size="inherit"
										value={-2_625}
										weight="semibold"
									/>
								),
							},
						]}
						layout="inline"
					/>
				</Section>
				<Section title="Payment method">
					{/* Checks that passed are the normal case: plain text. */}
					<DescriptionList
						columns={2}
						items={[
							{
								label: 'Card',
								value: record.method,
							},
							{
								label: 'Expires',
								value: (
									<DateText
										format="MM/yyyy"
										size="inherit"
										value={new Date(2029, 7, 1)}
									/>
								),
							},
							{
								label: 'Issuer',
								value: 'Issuing bank',
							},
							{
								label: 'Origin',
								value: 'Portugal',
							},
							{
								label: 'CVC check',
								value: 'Passed',
							},
							{
								label: '3-D Secure',
								value: 'Authenticated',
							},
						]}
					/>
				</Section>
				<Section
					action={
						<Button
							href="#logs"
							size="sm"
							variant="link-muted"
						>
							View all
						</Button>
					}
					title="Events"
				>
					<List
						divided
						gap="none"
						itemKey="id"
						items={EVENTS}
						renderItem={(event) => (
							<Flex
								align="center"
								gap="md"
								justify="between"
							>
								<Typography size="sm">{event.label}</Typography>
								<At value={event.at} />
							</Flex>
						)}
					/>
				</Section>
				<Section
					action={
						<Button
							ariaLabel="Edit details"
							size="icon-xs"
							variant="ghost"
						>
							<PencilIcon size={14} />
						</Button>
					}
					title="Details"
				>
					<DescriptionList
						items={[
							{
								label: 'Customer',
								value: (
									<Button
										href="#customer"
										size="sm"
										truncate
										variant="link"
									>
										{record.customer}
									</Button>
								),
							},
							{
								label: 'Created',
								value: (
									<DateText
										format="d MMM yyyy, HH:mm"
										size="inherit"
										value={record.createdAt}
									/>
								),
							},
							{
								label: 'Description',
								value: record.description,
							},
							{
								copyable: true,
								label: 'Statement descriptor',
								value: 'ACME* ORDER 10479',
							},
							{
								label: 'Risk evaluation',
								value: 'Normal',
							},
						]}
					/>
				</Section>
			</Page.Content>
		</>
	)
}

/** The record page's skeleton: the header's shape, then two sections. */
function PaymentSkeleton() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Skeleton
				height="sm"
				width="lg"
			/>
			{[
				'situation',
				'timeline',
			].map((section) => (
				<Card
					key={section}
					size="sm"
				>
					<Card.Content>
						<Flex
							align="stretch"
							direction="column"
							gap="sm"
						>
							<Skeleton
								height="md"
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
	page: 'success',
}

const RECORD_REASON: Partial<Record<DetailsVariant, string>> = {
	denied: 'Your role, Analyst, can see totals but not single payments.',
	'not-found': 'This payment does not exist, or it belongs to another account.',
}

/**
 * The payment page through its read, in UST-10's order: pending draws the
 * page's skeleton; a denial and a missing record keep the way back and say
 * why, with no retry; only a landed read draws the record.
 */
function PaymentPage({ variant }: { variant: DetailsVariant }) {
	const read = useMockOutcome(
		payment,
		RECORD_READ[variant] ?? 'success',
		RECORD_REASON[variant],
	)

	return (
		<Layout.Content maxWidth="lg">
			<Page width="detail">
				{read.status === 'success' ? null : (
					<Page.Header
						back={BACK_TO_PAYMENTS}
						title={
							read.status === 'pending' ? (
								<Skeleton
									height="lg"
									width="md"
								/>
							) : (
								'Payment'
							)
						}
					/>
				)}
				<Loaded
					loadingSection={<PaymentSkeleton />}
					notFoundAction={
						<Button
							href="#payments"
							variant="outline"
						>
							Back to payments
						</Button>
					}
					outcome={read}
					size="lg"
				>
					{(record) => <PaymentRecord record={record} />}
				</Loaded>
			</Page>
		</Layout.Content>
	)
}

const customer = CUSTOMERS[2]

/** The customer's payments, as the record's collection read returns them. */
const CUSTOMER_PAYMENTS = PAYMENTS.filter(
	(item) => item.customer === customer.name,
)

/** A customer has collections of its own, so here the tabs earn their place. */
function CustomerPage() {
	const [deleting, setDeleting] = useState(false)

	return (
		<Layout.Content maxWidth="lg">
			<Page width="detail">
				<Page.Header
					action={
						<Flex
							align="center"
							gap="sm"
						>
							<Button
								disabledReason={reasonOf(customer.can.edit)}
								leftSection={<PencilIcon size={14} />}
								size="sm"
								variant="outline"
							>
								Edit
							</Button>
							<ActionMenu
								actions={[
									{
										id: 'payment',
										label: 'Create payment',
										leftSection: <PlusIcon size={14} />,
										onSelect: () => undefined,
									},
									{
										disabledReason: reasonOf(customer.can.invoice),
										id: 'invoice',
										label: 'Send invoice',
										leftSection: <MailIcon size={14} />,
										onSelect: () => undefined,
									},
									{
										disabledReason: reasonOf(customer.can.delete),
										divided: true,
										id: 'delete',
										label: 'Delete customer',
										leftSection: <Trash2Icon size={14} />,
										onSelect: () => setDeleting(true),
										variant: 'destructive',
									},
								]}
								ariaLabel={`Options for ${customer.name}`}
							/>
						</Flex>
					}
					back={{
						href: '#customers',
						label: 'Customers',
					}}
					badge={
						<Badge
							dot
							size="sm"
							variant="warning"
						>
							1 dispute open
						</Badge>
					}
					description={
						<RecordId
							label="customer ID"
							value={customer.id}
						/>
					}
					icon={
						<Avatar
							alt={customer.name}
							size="sm"
						>
							{initialsOf(customer.name)}
						</Avatar>
					}
					title={customer.name}
				/>
				<CustomerDeleteConfirm
					customer={customer}
					onClose={() => setDeleting(false)}
					open={deleting}
				/>
				<Tabs
					block
					defaultValue="overview"
				>
					{/* The counts come with the customer's read, never from the
					    rows a tab happens to have loaded. */}
					<Tabs.List ariaLabel="Customer sections">
						<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
						<Tabs.Trigger
							count={CUSTOMER_COLLECTION_COUNTS.payments}
							value="payments"
						>
							Payments
						</Tabs.Trigger>
						<Tabs.Trigger
							count={CUSTOMER_COLLECTION_COUNTS.subscriptions}
							value="subscriptions"
						>
							Subscriptions
						</Tabs.Trigger>
						<Tabs.Trigger
							count={CUSTOMER_COLLECTION_COUNTS.invoices}
							value="invoices"
						>
							Invoices
						</Tabs.Trigger>
						<Tabs.Trigger value="events">Events</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="overview">
						<Flex
							align="stretch"
							direction="column"
							gap="md"
						>
							<Grid
								columns={3}
								gap="md"
							>
								<Card size="sm">
									<Card.Content>
										<Stat
											label="Total spent"
											value={
												<MoneyText
													size="inherit"
													value={customer.spent}
													weight="inherit"
												/>
											}
										/>
									</Card.Content>
								</Card>
								<Card size="sm">
									<Card.Content>
										<Stat
											hint="1 disputed"
											label="Payments"
											tone="warning"
											value={
												<NumberText
													size="inherit"
													value={CUSTOMER_COLLECTION_COUNTS.payments}
													weight="inherit"
												/>
											}
										/>
									</Card.Content>
								</Card>
								<Card size="sm">
									<Card.Content>
										<Stat
											label="Customer since"
											value={
												<DateText
													format="MMM yyyy"
													size="inherit"
													value={customer.createdAt}
												/>
											}
										/>
									</Card.Content>
								</Card>
							</Grid>
							<Section
								action={
									<Button
										href="#payments"
										size="sm"
										variant="link-muted"
									>
										View all
									</Button>
								}
								title="Recent payments"
							>
								<PaymentsTable
									columns={[
										'payment',
										'amount',
										'status',
										'actions',
									]}
									items={CUSTOMER_PAYMENTS}
								/>
							</Section>
							<Section title="Details">
								<DescriptionList
									items={[
										{
											copyable: true,
											label: 'Email',
											value: customer.email,
										},
										{
											label: 'Country',
											value: customer.country,
										},
										{
											label: 'Default payment method',
											value: 'Card •••• 5454',
										},
										{
											// Missing, and the reader can complete it: say so
											// and offer it, rather than a bare dash.
											label: 'Tax ID',
											value: (
												<Button
													size="sm"
													variant="link"
												>
													Add tax ID
												</Button>
											),
										},
									]}
									layout="inline"
								/>
							</Section>
						</Flex>
					</Tabs.Content>
				</Tabs>
			</Page>
		</Layout.Content>
	)
}

/**
 * The peek: the record over the list, at the compact width (TBL-7: one
 * column of facts), and the way to its full page.
 */
function PeekSheet() {
	const [open, setOpen] = useState(true)

	return (
		<BackofficeShell active="payments">
			<Layout.Content maxWidth="lg">
				<Page width="full">
					<Page.Header
						description="Every charge on this account, newest first."
						title="Payments"
					/>
					<Page.Content>
						<PaymentsTable
							activeKey={open ? payment.id : undefined}
							items={PAYMENTS}
							onRowClick={() => setOpen(true)}
							total={PAYMENT_STATUS_COUNTS.total}
						/>
					</Page.Content>
				</Page>
			</Layout.Content>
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
					<Sheet.Header.Title>{payment.description}</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body>
					<PaymentPreview
						openLink={false}
						payment={payment}
					/>
				</Sheet.Body>
				<Sheet.Footer bordered>
					<Flex
						align="center"
						justify="end"
					>
						<Button
							href="#payment"
							rightSection={<ExternalLinkIcon size={14} />}
							variant="ghost"
						>
							Open full page
						</Button>
					</Flex>
				</Sheet.Footer>
			</Sheet>
		</BackofficeShell>
	)
}

/**
 * Reading one record in a narrow column: the way back to the list above the
 * title (a back link, the one the whole back office uses), the ID with a copy
 * control, the status beside the title only when it is an exception, the
 * secondary action and a "…" whose items follow the record's verdicts, then
 * the situation before the sections. Tabs appear only where the record owns
 * collections — a customer — and the sheet is a peek that leads to the page.
 */
export function Details({ variant }: { variant: DetailsVariant }) {
	if (variant === 'sheet') {
		return <PeekSheet />
	}

	if (variant === 'page-horizontal-tabs') {
		return (
			<BackofficeShell active="customers">
				<CustomerPage />
			</BackofficeShell>
		)
	}

	return (
		<BackofficeShell active="payments">
			<PaymentPage variant={variant} />
		</BackofficeShell>
	)
}
