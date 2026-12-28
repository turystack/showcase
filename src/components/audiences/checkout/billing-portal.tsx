import type { DataOutcome } from '@turystack/react-hooks'
import {
	ArrowLeftIcon,
	CircleAlertIcon,
	CreditCardIcon,
	DownloadIcon,
	EyeIcon,
	GiftIcon,
	PixIcon,
	PlusIcon,
	ReceiptIcon,
	RotateCcwIcon,
	StarIcon,
	Trash2Icon,
} from '@turystack/react-icons'
import {
	ActionImpact,
	type ActionImpactData,
	ActionMenu,
	Alert,
	Avatar,
	Badge,
	Box,
	Button,
	Card,
	Confirm,
	DateText,
	DescriptionList,
	DocumentInput,
	EmptyState,
	Flex,
	Form,
	Grid,
	Identity,
	Input,
	Layout,
	List,
	MaskInput,
	MoneyText,
	Page,
	Radio,
	SegmentedControl,
	Separator,
	Table,
	Textarea,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { AcmeLogo } from '@/components/audiences/acme-logo'
import {
	CardFields,
	CheckoutFormat,
	CUSTOMER,
} from '@/components/audiences/checkout/checkout-shared'
import { plural, REASONS } from '@/components/audiences/checkout/copy'

/**
 * The billing portal: where a signed-in customer manages what they already
 * pay for. Plan, method, billing details, invoices and the way out, in that
 * order — the anatomy every portal the research looked at shares.
 *
 * "Mudar plano" does not live here: it opens the checkout in signed-in mode,
 * so a plan change is priced and confirmed on one page, wherever it starts.
 */
export type BillingPortalVariant =
	| 'overview'
	| 'overview-past-due'
	| 'update-method'
	| 'update-billing-info'
	| 'invoices'
	| 'cancel-reason'
	| 'cancel-retention-offer'
	| 'cancel-confirm'
	| 'canceled-grace'
	| 'canceled-final'

/** How an invoice was last paid. */
type InvoicePayment = {
	kind: 'card' | 'pix_automatic' | 'boleto'
	last4?: string
	status: 'succeeded' | 'failed' | 'refunded'
}

/** An invoice as the API returns it; amounts in cents. */
type Invoice = {
	invoice_id: string
	number: number
	description: string
	/** What the line covers, when the name alone does not say it. */
	detail?: string
	issued_at: string
	total: number
	status: 'paid' | 'open'
	last_payment: InvoicePayment
}

/** The account's invoices, newest first. */
const INVOICES: Invoice[] = [
	{
		description: 'Acme Pro · Anual',
		invoice_id: 'inv_00VWL3xNAVnSw6gDa364oIvh',
		issued_at: '2026-09-26T12:00:00-03:00',
		last_payment: {
			kind: 'card',
			last4: '4242',
			status: 'succeeded',
		},
		number: 1042,
		status: 'paid',
		total: 99000,
	},
	{
		description: 'Upgrade para Acme Pro',
		detail: 'Pró-rata',
		invoice_id: 'inv_00VV1Cb9kiEwukb5pvL0vce2',
		issued_at: '2026-09-12T12:00:00-03:00',
		last_payment: {
			kind: 'card',
			last4: '4242',
			status: 'succeeded',
		},
		number: 1031,
		status: 'paid',
		total: 2333,
	},
	{
		description: 'Acme Starter · Mensal',
		invoice_id: 'inv_00VRuFFmySM3bfFnbw6kBgfR',
		issued_at: '2026-08-10T12:00:00-03:00',
		last_payment: {
			kind: 'pix_automatic',
			status: 'succeeded',
		},
		number: 988,
		status: 'paid',
		total: 4900,
	},
	{
		description: 'Acme Starter · Mensal',
		invoice_id: 'inv_00VOyyxayaz4WxUvVI901gx6',
		issued_at: '2026-07-10T12:00:00-03:00',
		last_payment: {
			kind: 'boleto',
			status: 'succeeded',
		},
		number: 941,
		status: 'paid',
		total: 4900,
	},
	{
		description: 'Acme Starter · Mensal',
		invoice_id: 'inv_00VM9ZBzMqOZkI4w67Hs8du8',
		issued_at: '2026-06-10T12:00:00-03:00',
		last_payment: {
			kind: 'boleto',
			status: 'refunded',
		},
		number: 897,
		status: 'paid',
		total: 4900,
	},
]

/**
 * The ids of the 18 Starter months below, newest first — each one's time part
 * is the month it was issued, as the repository would have made it.
 */
const HISTORY_INVOICE_IDS = [
	'inv_00VJEItnMLYWxg9lD0kw8ldZ',
	'inv_00VGOt8Bk9F1hVMujoPW86Xe',
	'inv_00VDTcpzk7fd9WTPyCf0MgmN',
	'inv_00VApu7YueISseX5Q8UYWHJ2',
	'inv_00V7udpMuCMAmrWn4q4HFDyF',
	'inv_00V4zNXAu9bZkYecaB2gK0Oc',
	'inv_00V29xlZI5lzbakLThxqZy0r',
	'inv_00UzEhTNI1ZMQCqFUrXJBNSk',
	'inv_00UwPHhlg98tBzrWnBkoSqmx',
	'inv_00UtU1PZgq57N2mNCyWeg8lC',
	'inv_00UqYl7NgA69GRg3lGt6VZEy',
	'inv_00UnjLLm4jgzP2AA287NzFOJ',
	'inv_00Uko53a4pC1bSdKPuHrcojX',
	'inv_00UhyfHySQwhjhSaUxH3wdrc',
	'inv_00Uf3OzmSZSSwW7O6rcWmew0',
	'inv_00UcPgHLcBoWLVqikXqUvuyB',
	'inv_00UZUPz9cRozgAY1BCoAY2Mb',
	'inv_00UWZ9gxcWSRJXPA9p1RsJgc',
]

/**
 * The whole history the Invoices page pages through: the five above, then the
 * Starter months before them, oldest last — 23 invoices, as `GET /invoices`
 * counts them. The pager's range and the rows both come from this array.
 */
const INVOICE_HISTORY: Invoice[] = [
	...INVOICES,
	...HISTORY_INVOICE_IDS.map((invoice_id, index): Invoice => {
		const month = new Date(Date.UTC(2026, 4 - index, 10, 15))
		const iso = month.toISOString().slice(0, 10)

		return {
			description: 'Acme Starter · Mensal',
			invoice_id,
			issued_at: `${iso}T12:00:00-03:00`,
			last_payment: {
				kind: index % 2 === 0 ? 'boleto' : 'pix_automatic',
				status: 'succeeded',
			},
			number: 850 - index * 47,
			status: 'paid',
			total: 4900,
		}
	}),
]

/**
 * The same history, with this year's renewal refused by the card: the invoice
 * stays `open` and its last payment `failed`, so it reads "Falhou".
 */
const PAST_DUE_INVOICES: Invoice[] = [
	{
		...INVOICES[0],
		last_payment: {
			kind: 'card',
			last4: '4242',
			status: 'failed',
		},
		status: 'open',
	},
	...INVOICES.slice(1),
]

/**
 * The portal's column is the checkout's column: `Layout.Content maxWidth="sm"`
 * with `padding="lg"`, the same box `CheckoutShell` gives each pane. Every
 * screen here — the hub, a form, the invoice table, the closing note — sits
 * in it, so moving between them never widens or narrows the page. It used to
 * pick a Page width per screen, and the invoice table ran edge to edge.
 */
function PortalShell({ children }: { children: ReactNode }) {
	return (
		<CheckoutFormat>
			<Layout height="fill">
				<Layout.Header
					bordered
					leftSection={
						<Flex
							align="center"
							gap="md"
						>
							<AcmeLogo />
							<Flex
								align="center"
								gap="md"
								hideBelow="sm"
							>
								<Separator orientation="vertical" />
								<Typography
									component="span"
									size="sm"
									variant="muted"
								>
									Portal da assinatura
								</Typography>
							</Flex>
						</Flex>
					}
					rightSection={
						<Flex
							align="center"
							gap="md"
						>
							<Box hideBelow="md">
								<Typography
									component="span"
									size="sm"
									variant="muted"
								>
									{CUSTOMER.email}
								</Typography>
							</Box>
							<Button
								leftSection={<ArrowLeftIcon size={16} />}
								size="sm"
								variant="outline"
							>
								Voltar para Acme
							</Button>
						</Flex>
					}
				/>
				<Layout.Main>
					<Layout.Content
						maxWidth="sm"
						padding="lg"
					>
						<Page>{children}</Page>
					</Layout.Content>
				</Layout.Main>
			</Layout>
		</CheckoutFormat>
	)
}

type InvoiceStatus = 'paid' | 'open' | 'failed' | 'refunded'

/**
 * The status an invoice is shown with: the stored one, except an open invoice
 * whose payment failed reads "Falhou" and a paid one that was refunded reads
 * "Estornada". Derived here, never stored.
 */
function statusOf(invoice: Invoice): InvoiceStatus {
	if (invoice.status === 'open' && invoice.last_payment.status === 'failed') {
		return 'failed'
	}
	if (invoice.status === 'paid' && invoice.last_payment.status === 'refunded') {
		return 'refunded'
	}

	return invoice.status
}

/**
 * The status an invoice shows. Only the exceptions are pills — failed (it
 * already happened) and open (it waits on someone); paid and refunded are
 * the resting states, plain text (foundations › status language).
 */
const INVOICE_STATUS: Record<
	InvoiceStatus,
	{
		label: string
		variant?: 'destructive' | 'warning'
	}
> = {
	failed: {
		label: 'Falhou',
		variant: 'destructive',
	},
	open: {
		label: 'Em aberto',
		variant: 'warning',
	},
	paid: {
		label: 'Paga',
	},
	refunded: {
		label: 'Estornada',
	},
}

/** "Cartão •••• 4242", "Pix Automático", "Boleto". */
/**
 * The line under an invoice's name: what it covers, then how it was paid —
 * "Pró-rata · Cartão •••• 4242". A table cell never wraps, so
 * the name stays short and the detail rides here instead of being cut.
 */
function detailOf(invoice: Invoice): string {
	const paid = paidWith(invoice.last_payment)

	return invoice.detail ? `${invoice.detail} · ${paid}` : paid
}

function paidWith({ kind, last4 }: InvoicePayment): string {
	if (kind === 'card') {
		return last4 ? `Cartão •••• ${last4}` : 'Cartão'
	}

	return kind === 'boleto' ? 'Boleto' : 'Pix Automático'
}

/**
 * View, download and pay. Pay is always in the menu: on a paid or refunded
 * invoice it stays, inert, with the reason (UST-8), instead of vanishing.
 */
function InvoiceMenu({ invoice }: { invoice: Invoice }) {
	const status = statusOf(invoice)
	const payable = status === 'open' || status === 'failed'

	return (
		<ActionMenu
			actions={[
				{
					id: 'view',
					label: 'Ver fatura',
					leftSection: <EyeIcon size={16} />,
					onSelect: () => undefined,
				},
				{
					id: 'download',
					label: 'Baixar PDF',
					leftSection: <DownloadIcon size={16} />,
					onSelect: () => undefined,
				},
				{
					disabledReason: payable ? undefined : REASONS.invoicePaid,
					divided: true,
					id: 'pay',
					label: status === 'failed' ? 'Tentar pagar de novo' : 'Pagar',
					leftSection: <CreditCardIcon size={16} />,
					onSelect: () => undefined,
				},
			]}
			ariaLabel={`Opções da fatura nº ${invoice.number}`}
		/>
	)
}

/**
 * Design widths; their sum is the width below which the table scrolls sideways.
 * They fit the portal's column inside a card (568px), so the method rides
 * under the description instead of taking a column of its own.
 */
/** Invoices per page in the table, and per "Carregar mais" in the list. */
const PAGE_SIZE = 10

const INVOICE_WIDTHS = {
	actions: 56,
	date: 96,
	description: 224,
	status: 88,
	total: 96,
}

/** An invoice's status: a pill for the exceptions, plain text at rest. */
function InvoiceStatusText({ invoice }: { invoice: Invoice }) {
	const status = INVOICE_STATUS[statusOf(invoice)]

	return status.variant ? (
		<Badge
			dot
			size="sm"
			variant={status.variant}
		>
			{status.label}
		</Badge>
	) : (
		<Typography
			component="span"
			noWrap
			size="sm"
			variant="muted"
		>
			{status.label}
		</Typography>
	)
}

/**
 * One invoice as a phone row: the date and the description, wrapping, on the
 * left; the amount and the status on the right, never truncated; the menu.
 */
function InvoiceRow({ invoice }: { invoice: Invoice }) {
	return (
		<Flex
			align="start"
			gap="sm"
			justify="between"
		>
			<Flex
				align="stretch"
				direction="column"
				gap="none"
			>
				<DateText
					muted
					size="xs"
					value={invoice.issued_at}
				/>
				<Typography
					component="span"
					size="sm"
					weight="medium"
				>
					{invoice.description}
				</Typography>
				<Typography
					component="span"
					size="xs"
					variant="muted"
				>
					{detailOf(invoice)}
				</Typography>
			</Flex>
			<Flex
				align="start"
				gap="xs"
			>
				<Flex
					align="end"
					direction="column"
					gap="xs"
				>
					<MoneyText
						size="sm"
						tabular
						value={invoice.total}
						weight="medium"
					/>
					<InvoiceStatusText invoice={invoice} />
				</Flex>
				<InvoiceMenu invoice={invoice} />
			</Flex>
		</Flex>
	)
}

/**
 * The invoices, responsive: a stacked list below `md`, where a table would
 * push the amount and the status off-screen, and the table from `md` up.
 */
function InvoiceList({
	invoices,
	paginated,
}: {
	invoices: Invoice[]
	paginated?: boolean
}) {
	// The phone list loads ten at a time from the same history the table pages.
	const [shown, setShown] = useState(PAGE_SIZE)
	const listed = paginated ? invoices.slice(0, shown) : invoices

	return (
		<>
			<Box hideAbove="md">
				<List<Invoice>
					ariaLabel="Faturas"
					divided
					infinite={
						paginated
							? {
									hasMore: shown < invoices.length,
									loadMoreText: 'Carregar mais',
									onLoadMore: () => setShown((count) => count + PAGE_SIZE),
								}
							: undefined
					}
					itemKey="invoice_id"
					items={listed}
					renderItem={(invoice) => <InvoiceRow invoice={invoice} />}
				/>
			</Box>
			<Box hideBelow="md">
				<InvoiceTable
					invoices={invoices}
					paginated={paginated}
				/>
			</Box>
		</>
	)
}

/**
 * The invoices as a compact Table: date, description, how it was paid, the
 * amount, the derived status, and a menu pinned to the right edge.
 */
function InvoiceTable({
	invoices,
	paginated,
}: {
	invoices: Invoice[]
	paginated?: boolean
}) {
	const [page, setPage] = useState(1)
	const [rows, setRows] = useState(PAGE_SIZE)

	return (
		<Table<Invoice>
			columns={[
				{
					key: 'issued_at',
					label: 'Data',
					selector: (row) => (
						<DateText
							size="inherit"
							value={row.issued_at}
						/>
					),
					width: INVOICE_WIDTHS.date,
				},
				{
					key: 'description',
					label: 'Descrição',
					selector: (row) => (
						<Flex
							direction="column"
							gap="none"
						>
							<Typography
								component="span"
								size="inherit"
							>
								{row.description}
							</Typography>
							<Typography
								component="span"
								size="xs"
								variant="muted"
							>
								{detailOf(row)}
							</Typography>
						</Flex>
					),
					width: INVOICE_WIDTHS.description,
				},
				{
					align: 'right',
					key: 'total',
					label: 'Valor',
					selector: (row) => (
						<MoneyText
							size="inherit"
							value={row.total}
						/>
					),
					width: INVOICE_WIDTHS.total,
				},
				{
					key: 'status',
					label: 'Status',
					selector: (row) => <InvoiceStatusText invoice={row} />,
					width: INVOICE_WIDTHS.status,
				},
				{
					align: 'center',
					fixedWidth: true,
					key: 'actions',
					selector: (row) => <InvoiceMenu invoice={row} />,
					sticky: 'right',
					width: INVOICE_WIDTHS.actions,
				},
			]}
			density="compact"
			hidePagination={!paginated}
			itemKey="invoice_id"
			items={
				paginated ? invoices.slice((page - 1) * rows, page * rows) : invoices
			}
			layoutWidth={Object.values(INVOICE_WIDTHS).reduce(
				(sum, width) => sum + width,
				0,
			)}
			pagination={
				paginated
					? {
							mode: 'offset',
							onPageChange: setPage,
							onRowsPerPageChange: (next) => {
								setRows(next)
								setPage(1)
							},
							page,
							rowsPerPage: rows,
							total: invoices.length,
						}
					: undefined
			}
		/>
	)
}

type PlanState = 'active' | 'past-due' | 'grace'

/** What the card says about the plan in each state. */
const PLAN_STATUS: Record<
	PlanState,
	{
		badge: string
		/** A pill only for the exceptions; the resting "Ativa" is text. */
		variant?: 'warning' | 'destructive'
		sentence: ReactNode
	}
> = {
	active: {
		badge: 'Ativa',
		sentence: (
			<>
				Renova em{' '}
				<DateText
					inheritColor
					size="inherit"
					value="2027-09-26T12:00:00-03:00"
				/>{' '}
				por{' '}
				<MoneyText
					inheritColor
					size="inherit"
					value={99000}
				/>
				.
			</>
		),
	},
	grace: {
		badge: 'Cancelada',
		sentence: (
			<>
				Ativa até{' '}
				<DateText
					inheritColor
					size="inherit"
					value="2027-09-26T12:00:00-03:00"
				/>
				. Não haverá renovação.
			</>
		),
		variant: 'warning',
	},
	'past-due': {
		badge: 'Pagamento em atraso',
		sentence: (
			<>
				A renovação de{' '}
				<DateText
					inheritColor
					size="inherit"
					value="2026-09-26T12:00:00-03:00"
				/>{' '}
				foi recusada. O acesso segue até{' '}
				<DateText
					inheritColor
					size="inherit"
					value="2026-10-03T12:00:00-03:00"
				/>
				.
			</>
		),
		variant: 'destructive',
	},
}

/**
 * The current plan: name and cadence with its status, the price and its
 * monthly equivalent, what happens next, and the actions that fit the state.
 */
function PlanCard({ state }: { state: PlanState }) {
	const status = PLAN_STATUS[state]

	return (
		<Card height="full">
			<Card.Header>
				<Flex
					align="center"
					gap="sm"
					justify="between"
				>
					<Card.Title headingLevel={2}>Acme Pro · Anual</Card.Title>
					{status.variant ? (
						<Badge variant={status.variant}>{status.badge}</Badge>
					) : (
						<Typography
							component="span"
							size="sm"
							variant="muted"
						>
							{status.badge}
						</Typography>
					)}
				</Flex>
				<Card.Description>Até 10 usuários · 5 em uso</Card.Description>
			</Card.Header>
			<Card.Content>
				<Flex
					direction="column"
					gap="sm"
				>
					<Flex
						align="baseline"
						gap="xs"
						wrap="wrap"
					>
						<MoneyText
							size="2xl"
							value={99000}
							weight="bold"
						/>
						<Typography
							component="span"
							size="sm"
							variant="muted"
						>
							por ano · 2 meses grátis
						</Typography>
					</Flex>
					<Typography
						component="p"
						size="sm"
						variant="muted"
					>
						{status.sentence}
					</Typography>
				</Flex>
			</Card.Content>
			<Card.Footer bordered>
				{state === 'grace' ? (
					<Typography
						component="span"
						size="sm"
						variant="muted"
					>
						Reative acima para manter o plano.
					</Typography>
				) : (
					<Flex gap="sm">
						<Button variant="outline">Mudar plano</Button>
						<Button variant="ghost">Mudar intervalo</Button>
					</Flex>
				)}
			</Card.Footer>
		</Card>
	)
}

/** A saved payment method as the API returns it. */
type SavedMethod = {
	payment_method_id: string
	kind: 'card' | 'pix_automatic'
	/** "Visa •••• 4242", "Pix Automático". */
	name: string
	/** "Vence 08/2028", "Itaú · autorizado até R$ 2.000,00". */
	detail: string
	is_default: boolean
}

const SAVED_METHODS: SavedMethod[] = [
	{
		detail: 'Vence 08/2028',
		is_default: true,
		kind: 'card',
		name: 'Visa •••• 4242',
		payment_method_id: 'pmt_00VWL3xNAvkrtgeX8wSeZkgt',
	},
	{
		detail: 'Vence 03/2027',
		is_default: false,
		kind: 'card',
		name: 'Mastercard •••• 1881',
		payment_method_id: 'pmt_00VWL3xNAOg4TxUW8e3hj3Bk',
	},
	{
		detail: 'Itaú · renova a autorização a cada cobrança',
		is_default: false,
		kind: 'pix_automatic',
		name: 'Pix Automático',
		payment_method_id: 'pmt_00VWL3xNABqLsKPzAK9972jw',
	},
]

/**
 * One saved method: icon, name and detail, "Padrão" as plain text (a resting
 * fact, not news), and its menu. Each item is enabled or inert with the
 * reason the method's state gives (UST-8): the default is already the
 * default, and cannot be removed while it is the one renewals charge.
 */
function MethodRow({
	method,
	onRemove,
	onSetDefault,
	refused,
}: {
	method: SavedMethod
	onRemove: () => void
	onSetDefault: () => void
	refused: boolean
}) {
	return (
		<Flex
			align="center"
			gap="sm"
			justify="between"
		>
			{/* A method's detail must read whole (00-foundations): wrapped. */}
			<Identity
				description={
					refused ? (
						<Typography
							component="span"
							destructive
							size="xs"
						>
							Recusado em 26/09/2026
						</Typography>
					) : method.is_default ? (
						`Padrão · ${method.detail}`
					) : (
						method.detail
					)
				}
				media={
					<Avatar
						alt=""
						size="sm"
						variant="square"
					>
						{method.kind === 'card' ? (
							<CreditCardIcon size={16} />
						) : (
							<PixIcon size={16} />
						)}
					</Avatar>
				}
				size="sm"
				title={method.name}
				truncate={false}
			/>
			<ActionMenu
				actions={[
					{
						disabledReason: method.is_default ? REASONS.isDefault : undefined,
						id: 'default',
						label: 'Definir como padrão',
						leftSection: <StarIcon size={16} />,
						onSelect: onSetDefault,
					},
					{
						disabledReason: method.is_default
							? REASONS.defaultMethod
							: undefined,
						divided: true,
						id: 'remove',
						label: 'Remover',
						leftSection: <Trash2Icon size={16} />,
						onSelect: onRemove,
						variant: 'destructive',
					},
				]}
				ariaLabel={`Opções de ${method.name}`}
			/>
		</Flex>
	)
}

/**
 * Every saved method, the default first-class: it is the one renewals charge,
 * and "Definir como padrão" moves that role to another. Removing confirms
 * first, saying what it does and that it cannot be undone (UST-7).
 */
function MethodCard({ failed }: { failed?: boolean }) {
	const [methods, setMethods] = useState(SAVED_METHODS)
	const [removing, setRemoving] = useState<SavedMethod | null>(null)

	return (
		<Card height="full">
			<Card.Header>
				<Card.Title headingLevel={2}>Formas de pagamento</Card.Title>
				<Card.Description>A padrão é usada nas renovações</Card.Description>
			</Card.Header>
			<Card.Content>
				<List<SavedMethod>
					ariaLabel="Formas de pagamento"
					divided
					gap="none"
					itemKey="payment_method_id"
					items={methods}
					renderItem={(method) => (
						<MethodRow
							method={method}
							onRemove={() => setRemoving(method)}
							onSetDefault={() =>
								setMethods((current) =>
									current.map((item) => ({
										...item,
										is_default:
											item.payment_method_id === method.payment_method_id,
									})),
								)
							}
							refused={
								!!failed &&
								method.payment_method_id === SAVED_METHODS[0].payment_method_id
							}
						/>
					)}
				/>
			</Card.Content>
			<Card.Footer bordered>
				{/* Outline even when the charge failed: Pagar agora in the alert is the one primary. */}
				<Button
					leftSection={<PlusIcon size={16} />}
					variant="outline"
				>
					Adicionar forma de pagamento
				</Button>
			</Card.Footer>
			{removing ? (
				<Confirm
					confirmProps={{
						variant: 'destructive',
					}}
					confirmText="Remover forma de pagamento"
					description="Ela sai da conta e não é mais oferecida nas compras. Para usá-la de novo, você cadastra outra vez."
					onClose={() => setRemoving(null)}
					onConfirm={() => {
						setMethods((current) =>
							current.filter(
								(item) => item.payment_method_id !== removing.payment_method_id,
							),
						)
						setRemoving(null)
					}}
					open
					title={`Remover ${removing.name}?`}
				/>
			) : null}
		</Card>
	)
}

function BillingCard() {
	return (
		<Card>
			<Card.Header>
				<Flex
					align="center"
					justify="between"
				>
					<Card.Title headingLevel={2}>Dados de cobrança</Card.Title>
					<Button
						size="sm"
						variant="link"
					>
						Editar
					</Button>
				</Flex>
				<Card.Description>
					Faturas e recibos saem com estes dados
				</Card.Description>
			</Card.Header>
			<Card.Content>
				<DescriptionList
					columns={2}
					items={[
						{
							label: 'Razão social',
							value: CUSTOMER.company,
						},
						{
							copyable: true,
							label: 'CNPJ',
							value: CUSTOMER.cnpj,
						},
						{
							label: 'E-mail de cobrança',
							value: 'financeiro@padariaestrela.example',
						},
						{
							label: 'Endereço',
							value: 'Rua Augusta, 1500, sala 4 · São Paulo — SP',
						},
					]}
				/>
			</Card.Content>
		</Card>
	)
}

function InvoicesCard({ invoices }: { invoices: Invoice[] }) {
	return (
		<Card>
			<Card.Header>
				<Flex
					align="center"
					justify="between"
				>
					<Card.Title headingLevel={2}>Faturas recentes</Card.Title>
					<Button
						size="sm"
						variant="link"
					>
						Ver todas
					</Button>
				</Flex>
			</Card.Header>
			<Card.Content>
				<InvoiceList invoices={invoices.slice(0, 3)} />
			</Card.Content>
		</Card>
	)
}

function DangerZone() {
	return (
		<Card>
			<Card.Header>
				<Card.Title headingLevel={2}>Cancelar assinatura</Card.Title>
				<Card.Description>
					Você continua com o Acme Pro até o fim do período pago. Nada é
					apagado.
				</Card.Description>
			</Card.Header>
			<Card.Footer bordered>
				{/* It opens the way out (reason, offer, confirmation), not the
				    cancellation itself — so it is red, but never the filled one. */}
				<Button variant="outline-destructive">Cancelar assinatura</Button>
			</Card.Footer>
		</Card>
	)
}

function Overview({ state }: { state: PlanState }) {
	const invoices = state === 'past-due' ? PAST_DUE_INVOICES : INVOICES

	return (
		<>
			<Page.Header
				description="Plano, pagamento e faturas da Padaria Estrela."
				icon={<ReceiptIcon />}
				title="Assinatura"
			/>
			<Page.Content>
				<Flex
					direction="column"
					gap="lg"
				>
					{state === 'past-due' && (
						<Alert
							actionPlacement="auto"
							variant="destructive"
						>
							<Alert.Icon>
								<CircleAlertIcon />
							</Alert.Icon>
							<Alert.Title>Não conseguimos cobrar a renovação</Alert.Title>
							<Alert.Description>
								O cartão •••• 4242 recusou{' '}
								<MoneyText
									inheritColor
									size="inherit"
									value={99000}
								/>{' '}
								em{' '}
								<DateText
									inheritColor
									size="inherit"
									value="2026-09-26T12:00:00-03:00"
								/>
								. Pague a fatura em aberto ou troque o método até{' '}
								<DateText
									inheritColor
									size="inherit"
									value="2026-10-03T12:00:00-03:00"
								/>{' '}
								para não perder o acesso.
							</Alert.Description>
							<Alert.Action>
								<Button>Pagar agora</Button>
							</Alert.Action>
						</Alert>
					)}
					{state === 'grace' && (
						<Alert
							actionPlacement="auto"
							variant="warning"
						>
							<Alert.Icon>
								<CircleAlertIcon />
							</Alert.Icon>
							<Alert.Title>
								Sua assinatura termina em{' '}
								<DateText
									inheritColor
									size="inherit"
									value="2027-09-26T12:00:00-03:00"
								/>
							</Alert.Title>
							<Alert.Description>
								Mudou de ideia? Reative até lá e nada muda — mesmo plano, mesmo
								preço, mesma data.
							</Alert.Description>
							<Alert.Action>
								<Button leftSection={<RotateCcwIcon size={16} />}>
									Reativar assinatura
								</Button>
							</Alert.Action>
						</Alert>
					)}
					{/* Stacked, not side by side: in the checkout's column two cards
					    abreast leave each about 280px, and the method rows crowd. */}
					<PlanCard state={state} />
					<MethodCard failed={state === 'past-due'} />
					<BillingCard />
					<InvoicesCard invoices={invoices} />
					{state === 'active' && <DangerZone />}
				</Flex>
			</Page.Content>
		</>
	)
}

function SubPageHeader({
	description,
	title,
}: {
	description: string
	title: string
}) {
	return (
		<Page.Header
			breadcrumbs={[
				{
					href: '#',
					label: 'Assinatura',
				},
				{
					label: title,
				},
			]}
			description={description}
			title={title}
		/>
	)
}

function FormActions({
	cancel = 'Cancelar',
	disabledReason,
	submit,
}: {
	cancel?: string
	/** Why the submit is inert until the form can be sent (UST-8). */
	disabledReason?: string
	submit: string
}) {
	return (
		<Flex
			gap="sm"
			justify="end"
		>
			<Button variant="ghost">{cancel}</Button>
			<Button
				disabledReason={disabledReason}
				type="submit"
			>
				{submit}
			</Button>
		</Flex>
	)
}

/**
 * The card renewals charge, replaced. Only a card renews by itself — Pix and
 * boleto are paid per period — so the new method is a card.
 */
function UpdateMethod() {
	const [cardComplete, setCardComplete] = useState(false)

	return (
		<>
			<SubPageHeader
				description="O novo cartão vale a partir da próxima cobrança, em 26/09/2027."
				title="Atualizar forma de pagamento"
			/>
			<Page.Content>
				<Form
					gap="lg"
					onSubmit={(event) => {
						event.preventDefault()
					}}
				>
					<Card size="sm">
						<Card.Content>
							<Flex
								align="center"
								gap="sm"
							>
								<CreditCardIcon size={18} />
								<Flex
									align="stretch"
									direction="column"
									gap="none"
								>
									<Typography
										component="span"
										size="sm"
										weight="medium"
									>
										Visa •••• 4242 · vence 08/2028
									</Typography>
									<Typography
										component="span"
										size="xs"
										variant="muted"
									>
										Atual — será substituído pelo novo cartão
									</Typography>
								</Flex>
							</Flex>
						</Card.Content>
					</Card>
					<Typography
						component="h2"
						size="base"
						weight="semibold"
					>
						Novo cartão
					</Typography>
					<CardFields onCompleteChange={setCardComplete} />
					<Separator />
					<FormActions
						disabledReason={
							cardComplete ? undefined : REASONS.cardIncompleteSave
						}
						submit="Salvar cartão"
					/>
				</Form>
			</Page.Content>
		</>
	)
}

type TaxKind = 'cpf' | 'cnpj'

/** The billing buyer as the form edits it. */
type Account = {
	tax_number_kind: TaxKind
	legal_name: string
	tax_number: string
	postal_code: string
	address_line: string
	address_number: string
	address_complement: string
	district: string
	city: string
	region: string
	email: string
}

type AccountField = Exclude<keyof Account, 'tax_number_kind'>

/** The account on file. */
const ACCOUNT: Account = {
	address_complement: 'Sala 4',
	address_line: 'Rua Augusta',
	address_number: '1500',
	city: 'São Paulo',
	district: 'Consolação',
	email: 'financeiro@padariaestrela.example',
	legal_name: CUSTOMER.company,
	postal_code: '01310300',
	region: 'SP',
	tax_number: CUSTOMER.cnpj,
	tax_number_kind: 'cnpj',
}

const ADDRESS_FIELDS = [
	'postal_code',
	'address_line',
	'address_number',
	'district',
	'city',
	'region',
] as const

const digits = (value: string) => value.replace(/\D/g, '')

/**
 * The client's light check, before the server's: the required fields, the
 * document's and the postal code's digits, the e-mail's shape, and an address
 * that is all or nothing.
 */
function validate(account: Account): Partial<Record<AccountField, string>> {
	const errors: Partial<Record<AccountField, string>> = {}
	const blank = (field: AccountField) => !account[field].trim()
	const taxDigits = digits(account.tax_number).length
	const legalNameBlank = blank('legal_name')
	const emailBlank = blank('email')
	const emailShaped = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email.trim())
	const addressStarted = ADDRESS_FIELDS.some((field) => !blank(field))
	const postalCodeDigits = digits(account.postal_code).length

	if (legalNameBlank) {
		errors.legal_name = 'Obrigatório.'
	}
	if (taxDigits === 0) {
		errors.tax_number = 'Obrigatório.'
	} else if (account.tax_number_kind === 'cpf' && taxDigits !== 11) {
		errors.tax_number = 'O CPF tem 11 dígitos.'
	} else if (account.tax_number_kind === 'cnpj' && taxDigits !== 14) {
		errors.tax_number = 'O CNPJ tem 14 dígitos.'
	}
	if (emailBlank) {
		errors.email = 'Obrigatório.'
	} else if (!emailShaped) {
		errors.email = 'Informe um e-mail válido.'
	}
	if (addressStarted) {
		for (const field of ADDRESS_FIELDS) {
			const fieldBlank = blank(field)
			if (fieldBlank) {
				errors[field] = 'Obrigatório.'
			}
		}
		if (!errors.postal_code && postalCodeDigits !== 8) {
			errors.postal_code = 'O CEP tem 8 dígitos.'
		}
	}

	return errors
}

const TAX_KINDS = [
	{
		label: 'Pessoa física',
		value: 'cpf',
	},
	{
		label: 'Pessoa jurídica',
		value: 'cnpj',
	},
]

/**
 * CPF or CNPJ, who the invoices are for, the address (optional, but whole
 * once started) and where they are sent. Each field clears its error as it is
 * edited; Save checks them all.
 */
function BillingBuyerFields() {
	const [account, setAccount] = useState(ACCOUNT)
	const [errors, setErrors] = useState<Partial<Record<AccountField, string>>>(
		{},
	)
	const kind = account.tax_number_kind

	const set = (field: AccountField) => (value: string | null) => {
		setAccount((current) => ({
			...current,
			[field]: value ?? '',
		}))
		setErrors((current) => ({
			...current,
			[field]: undefined,
		}))
	}

	return (
		<Form
			gap="lg"
			onSubmit={(event) => {
				event.preventDefault()
				setErrors(validate(account))
			}}
		>
			<SegmentedControl
				ariaLabel="Tipo de documento"
				block
				onChange={(next) => {
					setAccount((current) => ({
						...current,
						tax_number: '',
						tax_number_kind: next as TaxKind,
					}))
					setErrors((current) => ({
						...current,
						tax_number: undefined,
					}))
				}}
				optionLabel="label"
				options={TAX_KINDS}
				optionValue="value"
				size="sm"
				value={kind}
			/>
			<Grid
				columns={{
					base: 1,
					sm: 2,
				}}
				gap="md"
			>
				<Form.Field
					error={errors.legal_name}
					label={kind === 'cpf' ? 'Nome completo' : 'Razão social'}
				>
					<Input
						autoComplete={kind === 'cpf' ? 'name' : 'organization'}
						onChange={set('legal_name')}
						value={account.legal_name}
					/>
				</Form.Field>
				<Form.Field
					error={errors.tax_number}
					label={kind === 'cpf' ? 'CPF' : 'CNPJ'}
				>
					<DocumentInput
						key={kind}
						onChange={(value) => set('tax_number')(value?.number ?? '')}
						value={{
							number: account.tax_number,
							type: kind,
						}}
						variant={kind}
					/>
				</Form.Field>
			</Grid>
			<Flex
				direction="column"
				gap="md"
			>
				<Grid
					columns={{
						base: 1,
						sm: 3,
					}}
					gap="md"
				>
					<Form.Field
						error={errors.postal_code}
						label="CEP"
					>
						<MaskInput
							autoComplete="postal-code"
							inputMode="numeric"
							mask="00000-000"
							onChange={set('postal_code')}
							placeholder="00000-000"
							value={account.postal_code}
						/>
					</Form.Field>
					<Grid.Item
						span={{
							base: 1,
							sm: 2,
						}}
					>
						<Form.Field
							error={errors.address_line}
							label="Rua"
						>
							<Input
								autoComplete="address-line1"
								onChange={set('address_line')}
								value={account.address_line}
							/>
						</Form.Field>
					</Grid.Item>
				</Grid>
				<Grid
					columns={{
						base: 1,
						sm: 3,
					}}
					gap="md"
				>
					<Form.Field
						error={errors.address_number}
						label="Número"
					>
						<Input
							onChange={set('address_number')}
							value={account.address_number}
						/>
					</Form.Field>
					<Grid.Item
						span={{
							base: 1,
							sm: 2,
						}}
					>
						<Form.Field
							label={{
								content: 'Complemento',
								optional: true,
							}}
						>
							<Input
								autoComplete="address-line2"
								onChange={set('address_complement')}
								value={account.address_complement}
							/>
						</Form.Field>
					</Grid.Item>
				</Grid>
				<Grid
					columns={{
						base: 1,
						sm: 3,
					}}
					gap="md"
				>
					<Form.Field
						error={errors.district}
						label="Bairro"
					>
						<Input
							onChange={set('district')}
							value={account.district}
						/>
					</Form.Field>
					<Form.Field
						error={errors.city}
						label="Cidade"
					>
						<Input
							autoComplete="address-level2"
							onChange={set('city')}
							value={account.city}
						/>
					</Form.Field>
					<Form.Field
						error={errors.region}
						label="UF"
					>
						<Input
							autoComplete="address-level1"
							maxLength={2}
							onChange={set('region')}
							value={account.region}
						/>
					</Form.Field>
				</Grid>
			</Flex>
			<Form.Field
				description="Para onde enviamos as faturas e os recibos."
				error={errors.email}
				label="E-mail de cobrança"
			>
				<Input
					autoComplete="email"
					inputMode="email"
					onChange={set('email')}
					value={account.email}
				/>
			</Form.Field>
			<Typography
				component="p"
				size="xs"
				variant="muted"
			>
				Faturas e recibos saem com estes dados.
			</Typography>
			<Flex
				gap="sm"
				justify="end"
			>
				<Button variant="ghost">Cancelar</Button>
				<Button type="submit">Salvar dados</Button>
			</Flex>
		</Form>
	)
}

function UpdateBillingInfo() {
	return (
		<>
			<SubPageHeader
				description="Vale para as próximas faturas. Faturas já emitidas não mudam."
				title="Dados de cobrança"
			/>
			<Page.Content>
				<BillingBuyerFields />
			</Page.Content>
		</>
	)
}

function Invoices() {
	return (
		<>
			<SubPageHeader
				description="Todas as cobranças da conta, com recibo para baixar."
				title="Faturas"
			/>
			<Page.Content>
				<Card>
					<Card.Content>
						<InvoiceList
							invoices={INVOICE_HISTORY}
							paginated
						/>
					</Card.Content>
				</Card>
			</Page.Content>
		</>
	)
}

const CANCEL_REASONS = [
	{
		label: 'Está caro para o momento',
		value: 'price',
	},
	{
		label: 'Não uso o suficiente',
		value: 'usage',
	},
	{
		label: 'Falta um recurso de que preciso',
		value: 'feature',
	},
	{
		label: 'Vou usar outro produto',
		value: 'competitor',
	},
	{
		label: 'Problemas técnicos',
		value: 'technical',
	},
	{
		label: 'Outro motivo',
		value: 'other',
	},
]

/** Why they are leaving, a comment, and what canceling does. */
function CancelReason({ onContinue }: { onContinue: () => void }) {
	const [reason, setReason] = useState('price')
	const [comment, setComment] = useState('')

	return (
		<Form
			gap="lg"
			onSubmit={(event) => {
				event.preventDefault()
				onContinue()
			}}
		>
			<Form.FieldSet legend="Por que você está cancelando?">
				<Radio.Group
					bordered
					items={CANCEL_REASONS}
					onChange={(value) => setReason(String(value))}
					value={reason}
				/>
			</Form.FieldSet>
			<Form.Field
				label={{
					content: 'Quer contar mais?',
					optional: true,
				}}
			>
				<Textarea
					maxLength={500}
					onChange={(value) => setComment(value ?? '')}
					placeholder="O que teria feito você ficar"
					rows={3}
					value={comment}
				/>
			</Form.Field>
			<Alert variant="info">
				<Alert.Title>O que acontece depois</Alert.Title>
				<Alert.Description>
					Você continua com o plano até 26/09/2027 e não haverá novas cobranças.
					Seus dados continuam aqui se você voltar a assinar.
				</Alert.Description>
			</Alert>
			<Flex
				gap="sm"
				justify="end"
				wrap="wrap"
			>
				<Button variant="ghost">Manter assinatura</Button>
				<Button type="submit">Continuar</Button>
			</Flex>
		</Form>
	)
}

/**
 * The offer to stay, answering the reason: 50% off the next renewal, what
 * it saves, and the decline that cancels after all.
 */
/**
 * What canceling reaches, as the subscription's impact read answers it: the
 * members who lose the Pro at the end of the period, and the report credits
 * that expire with it. Reversible until that date (Reativar).
 */
const CANCEL_IMPACT: DataOutcome<ActionImpactData> = {
	data: {
		action: 'cancel',
		blocking: [],
		impacted: [
			{
				count: 5,
				kind: 'member',
				sample: [
					{
						id: 'u1',
						label: 'Ana Souza',
					},
					{
						id: 'u2',
						label: 'Bruno Lima',
					},
					{
						id: 'u3',
						label: 'Carla Dias',
					},
				],
			},
			{
				count: 120,
				kind: 'credit',
				sample: [],
			},
		],
		notice:
			'Nada muda até 26/09/2027. Depois, os 5 usuários voltam ao plano gratuito e os 120 créditos de relatório não usados expiram. Você pode reativar até lá.',
		reversible: true,
	},
	refreshing: false,
	retry: () => undefined,
	status: 'success',
}

/** The noun for each kind the cancel impact counts. */
function cancelKindLabel(kind: string, total: number): string | undefined {
	if (kind === 'member') {
		return plural(total, {
			one: 'usuário perde o Acme Pro',
			other: 'usuários perdem o Acme Pro',
		})
	}
	if (kind === 'credit') {
		return plural(total, {
			one: 'crédito de relatório expira',
			other: 'créditos de relatório expiram',
		})
	}

	return undefined
}

function CancelOffer({
	confirming: initiallyConfirming = false,
	onBack,
}: {
	confirming?: boolean
	onBack: () => void
}) {
	const [confirming, setConfirming] = useState(initiallyConfirming)

	return (
		<Flex
			direction="column"
			gap="lg"
		>
			<Card>
				<Card.Header>
					<Flex
						align="center"
						gap="sm"
					>
						<GiftIcon size={20} />
						<Badge variant="success">Oferta para ficar</Badge>
					</Flex>
					<Card.Title headingLevel={2}>
						50% de desconto na próxima renovação
					</Card.Title>
					<Card.Description>
						Continue no seu plano e pague menos em 26/09/2027. Depois, volta ao
						preço normal.
					</Card.Description>
				</Card.Header>
				<Card.Content>
					<DescriptionList
						dividers
						items={[
							{
								key: 'renewal',
								label: 'Próxima renovação',
								value: (
									<Flex
										align="center"
										gap="sm"
										justify="end"
										wrap="wrap"
									>
										<MoneyText
											muted
											value={99000}
										/>
										<MoneyText
											value={49500}
											weight="semibold"
										/>
									</Flex>
								),
							},
							{
								key: 'savings',
								label: 'Economia',
								value: (
									<MoneyText
										size="inherit"
										value={49500}
									/>
								),
							},
							{
								key: 'plan',
								label: 'Plano e recursos',
								value: 'Os mesmos de hoje',
							},
						]}
						layout="inline"
					/>
				</Card.Content>
				<Card.Footer bordered>
					<Button>Aceitar oferta e manter o plano</Button>
				</Card.Footer>
			</Card>
			<Flex
				align="center"
				gap="sm"
				justify="between"
				wrap="wrap"
			>
				<Button
					leftSection={<ArrowLeftIcon size={16} />}
					onClick={onBack}
					variant="ghost"
				>
					Voltar
				</Button>
				<Button
					onClick={() => setConfirming(true)}
					variant="ghost-destructive"
				>
					Não, cancelar assinatura
				</Button>
			</Flex>
			{confirming ? (
				<ActionImpact
					action="cancel"
					cancelText="Manter assinatura"
					confirmProps={{
						variant: 'destructive',
					}}
					confirmText="Cancelar assinatura"
					description="A renovação de 26/09/2027 não acontece. Até lá, nada muda."
					impact={CANCEL_IMPACT}
					kindLabel={cancelKindLabel}
					onClose={() => setConfirming(false)}
					onConfirm={() => setConfirming(false)}
					open
					title="Cancelar a assinatura do Acme Pro?"
				/>
			) : null}
		</Flex>
	)
}

/**
 * The way out in two steps: the reason, then the offer to stay. Each variant
 * opens on its step; Continue and Back move between them like the real page.
 */
function Cancel({ step }: { step: 'reason' | 'offer' | 'confirm' }) {
	const [current, setCurrent] = useState<'reason' | 'offer'>(
		step === 'reason' ? 'reason' : 'offer',
	)

	return (
		<>
			<SubPageHeader
				description={
					current === 'offer'
						? 'Você disse que está caro para o momento.'
						: 'Uma pergunta antes: o que te fez decidir?'
				}
				title="Cancelar assinatura"
			/>
			<Page.Content>
				{current === 'offer' ? (
					<CancelOffer
						confirming={step === 'confirm'}
						onBack={() => setCurrent('reason')}
					/>
				) : (
					<CancelReason onContinue={() => setCurrent('offer')} />
				)}
			</Page.Content>
		</>
	)
}

/**
 * Deleting the account is irreversible: a red text button, apart, and a
 * Confirm that has the person tick what it destroys before it unlocks.
 */
function DeleteAccount() {
	const [open, setOpen] = useState(false)

	return (
		<Box>
			<Button
				leftSection={<Trash2Icon size={16} />}
				onClick={() => setOpen(true)}
				variant="ghost-destructive"
			>
				Excluir conta e dados agora
			</Button>
			{open ? (
				<Confirm
					acknowledgement="Entendo que as faturas, os relatórios e os usuários da Padaria Estrela serão apagados para sempre."
					confirmProps={{
						variant: 'destructive',
					}}
					confirmText="Excluir conta"
					description="A conta e todos os dados saem hoje, e não dá para desfazer. As notas fiscais emitidas continuam com a Receita."
					mode="acknowledge"
					onClose={() => setOpen(false)}
					onConfirm={() => setOpen(false)}
					open
					title="Excluir a conta da Padaria Estrela?"
				/>
			) : null}
		</Box>
	)
}

function CanceledFinal() {
	return (
		<>
			<Page.Header
				description="Plano, pagamento e faturas da Padaria Estrela."
				icon={<ReceiptIcon />}
				title="Assinatura"
			/>
			<Page.Content>
				<Flex
					direction="column"
					gap="lg"
				>
					<EmptyState
						action={<Button>Assinar novamente</Button>}
						bordered="dashed"
						description="Seus dados continuam aqui. Assine de novo e continue de onde parou."
						headingLevel={2}
						icon={<ReceiptIcon size={32} />}
						title="Sua assinatura terminou em 26/09/2027"
					/>
					<Card>
						<Card.Header>
							<Card.Title headingLevel={2}>Faturas</Card.Title>
							<Card.Description>
								O histórico de faturas continua disponível.
							</Card.Description>
						</Card.Header>
						<Card.Content>
							<InvoiceList invoices={INVOICES} />
						</Card.Content>
					</Card>
					<DeleteAccount />
				</Flex>
			</Page.Content>
		</>
	)
}

export function BillingPortal({ variant }: { variant: BillingPortalVariant }) {
	let content: ReactNode

	switch (variant) {
		case 'overview-past-due':
			content = <Overview state="past-due" />
			break
		case 'update-method':
			content = <UpdateMethod />
			break
		case 'update-billing-info':
			content = <UpdateBillingInfo />
			break
		case 'invoices':
			content = <Invoices />
			break
		case 'cancel-reason':
			content = <Cancel step="reason" />
			break
		case 'cancel-retention-offer':
			content = <Cancel step="offer" />
			break
		case 'cancel-confirm':
			content = <Cancel step="confirm" />
			break
		case 'canceled-grace':
			content = <Overview state="grace" />
			break
		case 'canceled-final':
			content = <CanceledFinal />
			break
		default:
			content = <Overview state="active" />
	}

	return <PortalShell key={variant}>{content}</PortalShell>
}
