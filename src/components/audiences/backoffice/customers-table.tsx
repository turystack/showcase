import type { DataOutcome } from '@turystack/react-hooks'
import {
	ExternalLinkIcon,
	MailIcon,
	PencilIcon,
	Trash2Icon,
} from '@turystack/react-icons'
import {
	ActionImpact,
	type ActionImpactData,
	ActionMenu,
	Avatar,
	DateText,
	Identity,
	MoneyText,
	Table,
	type TableColumns,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { plural } from './copy'
import {
	CUSTOMER_COLLECTION_COUNTS,
	CUSTOMER_TOTAL,
	type Customer,
	OPEN_PAYMENT,
	PAYMENT_PAGING,
	reasonOf,
} from './data'

/** "Lucas Ferreira" → "LF". */
export function initialsOf(name: string): string {
	const words = name.trim().split(/\s+/)
	const last = words.length > 1 ? words[words.length - 1][0] : ''

	return `${words[0][0]}${last}`.toUpperCase()
}

/**
 * What deleting a customer reaches, as `GET /customers/{id}/impact?action=delete`
 * answers it: each kind's true total with a sample, and that it cannot be undone.
 */
const DELETE_IMPACT: ActionImpactData = {
	action: 'delete',
	blocking: [],
	impacted: [
		{
			count: CUSTOMER_COLLECTION_COUNTS.payments,
			kind: 'payment',
			sample: [
				{
					id: OPEN_PAYMENT.id,
					label: OPEN_PAYMENT.description,
				},
			],
		},
		{
			count: CUSTOMER_COLLECTION_COUNTS.subscriptions,
			kind: 'subscription',
			sample: [
				{
					id: 'sub_1Qk',
					label: 'Growth plan',
				},
			],
		},
		{
			count: CUSTOMER_COLLECTION_COUNTS.invoices,
			kind: 'invoice',
			sample: [
				{
					id: 'in_1',
					label: 'INV-2026-0911',
				},
				{
					id: 'in_2',
					label: 'INV-2026-0874',
				},
			],
		},
	],
	notice: 'Payments stay in your reports without the customer’s name.',
	reversible: false,
}

const IMPACT_NOUNS: Record<
	string,
	{
		one: string
		other: string
	}
> = {
	invoice: {
		one: 'open invoice is voided',
		other: 'open invoices are voided',
	},
	payment: {
		one: 'payment loses its customer',
		other: 'payments lose their customer',
	},
	subscription: {
		one: 'subscription is cancelled',
		other: 'subscriptions are cancelled',
	},
}

/** The impact read's kinds, in the plural form their count asks for. */
function kindLabel(kind: string, count: number): string | undefined {
	const forms = IMPACT_NOUNS[kind]

	return forms ? plural(count, forms) : undefined
}

/**
 * Deleting a customer reaches their payments, subscription and invoices, so
 * the confirmation is the impact the backend reads — the true totals, a
 * sample of each, and, because it cannot be undone, a statement to tick.
 */
export function CustomerDeleteConfirm({
	customer,
	onClose,
	open,
}: {
	customer: Customer
	onClose: () => void
	open: boolean
}) {
	const impact: DataOutcome<ActionImpactData> = {
		data: DELETE_IMPACT,
		refreshing: false,
		retry: () => undefined,
		status: 'success',
	}

	return (
		<ActionImpact
			action="delete"
			confirmProps={{
				variant: 'destructive',
			}}
			confirmText="Delete customer"
			description="Their details are erased and they can no longer be charged."
			impact={impact}
			kindLabel={kindLabel}
			onClose={onClose}
			open={open}
			title={`Delete ${customer.name}?`}
		/>
	)
}

/** The row's "…": every verb from the customer's own verdict, delete last. */
function CustomerRowMenu({ customer }: { customer: Customer }) {
	const [deleting, setDeleting] = useState(false)

	return (
		<>
			<ActionMenu
				actions={[
					{
						id: 'view',
						label: 'View customer',
						leftSection: <ExternalLinkIcon size={14} />,
						onSelect: () => undefined,
					},
					{
						disabledReason: reasonOf(customer.can.edit),
						id: 'edit',
						label: 'Edit customer',
						leftSection: <PencilIcon size={14} />,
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
			<CustomerDeleteConfirm
				customer={customer}
				onClose={() => setDeleting(false)}
				open={deleting}
			/>
		</>
	)
}

const COLUMNS: TableColumns<Customer> = [
	{
		key: 'name',
		label: 'Customer',
		selector: (row) => (
			<Identity
				description={row.email}
				media={
					<Avatar
						alt=""
						size="sm"
					>
						{initialsOf(row.name)}
					</Avatar>
				}
				size="sm"
				title={row.name}
				variant="table"
			/>
		),
		sticky: 'left',
		width: 280,
	},
	{
		align: 'right',
		key: 'spent',
		label: 'Total spent',
		selector: (row) => (
			<MoneyText
				size="sm"
				value={row.spent}
			/>
		),
		sorter: true,
		width: 150,
	},
	{
		key: 'country',
		label: 'Country',
		width: 130,
	},
	{
		key: 'created',
		label: 'Created',
		selector: (row) => (
			<DateText
				format="d MMM yyyy"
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
		selector: (row) => <CustomerRowMenu customer={row} />,
		sticky: 'right',
		width: 52,
	},
]

/**
 * The customers list: the person pinned on the left, money right-aligned,
 * a "…" per row, and the pager with the page read's total.
 */
export function CustomersTable({
	emptySection,
	items,
	total = CUSTOMER_TOTAL,
}: {
	emptySection?: ReactNode
	items: Customer[]
	total?: number // the page read's total; 0 hides the pager
}) {
	const [page, setPage] = useState(1)
	const [rowsPerPage, setRowsPerPage] = useState(PAYMENT_PAGING.defaultLimit)

	return (
		<Table
			columns={COLUMNS}
			density="compact"
			emptySection={emptySection}
			itemKey="id"
			items={items}
			layoutWidth={280 + 150 + 130 + 130 + 52}
			pagination={
				total > 0
					? {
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
					: undefined
			}
		/>
	)
}
