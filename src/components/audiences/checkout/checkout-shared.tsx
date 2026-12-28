import { useInterval } from '@turystack/react-hooks'
import { componentMessagesPtBr } from '@turystack/react-i18n'
import {
	ArrowLeftIcon,
	CircleAlertIcon,
	ClockIcon,
	CloudOffIcon,
	CreditCardIcon,
	LockIcon,
	PixIcon,
	QrCodeIcon,
	ReceiptIcon,
	RefreshCwIcon,
} from '@turystack/react-icons'
import {
	Alert,
	type AlertActionPlacement,
	Badge,
	Box,
	Button,
	Card,
	Collapsible,
	ColorSchemeSwitcher,
	CopyButton,
	DateText,
	Flex,
	Form,
	FormatProvider,
	Grid,
	Input,
	Layout,
	Loader,
	MaskInput,
	MoneyText,
	type MoneyTextTone,
	Progress,
	QrCode,
	Separator,
	Skeleton,
	Switch,
	Tabs,
	TuryMessagesProvider,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { AcmeLogo } from '@/components/audiences/acme-logo'
import {
	type CheckoutErrorCode,
	countdown,
	ERRORS,
	OFFLINE,
	REASONS,
} from '@/components/audiences/checkout/copy'

/**
 * The pieces every checkout screen shares, following 15-checkout: a minimal
 * top bar (back, logo, theme), the summary column (eyebrow, plan, the price
 * with its period, one benefit line, the line item with the cycle switch, the
 * totals and the recurrence sentence) and the payment column (title by
 * method, identity, method tabs, the provider's fields, consent, one primary,
 * the legal links). The subscription checkout and the storefront's order
 * checkout both build from them.
 *
 * Public surface, mobile-first (RSP-1): one column on a phone — the compact
 * summary first, the payment after it, the total repeated beside the pay
 * button — and two from `md`, all through Grid's breakpoint object and Box's
 * `hideBelow`/`hideAbove` (RSP-2), never a width read in code.
 *
 * Amounts are integer cents read from the quote the checkout session froze —
 * nothing here adds anything up — and every screen sits in a Brazilian
 * FormatProvider, so MoneyText writes R$ 990,00 in any browser (TXT-8).
 */

export type Cycle = 'monthly' | 'annual'

export type Method = 'card' | 'pix' | 'boleto'

/** A discount the quote applies, with the reason it reads in the totals. */
export type QuoteDiscount = {
	key: string
	/** "2 meses grátis", "Cupom BEMVINDO20". */
	reason: string
	/** Cents taken off, positive. */
	amount: number
}

/** A quote as the checkout session froze it — the contract's figures. */
export type Quote = {
	cycle: Cycle
	/** The plan's price for one period, the hero figure. */
	price: number
	subtotal: number
	discounts: QuoteDiscount[]
	/** What is charged today. */
	total: number
	/** What each later period charges; differs from `total` after a coupon. */
	renewal: number
	/** When the second charge lands. */
	nextChargeAt: string
}

/** The plan every subscription screen sells. */
export const PLAN = {
	benefit:
		'Até 10 usuários, relatórios avançados e suporte prioritário por chat.',
	name: 'Acme Pro',
}

/** The coupon the checkout offers, as the catalogue returns it. */
export const COUPON = {
	code: 'BEMVINDO20',
	reason: 'Cupom BEMVINDO20 (20% na primeira cobrança)',
}

const MONTHLY: Quote = {
	cycle: 'monthly',
	discounts: [],
	nextChargeAt: '2026-12-23T12:00:00-03:00',
	price: 9900,
	renewal: 9900,
	subtotal: 9900,
	total: 9900,
}

const ANNUAL: Quote = {
	cycle: 'annual',
	discounts: [
		{
			amount: 19800,
			key: 'annual',
			reason: '2 meses grátis',
		},
	],
	nextChargeAt: '2027-11-23T12:00:00-03:00',
	price: 99000,
	renewal: 99000,
	subtotal: 118800,
	total: 99000,
}

/**
 * The quotes the contract answers, keyed by cycle and coupon. A showcase has
 * no server, so they are written out — and still never summed on the client.
 */
export const QUOTES: Record<Cycle, Record<'none' | 'coupon', Quote>> = {
	annual: {
		coupon: {
			...ANNUAL,
			discounts: [
				...ANNUAL.discounts,
				{
					amount: 19800,
					key: 'coupon',
					reason: COUPON.reason,
				},
			],
			total: 79200,
		},
		none: ANNUAL,
	},
	monthly: {
		coupon: {
			...MONTHLY,
			discounts: [
				{
					amount: 1980,
					key: 'coupon',
					reason: COUPON.reason,
				},
			],
			total: 7920,
		},
		none: MONTHLY,
	},
}

/**
 * The person buying. Signed in at `apps/auth` before paying, so the page
 * reads who is buying from the session, never from a field.
 */
export const BUYER = {
	email: 'melissa@example.com',
	name: 'Melissa Campos',
}

/** The customer changing a plan they already pay for. */
export const CUSTOMER = {
	cnpj: '98.765.432/0001-10',
	company: 'Padaria Estrela Ltda',
	email: 'ana@padariaestrela.example',
	name: 'Ana Souza',
}

/**
 * Brazilian formatting for every amount and date below it, and the library's
 * own words ("(opcional)", "Copiado") in Portuguese to match the copy.
 */
export function CheckoutFormat({ children }: { children: ReactNode }) {
	return (
		<FormatProvider
			format={{
				currency: 'brl',
				locale: 'pt-BR',
				timeZone: 'America/Sao_Paulo',
			}}
		>
			<TuryMessagesProvider messages={componentMessagesPtBr}>
				{children}
			</TuryMessagesProvider>
		</FormatProvider>
	)
}

/* ------------------------------------------------------------------ */
/* Shells                                                               */
/* ------------------------------------------------------------------ */

/**
 * The checkout's only chrome: back to whoever brought the person, the logo,
 * the theme. No navigation, no offer beside the one being paid.
 */
function TopBar({
	backLabel,
	onBack,
}: {
	backLabel?: string
	onBack?: () => void
}) {
	return (
		<Layout.Header
			bordered
			leftSection={
				<Flex
					align="center"
					gap="sm"
				>
					{backLabel ? (
						<Button
							ariaLabel={backLabel}
							onClick={onBack}
							size="icon-lg"
							variant="ghost"
						>
							<ArrowLeftIcon size={18} />
						</Button>
					) : null}
					<AcmeLogo />
				</Flex>
			}
			maxWidth="xl"
			rightSection={<ColorSchemeSwitcher size="sm" />}
		/>
	)
}

/**
 * The two-column page. `summary` is the full column a desktop shows on the
 * left; `compact` is the folded summary a phone shows first. Both are
 * composed by the screen, and the breakpoint tokens pick one: below `md` the
 * page is one column (compact, then payment); from `md` it is two.
 *
 * `notice` spans both columns, above them — a fallback the screen owes the
 * person (an invalid cycle that fell back to the default).
 */
export function CheckoutShell({
	backLabel = 'Voltar para Acme',
	compact,
	notice,
	onBack,
	payment,
	summary,
}: {
	backLabel?: string
	compact: ReactNode
	notice?: ReactNode
	onBack?: () => void
	payment: ReactNode
	summary: ReactNode
}) {
	return (
		<CheckoutFormat>
			<Layout
				height="fill"
				padding="sm"
			>
				<TopBar
					backLabel={backLabel}
					onBack={onBack}
				/>
				<Layout.Main>
					<Layout.Content
						maxWidth="lg"
						paddingVertical="lg"
					>
						<Flex
							align="stretch"
							direction="column"
							gap="lg"
						>
							{notice}
							<Grid
								align="start"
								columns={{
									base: 1,
									md: 2,
								}}
								gap="xl"
							>
								<Box>
									<Box hideBelow="md">{summary}</Box>
									<Box hideAbove="md">{compact}</Box>
								</Box>
								<Box>{payment}</Box>
							</Grid>
						</Flex>
					</Layout.Content>
				</Layout.Main>
			</Layout>
		</CheckoutFormat>
	)
}

/**
 * One thing in the middle under the same top bar: a result, a plan that does
 * not exist, a checkout that could not open. The column is the narrow one a
 * message needs; on a phone it is the screen's width minus the gutter.
 */
export function MessageShell({
	backLabel,
	children,
}: {
	backLabel?: string
	children: ReactNode
}) {
	return (
		<CheckoutFormat>
			<Layout
				height="fill"
				padding="sm"
				variant="centered"
			>
				<TopBar backLabel={backLabel} />
				<Layout.Main>
					<Layout.Content maxWidth="sm">
						<Flex
							align="stretch"
							direction="column"
							gap="lg"
						>
							{children}
						</Flex>
					</Layout.Content>
				</Layout.Main>
			</Layout>
		</CheckoutFormat>
	)
}

/* ------------------------------------------------------------------ */
/* The summary column                                                   */
/* ------------------------------------------------------------------ */

const PERIOD: Record<Cycle, string> = {
	annual: 'por ano',
	monthly: 'por mês',
}

const BILLED: Record<Cycle, string> = {
	annual: 'Cobrado anualmente',
	monthly: 'Cobrado mensalmente',
}

/** Eyebrow, plan name, the hero price with its period, one benefit line. */
export function SummaryHeading({
	benefit = PLAN.benefit,
	eyebrow = 'Assinatura',
	name = PLAN.name,
	period,
	price,
}: {
	benefit?: string
	eyebrow?: string
	name?: string
	period: string
	price: number
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<Typography
				component="p"
				size="sm"
				variant="muted"
				weight="medium"
			>
				{eyebrow}
			</Typography>
			<Typography
				component="h1"
				size="3xl"
				weight="bold"
			>
				{name}
			</Typography>
			<Flex
				align="baseline"
				gap="sm"
				wrap="wrap"
			>
				<MoneyText
					size="5xl"
					tabular
					value={price}
					weight="bold"
				/>
				<Typography
					component="span"
					size="base"
					variant="muted"
				>
					{period}
				</Typography>
			</Flex>
			<Typography
				component="p"
				size="base"
				variant="muted"
			>
				{benefit}
			</Typography>
		</Flex>
	)
}

/**
 * The cycle as one switch: on is the annual, with its saving as a badge and
 * the annual price beside it. Changing it reprices the summary in place.
 * `disabledReason` holds the cycle still (a Pix code already issued for it).
 */
export function CycleSwitch({
	cycle,
	disabledReason,
	onChange,
}: {
	cycle: Cycle
	disabledReason?: string
	onChange: (cycle: Cycle) => void
}) {
	return (
		<Flex
			align="center"
			gap="sm"
			justify="between"
			wrap="wrap"
		>
			<Flex
				align="center"
				gap="sm"
				wrap="wrap"
			>
				<Switch
					checked={cycle === 'annual'}
					disabledReason={disabledReason}
					label="Pagar anualmente"
					onCheckedChange={(annual) => onChange(annual ? 'annual' : 'monthly')}
				/>
				<Badge variant="success">2 meses grátis</Badge>
			</Flex>
			<Typography
				component="span"
				noWrap
				size="sm"
				variant="muted"
			>
				<MoneyText
					inheritColor
					size="inherit"
					value={QUOTES.annual.none.price}
				/>{' '}
				por ano
			</Typography>
		</Flex>
	)
}

/** The plan as a line of the order, with the cycle switch under it. */
export function LineItem({
	amount,
	children,
	detail,
	name,
}: {
	amount: number
	children?: ReactNode
	detail: string
	name: string
}) {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<Flex
						align="start"
						gap="md"
						justify="between"
					>
						<Flex
							align="stretch"
							direction="column"
							gap="none"
						>
							<Typography
								component="p"
								size="sm"
								weight="semibold"
							>
								{name}
							</Typography>
							<Typography
								component="p"
								size="sm"
								variant="muted"
							>
								{detail}
							</Typography>
						</Flex>
						<MoneyText
							size="sm"
							value={amount}
							weight="medium"
						/>
					</Flex>
					{children ? (
						<>
							<Separator />
							{children}
						</>
					) : null}
				</Flex>
			</Card.Content>
		</Card>
	)
}

/**
 * One row of the totals: a label against an amount. `tone` names the
 * amount's colour — `positive` paints a discount (a negative amount) green.
 */
export function SummaryLine({
	amount,
	children,
	strong,
	tone,
}: {
	amount: ReactNode
	children: ReactNode
	strong?: boolean
	tone?: MoneyTextTone
}) {
	return (
		<Flex
			align="baseline"
			gap="md"
			justify="between"
		>
			<Typography
				component="span"
				size={strong ? 'lg' : 'sm'}
				variant={strong ? 'default' : 'muted'}
				weight={strong ? 'semibold' : 'normal'}
			>
				{children}
			</Typography>
			{typeof amount === 'number' ? (
				<MoneyText
					size={strong ? 'xl' : 'sm'}
					tabular
					tone={tone}
					value={amount}
					weight={strong ? 'bold' : 'normal'}
				/>
			) : (
				amount
			)}
		</Flex>
	)
}

/** A line of the totals that is not the plan: a proration credit or charge. */
export type ExtraLine = {
	key: string
	label: string
	/** Cents; negative for a credit. */
	amount: number
}

/**
 * Subtotal → each discount with its reason → "Total hoje". The discount is a
 * negative amount painted as good news: green, through MoneyText's `tone`.
 */
export function Totals({
	discounts = [],
	lines = [],
	subtotal,
	total,
	totalLabel = 'Total hoje',
}: {
	discounts?: QuoteDiscount[]
	lines?: ExtraLine[]
	subtotal?: number
	total: number
	totalLabel?: string
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			{lines.map((line) => (
				<SummaryLine
					amount={line.amount}
					key={line.key}
				>
					{line.label}
				</SummaryLine>
			))}
			{subtotal !== undefined ? (
				<SummaryLine amount={subtotal}>Subtotal</SummaryLine>
			) : null}
			{discounts.map((discount) => (
				<SummaryLine
					amount={-discount.amount}
					key={discount.key}
					tone="positive"
				>
					{`Desconto (${discount.reason})`}
				</SummaryLine>
			))}
			<Separator spacing="sm" />
			<SummaryLine
				amount={total}
				strong
			>
				{totalLabel}
			</SummaryLine>
		</Flex>
	)
}

/**
 * What happens after today, in one sentence: the recurrence, or that there is
 * none. Pix and boleto are one-off payments for the period — they never
 * renew by themselves.
 */
export function Recurrence({
	method,
	quote,
}: {
	method: Method
	quote: Quote
}) {
	const renewal = (
		<MoneyText
			inheritColor
			size="inherit"
			value={quote.renewal}
		/>
	)

	if (method !== 'card') {
		return (
			<Typography
				component="p"
				size="sm"
				variant="muted"
			>
				Pagamento único de {renewal}{' '}
				{quote.cycle === 'annual' ? 'por 12 meses' : 'por 1 mês'}. Não renova
				automaticamente — avisamos antes de vencer.
			</Typography>
		)
	}

	const discounted = quote.total !== quote.renewal

	return (
		<Typography
			component="p"
			size="sm"
			variant="muted"
		>
			{discounted ? (
				<>
					Depois, {renewal} {quote.cycle === 'annual' ? 'por ano' : 'todo mês'}{' '}
					a partir de{' '}
					<DateText
						inheritColor
						size="inherit"
						value={quote.nextChargeAt}
					/>
					.
				</>
			) : (
				<>
					Cobrança de {renewal}{' '}
					{quote.cycle === 'annual'
						? 'por ano, renovada automaticamente.'
						: 'todo mês.'}
				</>
			)}{' '}
			Cancele quando quiser, onde assinou.
		</Typography>
	)
}

/** The plan's whole summary for a quote: heading, line item, totals, recurrence. */
export function QuoteSummary({
	cycleControl,
	method,
	notice,
	quote,
}: {
	cycleControl?: ReactNode
	method: Method
	notice?: ReactNode
	quote: Quote
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="xl"
		>
			<SummaryHeading
				period={PERIOD[quote.cycle]}
				price={quote.price}
			/>
			{notice}
			<LineItem
				amount={quote.price}
				detail={BILLED[quote.cycle]}
				name={PLAN.name}
			>
				{cycleControl}
			</LineItem>
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<Totals
					discounts={quote.discounts}
					subtotal={quote.subtotal}
					total={quote.total}
				/>
				<Recurrence
					method={method}
					quote={quote}
				/>
			</Flex>
		</Flex>
	)
}

/**
 * The summary a phone shows first: the plan and today's total on one row,
 * the rest folded under it. `defaultOpen` is the expanded state.
 */
export function CompactSummary({
	children,
	defaultOpen,
	title,
	total,
}: {
	children: ReactNode
	defaultOpen?: boolean
	title: string
	total: number
}) {
	return (
		<Card size="sm">
			<Card.Content>
				<Collapsible defaultOpen={defaultOpen}>
					<Collapsible.Trigger
						description="Total hoje"
						indicator
						rightSection={
							<MoneyText
								size="lg"
								tabular
								value={total}
								weight="bold"
							/>
						}
					>
						{title}
					</Collapsible.Trigger>
					<Collapsible.Panel>
						<Box paddingY="md">{children}</Box>
					</Collapsible.Panel>
				</Collapsible>
			</Card.Content>
		</Card>
	)
}

/** The quote folded for a phone: the cycle switch, totals and recurrence. */
export function CompactQuote({
	cycleControl,
	defaultOpen,
	method,
	quote,
}: {
	cycleControl?: ReactNode
	defaultOpen?: boolean
	method: Method
	quote: Quote
}) {
	return (
		<CompactSummary
			defaultOpen={defaultOpen}
			title={`${PLAN.name} · ${quote.cycle === 'annual' ? 'Anual' : 'Mensal'}`}
			total={quote.total}
		>
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				{cycleControl}
				<Totals
					discounts={quote.discounts}
					subtotal={quote.subtotal}
					total={quote.total}
				/>
				<Recurrence
					method={method}
					quote={quote}
				/>
			</Flex>
		</CompactSummary>
	)
}

/**
 * The summary while the plan loads: the shape of the price and the totals,
 * and no figure at all — a default price shown first is a price the person
 * does not pay.
 */
export function SummarySkeleton() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="xl"
		>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Skeleton
					height="xs"
					width="sm"
				/>
				<Skeleton
					height="md"
					width="md"
				/>
				<Skeleton
					height="lg"
					width="lg"
				/>
				<Skeleton shape="text" />
			</Flex>
			<Skeleton height="xl" />
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Skeleton shape="text" />
				<Skeleton shape="text" />
				<Skeleton height="md" />
			</Flex>
		</Flex>
	)
}

/** The phone's folded summary while the plan loads: no total yet. */
export function CompactSummarySkeleton() {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="center"
					gap="md"
					justify="between"
				>
					<Skeleton
						height="sm"
						width="md"
					/>
					<Skeleton
						height="sm"
						width="sm"
					/>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/* ------------------------------------------------------------------ */
/* The payment column                                                   */
/* ------------------------------------------------------------------ */

const METHOD_TITLE: Record<Method, string> = {
	boleto: 'Pagar com boleto',
	card: 'Pagar com cartão',
	pix: 'Pagar com Pix',
}

/** The payment column's title, named by the method in use. */
export function PaymentTitle({
	children,
	method,
}: {
	children?: string
	method?: Method
}) {
	return (
		<Typography
			component="h2"
			size="2xl"
			weight="bold"
		>
			{children ?? (method ? METHOD_TITLE[method] : '')}
		</Typography>
	)
}

/** Who is paying, from the session: the address and the way out (Sair). */
export function Identity({ email }: { email: string }) {
	return (
		<Card size="sm">
			<Card.Content>
				<Flex
					align="center"
					gap="md"
					justify="between"
				>
					<Typography
						component="span"
						size="sm"
						truncate
					>
						{email}
					</Typography>
					<Button
						size="lg"
						variant="link"
					>
						Sair
					</Button>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/**
 * The methods as tabs, each with its own condition. A method the cycle does
 * not offer stays in the rail, inert, with the reason (`pixReason`).
 */
export function MethodTabs({
	children,
	methods = [
		'card',
		'pix',
		'boleto',
	],
	onChange,
	pixReason,
	value,
}: {
	children: ReactNode
	methods?: Method[]
	onChange: (method: Method) => void
	pixReason?: string
	value: Method
}) {
	return (
		<Tabs
			onChange={(next) => onChange(next as Method)}
			value={value}
			variant="pill"
		>
			<Tabs.List ariaLabel="Forma de pagamento">
				{methods.includes('card') ? (
					<Tabs.Trigger
						icon={<CreditCardIcon size={16} />}
						value="card"
					>
						Cartão
					</Tabs.Trigger>
				) : null}
				{methods.includes('pix') ? (
					<Tabs.Trigger
						disabledReason={pixReason}
						icon={<PixIcon size={16} />}
						value="pix"
					>
						Pix
					</Tabs.Trigger>
				) : null}
				{methods.includes('boleto') ? (
					<Tabs.Trigger
						icon={<ReceiptIcon size={16} />}
						value="boleto"
					>
						Boleto
					</Tabs.Trigger>
				) : null}
			</Tabs.List>
			<Tabs.Content value={value}>
				<Box paddingY="md">{children}</Box>
			</Tabs.Content>
		</Tabs>
	)
}

/** The errors a field can show, once, in the field (FRM-9: never repeated). */
export type CardFieldErrors = {
	number?: string
	expiry?: string
}

/** What the card fields hold, as typed. */
type CardValues = {
	number: string
	expiry: string
	securityCode: string
	name: string
}

const digitsOf = (value: string) => value.replace(/\D/g, '').length

/**
 * Enough typed to send — the provider still checks the card itself. A
 * short form, so the primary waits for it with the reason (UST-8).
 */
function isCardComplete(card: CardValues): boolean {
	return (
		digitsOf(card.number) === 16 &&
		digitsOf(card.expiry) === 4 &&
		digitsOf(card.securityCode) >= 3 &&
		card.name.trim() !== ''
	)
}

/**
 * Number, expiry, CVC and the printed name. These stand in for the payment
 * provider's own fields — the structure is ours, the inputs are theirs.
 * `installments` sits under the name, for a one-off purchase that splits.
 */
export function CardFields({
	errors,
	filled,
	installments,
	onCompleteChange,
}: {
	errors?: CardFieldErrors
	filled?: boolean
	installments?: ReactNode
	/**
	 * Fires as the person types, with whether every field holds enough to
	 * send: the pay button stays inert with the reason until it does (UST-8).
	 */
	onCompleteChange?: (complete: boolean) => void
}) {
	const typed = filled || errors
	const [card, setCard] = useState<CardValues>(() => ({
		expiry: errors?.expiry ? '08/24' : typed ? '08/29' : '',
		name: typed ? 'MARINA COSTA' : '',
		number: errors?.number
			? '4111 1111 11'
			: typed
				? '4000 0000 0000 0002'
				: '',
		securityCode: typed ? '123' : '',
	}))
	const change = (key: keyof CardValues) => (value: string | null) => {
		const next = {
			...card,
			[key]: value ?? '',
		}
		setCard(next)
		onCompleteChange?.(isCardComplete(next))
	}

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Form.Field
				error={errors?.number}
				label="Número do cartão"
			>
				<MaskInput
					autoComplete="cc-number"
					defaultValue={card.number || undefined}
					inputMode="numeric"
					mask="0000 0000 0000 0000"
					onChange={change('number')}
					placeholder="1234 1234 1234 1234"
					rightSection={<CreditCardIcon size={16} />}
				/>
			</Form.Field>
			<Grid
				columns={2}
				gap="md"
			>
				<Form.Field
					error={errors?.expiry}
					label="Validade"
				>
					<MaskInput
						autoComplete="cc-exp"
						defaultValue={card.expiry || undefined}
						inputMode="numeric"
						mask="00/00"
						onChange={change('expiry')}
						placeholder="MM/AA"
					/>
				</Form.Field>
				<Form.Field label="Código de segurança">
					<MaskInput
						autoComplete="cc-csc"
						defaultValue={card.securityCode || undefined}
						inputMode="numeric"
						mask="0000"
						onChange={change('securityCode')}
						placeholder="123"
					/>
				</Form.Field>
			</Grid>
			<Form.Field label="Nome impresso no cartão">
				<Input
					autoComplete="cc-name"
					defaultValue={card.name || undefined}
					onChange={change('name')}
					placeholder="MARINA COSTA"
				/>
			</Form.Field>
			{installments}
		</Flex>
	)
}

/**
 * The Pix condition before the code exists: what paying does and that it
 * does not renew by itself.
 */
export function PixCondition({ dueMinutes = 30 }: { dueMinutes?: number }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<Typography
				component="p"
				size="sm"
			>
				{`O código vale por ${dueMinutes} minutos depois de gerado. Pague no app do banco com o QR ou o copia e cola; esta tela avança sozinha quando o pagamento cair.`}
			</Typography>
		</Flex>
	)
}

/** The boleto condition: due date, when access starts, the next one. */
export function BoletoCondition() {
	return (
		<Typography
			component="p"
			size="sm"
		>
			O boleto vence em 3 dias úteis. O acesso começa quando o banco confirmar o
			pagamento, em até 1 dia útil. Não renova sozinho: enviamos o próximo
			boleto por e-mail 10 dias antes de vencer.
		</Typography>
	)
}

/** The sentence that says what pressing the primary authorises. */
export function Consent({ children }: { children: ReactNode }) {
	return (
		<Typography
			component="p"
			size="sm"
			variant="muted"
		>
			{children}
		</Typography>
	)
}

/** The legal links, right under the primary. */
export function LegalLinks() {
	return (
		<Flex
			align="center"
			gap="md"
			wrap="wrap"
		>
			<Button
				href="#termos"
				size="lg"
				variant="link-muted"
			>
				Termos de uso
			</Button>
			<Button
				href="#privacidade"
				size="lg"
				variant="link-muted"
			>
				Política de privacidade
			</Button>
			<Flex
				align="center"
				gap="xs"
			>
				<LockIcon size={14} />
				<Typography
					component="span"
					size="xs"
					variant="muted"
				>
					Pagamento processado por Acme Pay
				</Typography>
			</Flex>
		</Flex>
	)
}

/**
 * The one primary. Sending, it shows the spinner, keeps its label and is
 * inert (UST-6, FRM-7); blocked, it stays visible and says why (UST-8).
 * On a phone the total is repeated right above it, so nobody scrolls up to
 * learn what they are paying.
 */
export function PayButton({
	children,
	disabledReason,
	leftSection,
	loading,
	onClick,
	total,
}: {
	children: string
	disabledReason?: string
	leftSection?: ReactNode
	loading?: boolean
	onClick?: () => void
	/** Today's total, repeated beside the button below `md`. */
	total?: number
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			{total !== undefined ? (
				<Box hideAbove="md">
					<SummaryLine
						amount={total}
						strong
					>
						Total hoje
					</SummaryLine>
				</Box>
			) : null}
			<Button
				block
				disabledReason={disabledReason}
				leftSection={leftSection}
				loading={loading}
				onClick={onClick}
				size="lg"
				type="submit"
			>
				{children}
			</Button>
		</Flex>
	)
}

/** The payment fields while the plan loads: their shape, no button yet. */
export function PaymentSkeleton() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Skeleton height="lg" />
			<Skeleton height="lg" />
			<Grid
				columns={2}
				gap="md"
			>
				<Skeleton height="lg" />
				<Skeleton height="lg" />
			</Grid>
			<Skeleton height="lg" />
		</Flex>
	)
}

/**
 * A form-wide answer of the server, at the top of the payment column, above
 * the form (FRM-9): the dictionary's sentence for the code (FRM-11). `action`
 * is the way out the code offers, in the alert: beside the sentence while
 * the alert is wide, under it once narrower than 28rem (`auto`). `below`
 * when the action is the screen's whole way forward (the Pix that failed to
 * generate: two buttons beside the sentence crush it to a narrow column).
 */
export function FormError({
	action,
	actionPlacement = 'auto',
	code,
}: {
	action?: ReactNode
	actionPlacement?: AlertActionPlacement
	code: CheckoutErrorCode
}) {
	const text = ERRORS[code]

	return (
		<Alert
			actionPlacement={actionPlacement}
			variant="destructive"
		>
			<Alert.Icon>
				<CircleAlertIcon size={16} />
			</Alert.Icon>
			<Alert.Title>{text.title}</Alert.Title>
			<Alert.Description>{text.description}</Alert.Description>
			{action ? <Alert.Action>{action}</Alert.Action> : null}
		</Alert>
	)
}

/** Offline (UST-12): what was typed stays, nothing is sent by itself. */
export function OfflineNotice() {
	return (
		<Alert variant="warning">
			<Alert.Icon>
				<CloudOffIcon size={16} />
			</Alert.Icon>
			<Alert.Title>{OFFLINE.title}</Alert.Title>
			<Alert.Description>{OFFLINE.description}</Alert.Description>
		</Alert>
	)
}

/* ------------------------------------------------------------------ */
/* Pix                                                                  */
/* ------------------------------------------------------------------ */

const SECOND_MILLISECONDS = 1000

/**
 * The Pix code's life, as the payment read answers it. `copied` renders as
 * `waiting`: the confirmation is CopyButton's own, shown for two seconds
 * after the click.
 */
export type PixState = 'waiting' | 'expired' | 'error'

/**
 * The Pix to pay: the QR, the amount, the copia e cola with a button that
 * confirms the copy (CopyButton's own "Copiado"), the countdown and the
 * sentence that the screen moves on by itself. Expired, the QR keeps its
 * frame under a veil ("Código expirado") and the primary right under it is
 * "Gerar novo código"; failed to generate, the dictionary's sentence with a
 * retry and the way to another method.
 */
export function PixPanel({
	amount,
	code,
	onOtherMethod,
	onRegenerate,
	state,
	validitySeconds = 1778,
}: {
	amount: number
	code: string
	onOtherMethod?: () => void
	onRegenerate?: () => void
	state: PixState
	/** What is left of the code's life when the screen opens. */
	validitySeconds?: number
}) {
	const [left, setLeft] = useState(validitySeconds)

	useInterval(
		() => setLeft((current) => Math.max(0, current - 1)),
		state === 'waiting' ? SECOND_MILLISECONDS : null,
	)

	if (state === 'error') {
		return (
			<FormError
				action={
					<Flex
						gap="sm"
						wrap="wrap"
					>
						<Button
							leftSection={<RefreshCwIcon size={16} />}
							onClick={onRegenerate}
							size="lg"
						>
							Tentar de novo
						</Button>
						<Button
							onClick={onOtherMethod}
							size="lg"
							variant="outline"
						>
							Pagar com cartão
						</Button>
					</Flex>
				}
				actionPlacement="below"
				code="payment.pix_unavailable"
			/>
		)
	}

	const amountRow = (
		<Flex
			align="baseline"
			gap="md"
			justify="between"
		>
			<Typography
				component="span"
				size="sm"
				variant="muted"
			>
				Valor
			</Typography>
			<MoneyText
				size="2xl"
				tabular
				value={amount}
				weight="bold"
			/>
		</Flex>
	)

	if (state === 'expired') {
		return (
			<Card>
				<Card.Content>
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<Flex justify="center">
							{/* Veiled, it no longer scans: smaller than the live code, so on
							a phone "Gerar novo código" stays in the first screen. */}
							<QrCode
								label="QR Code Pix expirado"
								size="md"
								value={code}
								veil={
									<Flex
										align="center"
										direction="column"
										gap="xs"
									>
										<ClockIcon size={24} />
										<Typography
											align="center"
											component="span"
											size="base"
											weight="semibold"
										>
											Código expirado
										</Typography>
									</Flex>
								}
							/>
						</Flex>
						{amountRow}
						<Typography
							component="p"
							size="sm"
							variant="muted"
						>
							Nada foi cobrado. Gere um novo código para pagar o mesmo valor; o
							anterior não funciona mais.
						</Typography>
						<Button
							block
							leftSection={<QrCodeIcon size={16} />}
							onClick={onRegenerate}
							size="lg"
						>
							Gerar novo código
						</Button>
					</Flex>
				</Card.Content>
			</Card>
		)
	}

	return (
		<Card>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="lg"
				>
					<Flex justify="center">
						<QrCode
							label="QR Code Pix deste pagamento"
							size="lg"
							value={code}
						/>
					</Flex>
					{amountRow}
					<Form.Field label="Pix copia e cola">
						<Input
							readOnly
							value={code}
						/>
					</Form.Field>
					<CopyButton
						block
						data-testid="pix-copy"
						label="Copiar código"
						size="lg"
						value={code}
						variant="default"
					/>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<Typography
							component="p"
							size="sm"
						>
							Este código vale por{' '}
							<Typography
								component="span"
								size="inherit"
								tabular
								weight="semibold"
							>
								{countdown(left)}
							</Typography>
							. Assim que o pagamento cair, esta tela avança sozinha.
						</Typography>
						<Progress
							ariaLabel="Tempo restante do código Pix"
							size="sm"
							value={(left / 1800) * 100}
						/>
					</Flex>
					<Flex
						align="center"
						gap="sm"
					>
						<Loader
							label="Esperando o pagamento"
							size="sm"
						/>
						<Typography
							component="span"
							size="sm"
							variant="muted"
						>
							Esperando o pagamento…
						</Typography>
					</Flex>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** Why the cycle cannot change while a Pix code is alive. */
export const CYCLE_LOCKED = REASONS.cycleLocked

/* ------------------------------------------------------------------ */
/* Results                                                              */
/* ------------------------------------------------------------------ */

/**
 * A result's headline: an icon, what happened and what comes next. The title
 * is sentence case at a size whose line height leaves room for accents on a
 * second line ("Pagamento não concluído" wraps on a phone).
 */
export function ResultHeadline({
	description,
	icon,
	title,
}: {
	description: ReactNode
	icon: ReactNode
	title: string
}) {
	return (
		<Flex
			align="center"
			direction="column"
			gap="md"
		>
			{icon}
			<Typography
				align="center"
				component="h1"
				size="2xl"
				weight="bold"
			>
				{title}
			</Typography>
			<Typography
				align="center"
				component="p"
				size="base"
				variant="muted"
			>
				{description}
			</Typography>
		</Flex>
	)
}
