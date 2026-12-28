import {
	CloudOffIcon,
	PlusIcon,
	RepeatIcon,
	SearchIcon,
	UploadIcon,
	UserPlusIcon,
	UsersIcon,
} from '@turystack/react-icons'
import {
	Button,
	Card,
	Checklist,
	DescriptionList,
	EmptyState,
	FilterBar,
	FilterChip,
	Flex,
	Grid,
	Layout,
	MoneyText,
	Page,
	Unavailable,
} from '@turystack/react-ui'
import { useState } from 'react'

import { money } from './copy'
import { CustomersTable } from './customers-table'
import { CUSTOMERS, PAYMENTS } from './data'
import { useMockOutcome } from './outcome'
import { PaymentsTable } from './payments-table'
import { BackofficeShell, DocsLink } from './shell'

/**
 * - `first-run`  — a new account: the setup checklist, before any data
 * - `empty`      — a collection with nothing in it yet, columns kept
 * - `no-results` — filters that matched nothing
 * - `section`    — one empty block inside a page that has content
 * - `error`      — the read failed, and how to try again
 * - `denied`     — the reader may not see the list: the reason, no retry
 *
 * Four different facts — nothing here, nothing matches, could not read, may
 * not see — so four different cards, each in the frame of its table.
 */
export type EmptyStateVariant =
	| 'first-run'
	| 'empty'
	| 'no-results'
	| 'section'
	| 'error'
	| 'denied'

/** A new account's home: the steps before anything else is worth showing. */
function FirstRun() {
	const [dismissed, setDismissed] = useState(false)

	return (
		<Layout.Content maxWidth="md">
			<Page width="full">
				<Page.Header
					description="A few steps and you can take your first real payment."
					title="Welcome to Acme, Alice"
				/>
				<Page.Content>
					{!dismissed && (
						<Card size="sm">
							<Card.Content>
								<Checklist
									collapsible
									items={[
										{
											done: true,
											id: 'email',
											label: 'Verify your email',
										},
										{
											done: true,
											id: 'business',
											label: 'Add your business details',
										},
										{
											action: <Button size="sm">Add bank account</Button>,
											description:
												'Where your payouts arrive, two days after each sale.',
											done: false,
											id: 'bank',
											label: 'Add a bank account',
										},
										{
											action: (
												<Button
													size="sm"
													variant="outline"
												>
													Invite teammates
												</Button>
											),
											description: 'Give support and finance their own logins.',
											done: false,
											id: 'team',
											label: 'Invite your team',
										},
										{
											action: (
												<Button
													size="sm"
													variant="outline"
												>
													Create test payment
												</Button>
											),
											description: 'Try the whole flow in the sandbox first.',
											done: false,
											id: 'test',
											label: 'Make a test payment',
										},
									]}
									onDismiss={() => setDismissed(true)}
									title="Set up your account"
								/>
							</Card.Content>
						</Card>
					)}
					<Grid
						columns={2}
						gap="md"
					>
						<EmptyState
							bordered="dashed"
							description="Figures appear after your first payment."
							headingLevel={2}
							size="sm"
							title="No volume yet"
						/>
						<EmptyState
							bordered="dashed"
							description="Your first payout is scheduled after your first sale."
							headingLevel={2}
							size="sm"
							title="No payouts yet"
						/>
					</Grid>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** The list's header, the same in every state of the list below it. */
function PaymentsHeader() {
	return (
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
}

/**
 * First use: the table keeps its columns, so the reader sees what will be
 * there; the card says when it fills and offers the other way in. Creating
 * stays the header's one primary action.
 */
function Empty() {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<Page.Header
					action={
						<Button
							leftSection={<UserPlusIcon size={14} />}
							size="sm"
						>
							Create customer
						</Button>
					}
					description="People and companies you charge or invoice."
					title="Customers"
				/>
				<Page.Content>
					<CustomersTable
						emptySection={
							<EmptyState
								action={
									<Button
										leftSection={<UploadIcon size={14} />}
										size="sm"
										variant="outline"
									>
										Import customers
									</Button>
								}
								description="A customer appears here when you create one, import a list, or someone pays at checkout."
								headingLevel={2}
								icon={<UsersIcon size={28} />}
								title="No customers yet"
							/>
						}
						items={[]}
						total={0}
					/>
					<Flex justify="center">
						<DocsLink>Read how customers work</DocsLink>
					</Flex>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** Filtered to nothing: the way out is the filters, never "create". */
function NoResults() {
	const [amount, setAmount] = useState<string | undefined>(
		`Over ${money(5_000_000)}`,
	)
	const [method, setMethod] = useState<string | undefined>('Pix')

	const clear = () => {
		setAmount(undefined)
		setMethod(undefined)
	}

	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<PaymentsHeader />
				<Page.Toolbar>
					<FilterBar onClear={clear}>
						<FilterChip label="Date" />
						<FilterChip
							label="Amount"
							onRemove={() => setAmount(undefined)}
							value={amount}
						/>
						<FilterChip
							label="Payment method"
							onRemove={() => setMethod(undefined)}
							value={method}
						/>
						<FilterChip label="Customer" />
					</FilterBar>
				</Page.Toolbar>
				<Page.Content>
					<PaymentsTable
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
								description="Adjust or clear the filters to see every payment."
								headingLevel={2}
								icon={<SearchIcon size={24} />}
								title="No payments found"
							/>
						}
						items={[]}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** One block of a page has nothing; the rest of the page does. */
function Section() {
	const customer = CUSTOMERS[0]

	return (
		<Layout.Content maxWidth="lg">
			<Page width="wide">
				<Page.Header
					back={{
						href: '#customers',
						label: 'Customers',
					}}
					description={customer.email}
					title={customer.name}
				/>
				<Page.Content>
					<Grid
						columns={3}
						gap="lg"
					>
						<Grid.Item span={2}>
							<Flex
								align="stretch"
								direction="column"
								gap="md"
							>
								<Card size="sm">
									<Card.Header bordered>
										<Card.Title headingLevel={2}>Subscriptions</Card.Title>
									</Card.Header>
									<Card.Content>
										<EmptyState
											action={
												<Button
													leftSection={<RepeatIcon size={14} />}
													size="sm"
													variant="outline"
												>
													Create subscription
												</Button>
											}
											bordered="dashed"
											description="Charge this customer on a schedule."
											headingLevel={3}
											size="sm"
											title="No subscriptions"
										/>
									</Card.Content>
								</Card>
								<Card size="sm">
									<Card.Header bordered>
										<Card.Title headingLevel={2}>Invoices</Card.Title>
									</Card.Header>
									<Card.Content>
										<EmptyState
											bordered="dashed"
											description="Invoices you send this customer appear here."
											headingLevel={3}
											size="sm"
											title="No invoices"
										/>
									</Card.Content>
								</Card>
							</Flex>
						</Grid.Item>
						<Card size="sm">
							<Card.Header bordered>
								<Card.Title headingLevel={2}>Details</Card.Title>
							</Card.Header>
							<Card.Content>
								<DescriptionList
									items={[
										{
											copyable: true,
											label: 'Customer ID',
											value: customer.id,
										},
										{
											label: 'Email',
											value: customer.email,
										},
										{
											label: 'Total spent',
											value: (
												<MoneyText
													size="sm"
													value={customer.spent}
												/>
											),
										},
									]}
								/>
							</Card.Content>
						</Card>
					</Grid>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * The read failed. The table keeps its header, so the reader still knows
 * which page this is; the body says what went wrong and offers the retry —
 * the only one of these cards that does, because only a failure can pass.
 */
function Failed() {
	const read = useMockOutcome(PAYMENTS, 'error')

	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<PaymentsHeader />
				<Page.Content>
					<PaymentsTable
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
								title="Payments could not be loaded"
							/>
						}
						outcome={read}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * Denied: the list exists, this role may not read it. The card names the
 * permission that is missing and who grants it — never a retry, never a
 * glimpse of the rows.
 */
function Denied() {
	const read = useMockOutcome(
		PAYMENTS,
		'denied',
		'Your role, Analyst, sees reports but not single payments.',
	)

	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<PaymentsHeader />
				<Page.Content>
					<PaymentsTable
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
								reason="Your role, Analyst, sees reports but not single payments. An administrator can change your role."
								title="You don't have access to payments"
								variant="plain"
							/>
						}
						outcome={read}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * Empty states: a title that says what is missing, a line on when it fills,
 * an action that echoes the title and never "Get started". A first run gets
 * the setup checklist; a filtered list offers the filters back, not a create
 * button; an empty section inside a page is a dashed box; a failed read keeps
 * the table and offers a retry; a denied one says why and offers no retry.
 */
export function EmptyStates({ variant }: { variant: EmptyStateVariant }) {
	return (
		<BackofficeShell
			active={
				variant === 'first-run'
					? 'home'
					: variant === 'empty' || variant === 'section'
						? 'customers'
						: 'payments'
			}
		>
			{variant === 'first-run' && <FirstRun />}
			{variant === 'empty' && <Empty />}
			{variant === 'no-results' && <NoResults />}
			{variant === 'section' && <Section />}
			{variant === 'error' && <Failed />}
			{variant === 'denied' && <Denied />}
		</BackofficeShell>
	)
}
