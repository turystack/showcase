import {
	CreditCardIcon,
	DownloadIcon,
	MailIcon,
	RotateCcwIcon,
	ShieldAlertIcon,
	UserRoundIcon,
} from '@turystack/react-icons'
import {
	Avatar,
	Badge,
	Button,
	Card,
	CodeBlock,
	CopyButton,
	DateText,
	DescriptionList,
	EmptyState,
	FilterBar,
	FilterChip,
	Flex,
	Layout,
	MoneyText,
	NumberText,
	Page,
	Table,
	type TableColumns,
	Tabs,
	Timeline,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { OPEN_PAYMENT } from './data'
import { BackofficeShell } from './shell'

/**
 * - `timeline`       — the history of one record, newest first
 * - `log`            — every API request, filterable, with the payload beside it
 * - `log-no-results` — the log under filters that match no request
 */
export type ActivityVariant = 'timeline' | 'log' | 'log-no-results'

type LogEntry = {
	at: Date
	duration: number // milliseconds
	id: string
	method: 'GET' | 'POST' | 'DELETE'
	path: string
	source: string
	status: number
}

const LOGS: LogEntry[] = [
	{
		at: new Date(2026, 8, 26, 10, 52, 14),
		duration: 412,
		id: 'req_8mQ2vX7cLp0Rz1',
		method: 'POST',
		path: '/v1/payments',
		source: 'Checkout web',
		status: 200,
	},
	{
		at: new Date(2026, 8, 26, 10, 51, 58),
		duration: 1_204,
		id: 'req_4kN9tB2wHs6Yd3',
		method: 'POST',
		path: '/v1/refunds',
		source: 'Dashboard',
		status: 402,
	},
	{
		at: new Date(2026, 8, 26, 10, 51, 40),
		duration: 88,
		id: 'req_1pV5rM8qJx2Fe7',
		method: 'GET',
		path: '/v1/customers/cus_S2hK7cDf4Gj8Rv',
		source: 'Back office',
		status: 200,
	},
	{
		at: new Date(2026, 8, 26, 10, 50, 3),
		duration: 30_000,
		id: 'req_7wD3yK6nGt9Uc4',
		method: 'POST',
		path: '/v1/webhook_endpoints/we_1Q2/test',
		source: 'Dashboard',
		status: 503,
	},
	{
		at: new Date(2026, 8, 26, 10, 48, 27),
		duration: 97,
		id: 'req_2sF8uL4bNq1Wa5',
		method: 'POST',
		path: '/v1/payments',
		source: 'Checkout web',
		status: 400,
	},
	{
		at: new Date(2026, 8, 26, 10, 46, 11),
		duration: 64,
		id: 'req_9hT1eP7vCz3Kb8',
		method: 'DELETE',
		path: '/v1/subscriptions/sub_1Qk',
		source: 'Back office',
		status: 200,
	},
	{
		at: new Date(2026, 8, 26, 10, 44, 55),
		duration: 355,
		id: 'req_5cJ6gR2mYw8Lh0',
		method: 'POST',
		path: '/v1/payments',
		source: 'Public API',
		status: 200,
	},
	{
		at: new Date(2026, 8, 26, 10, 42, 9),
		duration: 71,
		id: 'req_3aX4dS9kVe5Pn2',
		method: 'GET',
		path: '/v1/balance',
		source: 'Back office',
		status: 200,
	},
]

/** Only a failure is an exception worth a badge: 5xx ours, 4xx the caller's. */
function statusTone(status: number): 'destructive' | 'warning' | undefined {
	if (status >= 500) {
		return 'destructive'
	}

	if (status >= 400) {
		return 'warning'
	}

	return undefined
}

const STATUS_TEXT: Record<number, string> = {
	200: 'OK',
	400: 'Bad request',
	402: 'Request failed',
	503: 'Unavailable',
}

/**
 * A response's status: a success is plain text — the normal case of a log —
 * and a failure a Badge in its temperature, so the column scans for errors.
 */
function ResponseStatus({ status }: { status: number }) {
	const tone = statusTone(status)
	const text = `${status} ${STATUS_TEXT[status]}`

	if (!tone) {
		return (
			<Typography
				noWrap
				size="sm"
				variant="muted"
			>
				{text}
			</Typography>
		)
	}

	return (
		<Badge
			dot
			size="sm"
			variant={tone}
		>
			{text}
		</Badge>
	)
}

/** The log widths summed: below it the log scrolls sideways, never crushed. */
const LOG_LAYOUT_WIDTH = 320 + 150 + 130 + 90

const LOG_COLUMNS: TableColumns<LogEntry> = [
	{
		key: 'request',
		label: 'Request',
		selector: (row) => (
			<Flex
				align="center"
				gap="xs"
			>
				<Typography
					noWrap
					size="xs"
					variant="muted"
					weight="semibold"
				>
					{row.method}
				</Typography>
				<Typography
					size="sm"
					truncate
				>
					{row.path}
				</Typography>
			</Flex>
		),
		// The request names the row: it stays while the rest scrolls.
		sticky: 'left',
		width: 320,
	},
	{
		key: 'status',
		label: 'Status',
		selector: (row) => <ResponseStatus status={row.status} />,
		width: 150,
	},
	{
		key: 'source',
		label: 'Source',
		selector: (row) => (
			<Typography
				noWrap
				size="sm"
				variant="muted"
			>
				{row.source}
			</Typography>
		),
		width: 130,
	},
	{
		align: 'right',
		key: 'at',
		label: 'Time',
		selector: (row) => (
			<DateText
				format="HH:mm:ss"
				muted
				size="sm"
				value={row.at}
			/>
		),
		width: 90,
	},
]

const REQUEST_BODY = {
	amount: 74_990,
	currency: 'brl',
	payment: 'py_3QxL2wP8hJvKYlo45',
	reason: 'requested_by_customer',
}

const RESPONSE_BODY = {
	error: {
		code: 'charge_disputed',
		doc_url: 'https://docs.acme.example/errors#charge_disputed',
		message:
			'This payment has an open dispute and cannot be refunded until the dispute is closed.',
		payment: 'py_3QxL2wP8hJvKYlo45',
		type: 'invalid_request_error',
	},
}

/** The right-hand pane: one request, its metadata, and both bodies. */
function Inspector({ entry }: { entry: LogEntry }) {
	return (
		<Card size="sm">
			<Card.Header bordered>
				<Flex
					align="stretch"
					direction="column"
					gap="xs"
				>
					<Flex
						align="center"
						gap="sm"
					>
						<ResponseStatus status={entry.status} />
						<Card.Title headingLevel={2}>
							{entry.method} {entry.path}
						</Card.Title>
					</Flex>
					<Flex
						align="center"
						gap="xs"
					>
						<Typography
							size="xs"
							variant="muted"
						>
							{entry.id}
						</Typography>
						<CopyButton
							size="xs"
							value={entry.id}
						/>
					</Flex>
				</Flex>
			</Card.Header>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<DescriptionList
						columns={2}
						items={[
							{
								label: 'Time',
								value: (
									<DateText
										format="d MMM yyyy, HH:mm:ss"
										size="inherit"
										value={entry.at}
									/>
								),
							},
							{
								label: 'Duration',
								value: (
									<NumberText
										size="inherit"
										unit="ms"
										value={entry.duration}
									/>
								),
							},
							{
								label: 'Source',
								value: entry.source,
							},
							{
								label: 'IP address',
								value: '177.92.14.201',
							},
							{
								label: 'API version',
								value: '2026-08-01',
							},
							{
								copyable: true,
								label: 'Idempotency key',
								value: 'rf-10479-01',
							},
						]}
					/>
					<Tabs
						block
						defaultValue="response"
					>
						<Tabs.List ariaLabel="Request and response bodies">
							<Tabs.Trigger value="response">Response body</Tabs.Trigger>
							<Tabs.Trigger value="request">Request body</Tabs.Trigger>
						</Tabs.List>
						<Tabs.Content value="response">
							<CodeBlock
								lineNumbers
								maxHeight="md"
								value={RESPONSE_BODY}
								wrap
							/>
						</Tabs.Content>
						<Tabs.Content value="request">
							<CodeBlock
								lineNumbers
								maxHeight="md"
								value={REQUEST_BODY}
							/>
						</Tabs.Content>
					</Tabs>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/**
 * The rows the applied chips let through — the table reads exactly what the
 * toolbar says, so a "Status: Failed" chip never sits over a 200.
 */
function matching(
	entries: LogEntry[],
	filters: {
		endpoint?: string
		method?: string
		status?: string
	},
): LogEntry[] {
	return entries.filter(
		(entry) =>
			(filters.status !== 'Failed' || entry.status >= 400) &&
			(filters.method === undefined || entry.method === filters.method) &&
			(filters.endpoint === undefined ||
				entry.path.startsWith(filters.endpoint)),
	)
}

/** Requests in a compact table, the selected one opened in the inspector. */
function RequestLog({ empty }: { empty: boolean }) {
	const [openId, setOpenId] = useState(LOGS[1].id)
	const [status, setStatus] = useState<string | undefined>(
		empty ? undefined : 'Failed',
	)
	const [endpoint, setEndpoint] = useState<string | undefined>(
		empty ? '/v1/payouts' : undefined,
	)
	const [method, setMethod] = useState<string | undefined>(
		empty ? 'DELETE' : undefined,
	)
	const rows = matching(LOGS, {
		endpoint,
		method,
		status,
	})
	const open = rows.find((entry) => entry.id === openId) ?? rows[0]
	const clear = () => {
		setStatus(undefined)
		setEndpoint(undefined)
		setMethod(undefined)
	}

	return (
		<>
			<Layout.Content span={3}>
				<Page width="full">
					<Page.Header
						action={
							<Button
								leftSection={<DownloadIcon size={14} />}
								size="sm"
								variant="outline"
							>
								Export
							</Button>
						}
						description="Every request made with this account's keys."
						title="Logs"
					/>
					<Page.Toolbar>
						<FilterBar onClear={clear}>
							<FilterChip
								label="Status"
								onRemove={() => setStatus(undefined)}
								value={status}
							/>
							<FilterChip
								label="Method"
								onRemove={() => setMethod(undefined)}
								value={method}
							/>
							<FilterChip
								label="Endpoint"
								onRemove={() => setEndpoint(undefined)}
								value={endpoint}
							/>
							<FilterChip label="Source" />
							<FilterChip
								label="Date"
								value="Today"
							/>
						</FilterBar>
					</Page.Toolbar>
					<Page.Content>
						<Table
							activeKey={open?.id}
							columns={LOG_COLUMNS}
							density="compact"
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
									description="No request today matches these filters."
									title="No requests found"
								/>
							}
							itemKey="id"
							items={rows}
							layoutWidth={LOG_LAYOUT_WIDTH}
							onRowClick={(row) => setOpenId(row.id)}
							pagination={{
								hasNextPage: true,
								mode: 'cursor',
								rowsPerPage: 20,
							}}
						/>
					</Page.Content>
				</Page>
			</Layout.Content>
			<Layout.Content
				bg="muted"
				span={2}
			>
				{open === undefined ? (
					<EmptyState
						bordered="dashed"
						description="Pick a request in the log to see its bodies."
						size="sm"
						title="No request open"
					/>
				) : (
					<Inspector entry={open} />
				)}
			</Layout.Content>
		</>
	)
}

/** When an entry happened, written by the formatter, and who did it. */
function Meta({ at, by }: { at: Date; by?: ReactNode }) {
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
			{by && (
				<Typography
					size="xs"
					variant="muted"
				>
					· {by}
				</Typography>
			)}
		</Flex>
	)
}

/** One payment's life, newest first; each entry says who and what. */
function RecordTimeline() {
	return (
		<Layout.Content maxWidth="md">
			<Page width="detail">
				<Page.Header
					back={{
						href: '#payment',
						label: OPEN_PAYMENT.description,
					}}
					description={`${OPEN_PAYMENT.customer}\u00a0· ${OPEN_PAYMENT.id}`}
					title="Activity"
				/>
				<Page.Content>
					<Card size="sm">
						<Card.Content>
							<Timeline>
								<Timeline.Item
									icon={<ShieldAlertIcon size={14} />}
									meta={
										<Meta
											at={new Date(2026, 8, 26, 10, 51)}
											by="by the issuer"
										/>
									}
									status="error"
									title="Dispute opened: product not received"
								>
									<Flex
										align="start"
										direction="column"
										gap="sm"
									>
										<Typography
											size="sm"
											variant="muted"
										>
											<MoneyText
												currency="brl"
												size="inherit"
												value={OPEN_PAYMENT.amount}
											/>{' '}
											withheld until the dispute closes. Evidence is due{' '}
											<DateText
												format="d MMM"
												size="inherit"
												value={new Date(2026, 9, 3)}
											/>
											.
										</Typography>
										<Button
											size="sm"
											variant="outline"
										>
											Submit evidence
										</Button>
									</Flex>
								</Timeline.Item>
								<Timeline.Item
									icon={<RotateCcwIcon size={14} />}
									meta={
										<Meta
											at={new Date(2026, 8, 25, 16, 40)}
											by="Alice Ramos"
										/>
									}
									status="error"
									title="Refund attempt declined"
								>
									<Typography
										size="sm"
										variant="muted"
									>
										The payment was already under review by the issuer.
									</Typography>
								</Timeline.Item>
								<Timeline.Item
									icon={<MailIcon size={14} />}
									meta={
										<Meta
											at={new Date(2026, 8, 25, 16, 28)}
											by="automatic"
										/>
									}
									status="done"
									title="Receipt sent to lucas.ferreira@example.com"
								/>
								<Timeline.Item
									icon={<CreditCardIcon size={14} />}
									meta={<Meta at={new Date(2026, 8, 25, 16, 27)} />}
									status="done"
									title="Payment succeeded"
								>
									<Flex
										align="center"
										gap="xs"
									>
										<Typography
											size="sm"
											variant="muted"
										>
											{OPEN_PAYMENT.method}&nbsp;· 3-D Secure passed
										</Typography>
									</Flex>
								</Timeline.Item>
								<Timeline.Item
									icon={<UserRoundIcon size={14} />}
									meta={<Meta at={new Date(2026, 8, 25, 16, 26)} />}
									status="done"
									title="Customer created from checkout"
								>
									<Flex
										align="center"
										gap="xs"
									>
										<Avatar
											alt="Lucas Ferreira"
											size="sm"
										>
											LF
										</Avatar>
										<Typography
											size="sm"
											variant="muted"
										>
											Lucas Ferreira&nbsp;· Portugal
										</Typography>
									</Flex>
								</Timeline.Item>
							</Timeline>
						</Card.Content>
					</Card>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * Two readings of "who did what, and when".
 *
 * `timeline` is one record's history, the way it sits on a detail page: every
 * entry says what happened, who or what did it, and — when it needs a person —
 * the action. `log` is a developer workbench: a compact table of requests with
 * status chips, and the selected one open beside it with its metadata and the
 * request and response bodies.
 */
export function Activity({ variant }: { variant: ActivityVariant }) {
	if (variant !== 'timeline') {
		return (
			<BackofficeShell
				active="developers"
				nav="collapsed"
			>
				<RequestLog empty={variant === 'log-no-results'} />
			</BackofficeShell>
		)
	}

	return (
		<BackofficeShell active="payments">
			<RecordTimeline />
		</BackofficeShell>
	)
}
