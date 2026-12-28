import type { DataOutcome } from '@turystack/react-hooks'
import {
	CashIcon,
	CopyIcon,
	ExternalLinkIcon,
	RotateCcwIcon,
	UserRoundIcon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	type ActionMenuItem,
	Badge,
	Confirm,
	DateText,
	Flex,
	MoneyText,
	Table,
	type TableColumns,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { money } from './copy'
import {
	PAYMENT_PAGING,
	PAYMENT_STATUS,
	type Payment,
	type PaymentStatus,
	reasonOf,
} from './data'

/**
 * The status as a ledger reads it: an exception (disputed, uncaptured,
 * failed) is a Badge with a dot in its temperature; a resting status
 * (succeeded, pending, refunded) is plain text, so the column scans for
 * the exceptions alone.
 */
export function PaymentStatusLabel({ status }: { status: PaymentStatus }) {
	const { label, tone } = PAYMENT_STATUS[status]

	if (!tone) {
		return (
			<Typography
				noWrap
				size="sm"
			>
				{label}
			</Typography>
		)
	}

	return (
		<Badge
			dot
			size="sm"
			variant={tone}
		>
			{label}
		</Badge>
	)
}

/**
 * The actions on one payment, written once: the table's row menu, the split
 * preview and the detail page all draw this same list. Every item is enabled
 * or inert with the reason the payment's own `can` verdict gives — none is
 * hidden — and the refund, the one destructive verb, comes last and red.
 * `lockReason` overrides every write while the account is read-only
 * (maintenance, offline).
 */
export function paymentActions(
	payment: Payment,
	{
		lockReason,
		onRefund,
	}: {
		lockReason?: string
		onRefund: () => void
	},
): ActionMenuItem[] {
	return [
		{
			id: 'view',
			label: 'View payment details',
			leftSection: <ExternalLinkIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			id: 'customer',
			label: 'View customer',
			leftSection: <UserRoundIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			id: 'copy',
			label: 'Copy payment ID',
			leftSection: <CopyIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			disabledReason: lockReason ?? reasonOf(payment.can.capture),
			divided: true,
			id: 'capture',
			label: 'Capture payment',
			leftSection: <CashIcon size={14} />,
			onSelect: () => undefined,
		},
		{
			disabledReason: lockReason ?? reasonOf(payment.can.refund),
			divided: true,
			id: 'refund',
			label: 'Refund payment',
			leftSection: <RotateCcwIcon size={14} />,
			onSelect: onRefund,
			variant: 'destructive',
		},
	]
}

/**
 * The refund's confirmation: the consequence and that it cannot be undone,
 * named by the verb. A refund moves this payment's money only, so it needs no
 * impact read.
 */
export function RefundConfirm({
	onClose,
	open,
	payment,
}: {
	onClose: () => void
	open: boolean
	payment: Payment
}) {
	return (
		<Confirm
			confirmProps={{
				variant: 'destructive',
			}}
			confirmText="Refund payment"
			description={`${money(payment.amount)} goes back to ${payment.customer}. It reaches their statement in 5 to 10 days and cannot be undone; fees are not returned.`}
			onClose={onClose}
			open={open}
			title={`Refund ${payment.description}?`}
		/>
	)
}

/** The row's "…": icon-only, named after the payment it acts on. */
export function PaymentRowMenu({
	lockReason,
	payment,
}: {
	lockReason?: string
	payment: Payment
}) {
	const [refunding, setRefunding] = useState(false)

	return (
		<>
			<ActionMenu
				actions={paymentActions(payment, {
					lockReason,
					onRefund: () => setRefunding(true),
				})}
				ariaLabel={`Options for ${payment.description}`}
			/>
			<RefundConfirm
				onClose={() => setRefunding(false)}
				open={refunding}
				payment={payment}
			/>
		</>
	)
}

/** Whose row it is: the charge, and who paid it, on two lines. */
function PaymentIdentity({ payment }: { payment: Payment }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="none"
		>
			<Typography
				noWrap
				size="sm"
				weight="medium"
			>
				{payment.description}
			</Typography>
			<Typography
				size="xs"
				truncate
				variant="muted"
			>
				{payment.email}
			</Typography>
		</Flex>
	)
}

export type PaymentColumn =
	| 'payment'
	| 'amount'
	| 'status'
	| 'method'
	| 'date'
	| 'actions'

const ALL_COLUMNS: PaymentColumn[] = [
	'payment',
	'amount',
	'status',
	'method',
	'date',
	'actions',
]

export function paymentColumns(
	visible: PaymentColumn[] = ALL_COLUMNS,
	lockReason?: string,
): TableColumns<Payment> {
	const columns: TableColumns<Payment> = [
		{
			key: 'payment',
			label: 'Payment',
			selector: (row) => <PaymentIdentity payment={row} />,
			// The identity stays in view while the other columns scroll under it.
			sticky: 'left',
			width: 240,
		},
		{
			align: 'right',
			key: 'amount',
			label: 'Amount',
			selector: (row) => (
				<MoneyText
					size="sm"
					value={row.amount}
					weight="medium"
				/>
			),
			sorter: true,
			width: 140,
		},
		{
			key: 'status',
			label: 'Status',
			selector: (row) => <PaymentStatusLabel status={row.status} />,
			width: 130,
		},
		{
			key: 'method',
			label: 'Payment method',
			selector: (row) => (
				<Typography
					noWrap
					size="sm"
				>
					{row.method}
				</Typography>
			),
			width: 160,
		},
		{
			key: 'date',
			label: 'Date',
			selector: (row) => (
				<DateText
					format="d MMM, HH:mm"
					muted
					size="sm"
					value={row.createdAt}
				/>
			),
			sorter: true,
			width: 130,
		},
		{
			align: 'center',
			fixedWidth: true,
			key: 'actions',
			selector: (row) => (
				<PaymentRowMenu
					lockReason={lockReason}
					payment={row}
				/>
			),
			sticky: 'right',
			width: 52,
		},
	]

	return columns.filter((column) =>
		visible.includes(column.key as PaymentColumn),
	)
}

export type PaymentsTableProps = {
	activeKey?: string
	columns?: PaymentColumn[]
	deniedSection?: ReactNode
	emptySection?: ReactNode
	errorSection?: ReactNode
	/** The rows, as a read that landed. Mutually exclusive with `outcome`. */
	items?: Payment[]
	lockReason?: string
	onRowClick?: (row: Payment) => void
	onSelectionChange?: (keys: string[]) => void
	/** The list read's states: pending, denied, error, empty, success. */
	outcome?: DataOutcome<Payment[]>
	selectable?: boolean
	selectedKeys?: string[]
	/** The page read's total: page-mode pagination; absent, no pager. */
	total?: number
}

const NO_RETRY = () => undefined

/**
 * The payments list in its dashboard shape: compact rows, the payment pinned
 * on the left with the amount right after it, the status as text unless it is
 * an exception, a pinned "…" on the right, and — when the read gives a total —
 * the pager with that total and the page sizes the route allows.
 */
export function PaymentsTable({
	activeKey,
	columns,
	deniedSection,
	emptySection,
	errorSection,
	items,
	lockReason,
	onRowClick = () => undefined,
	onSelectionChange,
	outcome,
	selectable = false,
	selectedKeys,
	total,
}: PaymentsTableProps) {
	const [page, setPage] = useState(1)
	const [rowsPerPage, setRowsPerPage] = useState(PAYMENT_PAGING.defaultLimit)
	const tableColumns = paymentColumns(columns, lockReason)
	const read: DataOutcome<Payment[]> = outcome ?? {
		data: items ?? [],
		refreshing: false,
		retry: NO_RETRY,
		status: 'success',
	}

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
			// scrolls inside its frame, the payment column pinned.
			layoutWidth={tableColumns.reduce(
				(sum, column) => sum + (column.width ?? 100),
				0,
			)}
			loadingRows={8}
			onRowClick={onRowClick}
			onSelectionChange={onSelectionChange}
			outcome={read}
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
							rowsPerPageOptions: PAYMENT_PAGING.limits,
							total,
						}
			}
			rowName={(row) => `${row.description}, ${row.email}`}
			selectedKeys={selectedKeys}
			selection={selectable ? 'multiple' : 'none'}
		/>
	)
}
