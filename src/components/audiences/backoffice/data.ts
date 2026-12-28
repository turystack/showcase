/**
 * The records every Backoffice screen reads: one small, consistent data set,
 * so the list, the detail, the search and the log all talk about the same
 * payments and the same people.
 *
 * Each record carries the shapes the contract would hand the screen: a `can`
 * verdict per verb (ENT-9) that decides every action — enabled, or inert with
 * its reason, never hidden — and, beside the lists, the counts read
 * (`{ field, total, by }`, CTL-13) the tabs read their numbers from.
 */

/** One verb's verdict on one record: allowed, or refused with the reason. */
export type Verdict =
	| {
			allowed: true
	  }
	| {
			allowed: false
			reason: string
	  }

const ALLOWED: Verdict = {
	allowed: true,
}

const refused = (reason: string): Verdict => ({
	allowed: false,
	reason,
})

/** The reason an action is inert, or nothing when the verdict allows it. */
export function reasonOf(verdict: Verdict): string | undefined {
	return verdict.allowed ? undefined : verdict.reason
}

/**
 * The counts read of a list (CTL-13): `by` holds every value of the sliced
 * field, zero included, and `total` is the list without a filter on it.
 */
export type CountsRead<Value extends string> = {
	by: Record<Value, number>
	field: string
	total: number
}

export type PaymentStatus =
	| 'succeeded'
	| 'pending'
	| 'uncaptured'
	| 'refunded'
	| 'disputed'
	| 'failed'

/**
 * The status as the screen writes it. Only an exception has a `tone` — it is
 * painted as a Badge; a resting status is plain text (the exception stands
 * out, the normal does not).
 */
export const PAYMENT_STATUS: Record<
	PaymentStatus,
	{
		label: string
		tone?: 'warning' | 'destructive'
	}
> = {
	disputed: {
		label: 'Disputed',
		tone: 'warning',
	},
	failed: {
		label: 'Failed',
		tone: 'destructive',
	},
	pending: {
		label: 'Pending',
	},
	refunded: {
		label: 'Refunded',
	},
	succeeded: {
		label: 'Succeeded',
	},
	uncaptured: {
		label: 'Uncaptured',
		tone: 'warning',
	},
}

/** The verbs a payment publishes a verdict for. */
export type PaymentCan = {
	capture: Verdict
	refund: Verdict
	respond: Verdict
}

/** What the backend would answer for each status: catalogue sentences. */
function paymentCan(status: PaymentStatus): PaymentCan {
	const refund: Record<PaymentStatus, Verdict> = {
		disputed: refused(
			'A disputed payment can be refunded once the dispute closes.',
		),
		failed: refused(
			'A failed payment moved no money, so there is nothing to refund.',
		),
		pending: refused('Wait for the payment to succeed before refunding it.'),
		refunded: refused('This payment was already refunded in full.'),
		succeeded: ALLOWED,
		uncaptured: refused(
			'Nothing was captured yet. Cancel the authorization instead.',
		),
	}

	return {
		capture:
			status === 'uncaptured'
				? ALLOWED
				: refused(
						'Only an authorized payment waiting for capture can be captured.',
					),
		refund: refund[status],
		respond:
			status === 'disputed'
				? ALLOWED
				: refused('Only a disputed payment has a dispute to respond to.'),
	}
}

export type Payment = {
	amount: number // integer cents
	can: PaymentCan
	createdAt: Date
	customer: string
	description: string
	email: string
	id: string
	method: string
	status: PaymentStatus
}

type PaymentRow = Omit<Payment, 'can'>

const PAYMENT_ROWS: PaymentRow[] = [
	{
		amount: 489_900,
		createdAt: new Date(2026, 8, 26, 10, 42),
		customer: 'Mariana Costa',
		description: 'Order #10482',
		email: 'mariana.costa@example.com',
		id: 'py_3QxR8mL2eZvKYlo21',
		method: 'Card •••• 4242',
		status: 'succeeded',
	},
	{
		amount: 129_000,
		createdAt: new Date(2026, 8, 26, 9, 15),
		customer: 'Rafael Almeida',
		description: 'Order #10481',
		email: 'rafael.almeida@example.com',
		id: 'py_3QxQ1aB7cDvKYlo09',
		method: 'Pix',
		status: 'pending',
	},
	{
		amount: 2_350_000,
		createdAt: new Date(2026, 8, 25, 18, 3),
		customer: 'Northwind Travel',
		description: 'Invoice INV-2026-0931',
		email: 'finance@northwind.example',
		id: 'py_3QxM9tK4fGvKYlo77',
		method: 'Boleto',
		status: 'succeeded',
	},
	{
		amount: 74_990,
		createdAt: new Date(2026, 8, 25, 16, 27),
		customer: 'Lucas Ferreira',
		description: 'Order #10479',
		email: 'lucas.ferreira@example.com',
		id: 'py_3QxL2wP8hJvKYlo45',
		method: 'Card •••• 5454',
		status: 'disputed',
	},
	{
		amount: 312_500,
		createdAt: new Date(2026, 8, 25, 11, 50),
		customer: 'Beatriz Souza',
		description: 'Order #10477',
		email: 'beatriz.souza@example.com',
		id: 'py_3QxJ6yN1kLvKYlo38',
		method: 'Card •••• 1881',
		status: 'refunded',
	},
	{
		amount: 58_000,
		createdAt: new Date(2026, 8, 24, 21, 14),
		customer: 'Gabriel Lima',
		description: 'Order #10476',
		email: 'gabriel.lima@example.com',
		id: 'py_3QxG3vM5nPvKYlo62',
		method: 'Card •••• 6550',
		status: 'failed',
	},
	{
		amount: 1_020_000,
		createdAt: new Date(2026, 8, 24, 14, 8),
		customer: 'Globex Tours',
		description: 'Invoice INV-2026-0928',
		email: 'ap@globex.example',
		id: 'py_3QxE8uR2qSvKYlo14',
		method: 'Card •••• 4242',
		status: 'uncaptured',
	},
	{
		amount: 199_900,
		createdAt: new Date(2026, 8, 24, 9, 31),
		customer: 'Camila Rocha',
		description: 'Order #10474',
		email: 'camila.rocha@example.com',
		id: 'py_3QxC5tT9wUvKYlo50',
		method: 'Pix',
		status: 'succeeded',
	},
	{
		amount: 45_500,
		createdAt: new Date(2026, 8, 23, 19, 46),
		customer: 'Pedro Martins',
		description: 'Order #10473',
		email: 'pedro.martins@example.com',
		id: 'py_3QxA1sW6xYvKYlo27',
		method: 'Card •••• 2210',
		status: 'succeeded',
	},
	{
		amount: 860_000,
		createdAt: new Date(2026, 8, 23, 13, 2),
		customer: 'Initech Brasil',
		description: 'Invoice INV-2026-0925',
		email: 'contas@initech.example',
		id: 'py_3Qx83rZ4aBvKYlo93',
		method: 'Boleto',
		status: 'pending',
	},
]

export const PAYMENTS: Payment[] = PAYMENT_ROWS.map((row) => ({
	...row,
	can: paymentCan(row.status),
}))

/**
 * `GET /payments/counts?by=status` under the list's other filters: every
 * status as a key, zero included, and the unfiltered total for "All".
 */
export const PAYMENT_STATUS_COUNTS: CountsRead<PaymentStatus> = {
	by: {
		disputed: 2,
		failed: 29,
		pending: 17,
		refunded: 41,
		succeeded: 1180,
		uncaptured: 15,
	},
	field: 'status',
	total: 1284,
}

/** The list route's paging, as its query-dsl declaration publishes it. */
export const PAYMENT_PAGING = {
	defaultLimit: 20,
	limits: [
		20,
		50,
		100,
	],
}

/** The verbs a customer publishes a verdict for. */
export type CustomerCan = {
	delete: Verdict
	edit: Verdict
	invoice: Verdict
}

export type Customer = {
	can: CustomerCan
	country: string
	createdAt: Date
	email: string
	id: string
	name: string
	payments: number
	spent: number // integer cents
}

export const CUSTOMERS: Customer[] = [
	{
		can: {
			delete: ALLOWED,
			edit: ALLOWED,
			invoice: ALLOWED,
		},
		country: 'Brazil',
		createdAt: new Date(2025, 2, 14),
		email: 'mariana.costa@example.com',
		id: 'cus_R4nT8kLq2Wm7Zx',
		name: 'Mariana Costa',
		payments: 14,
		spent: 2_148_300,
	},
	{
		can: {
			delete: refused(
				'A customer with an active subscription cannot be deleted.',
			),
			edit: ALLOWED,
			invoice: ALLOWED,
		},
		country: 'Brazil',
		createdAt: new Date(2024, 10, 2),
		email: 'finance@northwind.example',
		id: 'cus_Q9pL3vBn6Yt1Cs',
		name: 'Northwind Travel',
		payments: 38,
		spent: 41_870_000,
	},
	{
		can: {
			delete: ALLOWED,
			edit: ALLOWED,
			invoice: refused('Add a billing address before sending an invoice.'),
		},
		country: 'Portugal',
		createdAt: new Date(2026, 0, 21),
		email: 'lucas.ferreira@example.com',
		id: 'cus_S2hK7cDf4Gj8Rv',
		name: 'Lucas Ferreira',
		payments: 3,
		spent: 224_970,
	},
]

/** The customers list's total, as its page read returns it. */
export const CUSTOMER_TOTAL = 312

/**
 * The record read of one customer publishes how many records each of its
 * collections holds, so the tabs never count rows they loaded.
 */
export const CUSTOMER_COLLECTION_COUNTS = {
	invoices: 2,
	payments: 3,
	subscriptions: 1,
}

/** The same payment the detail page, the split preview and the log open. */
export const OPEN_PAYMENT = PAYMENTS[3]
