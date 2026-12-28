import {
	ArrowRightIcon,
	CircleAlertIcon,
	CircleCheckIcon,
	CreditCardIcon,
	InfoIcon,
	LogInIcon,
	PlusIcon,
	TagIcon,
	UserPlusIcon,
} from '@turystack/react-icons'
import {
	Alert,
	Box,
	Button,
	Card,
	Collapsible,
	CopyButton,
	DateText,
	DocumentInput,
	Flex,
	Form,
	Grid,
	Input,
	MoneyText,
	Radio,
	Tag,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import {
	BoletoCondition,
	BUYER,
	type CardFieldErrors,
	CardFields,
	CheckoutShell,
	COUPON,
	CompactQuote,
	CompactSummary,
	CompactSummarySkeleton,
	Consent,
	CUSTOMER,
	CYCLE_LOCKED,
	type Cycle,
	CycleSwitch,
	FormError,
	Identity,
	LegalLinks,
	LineItem,
	type Method,
	MethodTabs,
	OfflineNotice,
	PayButton,
	PaymentSkeleton,
	PaymentTitle,
	PixCondition,
	PixPanel,
	type PixState,
	PLAN,
	QUOTES,
	type Quote,
	QuoteSummary,
	ResultHeadline,
	SummaryHeading,
	SummarySkeleton,
	Totals,
} from '@/components/audiences/checkout/checkout-shared'
import {
	ERRORS,
	NO_CONNECTION,
	REASONS,
	signInHref,
} from '@/components/audiences/checkout/copy'

/**
 * The subscription checkout (15-checkout): one page, the summary on the left
 * and the payment on the right, one column on a phone with the compact
 * summary first and the total repeated beside the pay button. Every state is
 * a variant of that page, so the same slot is compared across them.
 *
 * Checkout never signs anyone in: it is a client of `apps/auth`. With no
 * session the payment column hands the person to auth with the return path
 * and the reason, and they come back to the same plan and cycle (PRM-3). With
 * a session the identity is the e-mail and "Sair".
 *
 * The cycle, the coupon and the method are live state seeded from the
 * variant, so the switch reprices the summary — from the contract's quotes,
 * never summed here — and the tabs retitle the payment column.
 */
export type CheckoutVariant =
	| 'card'
	| 'annual'
	| 'coupon-applied'
	| 'pix'
	| 'pix-monthly'
	| 'boleto'
	| 'sign-in-to-continue'
	| 'loading'
	| 'submitting'
	| 'validation-errors'
	| 'card-declined'
	| 'too-many-attempts'
	| 'offline'
	| 'invalid-cycle'
	| 'summary-expanded'
	| 'upgrade-proration'
	| 'downgrade-scheduled'
	| 'interval-change'
	| 'saved-method'

/** The Pix and boleto states, after the code or the boleto exists. */
export type PendingStage =
	| {
			kind: 'pix'
			pix: PixState
	  }
	| {
			kind: 'pix-paid'
	  }
	| {
			kind: 'boleto-issued'
	  }

/** What one variant of the first purchase starts as. */
export type Scenario = {
	cycle: Cycle
	method: Method
	/** No session: the payment column is the hand-off to auth. */
	anonymous?: boolean
	coupon?: boolean
	/** The plan read is still in flight. */
	loading?: boolean
	submitting?: boolean
	fieldErrors?: CardFieldErrors
	/** Filled card fields, as the person left them. */
	filled?: boolean
	declined?: boolean
	rateLimited?: boolean
	offline?: boolean
	/** The link asked for a cycle the plan does not have. */
	invalidCycle?: boolean
	/** The phone's folded summary starts open. */
	expanded?: boolean
	/** After the code or the boleto was issued. */
	pending?: PendingStage
}

const SCENARIOS: Partial<Record<CheckoutVariant, Scenario>> = {
	annual: {
		cycle: 'annual',
		method: 'card',
	},
	boleto: {
		cycle: 'annual',
		method: 'boleto',
	},
	card: {
		cycle: 'monthly',
		method: 'card',
	},
	'card-declined': {
		cycle: 'annual',
		declined: true,
		filled: true,
		method: 'card',
	},
	'coupon-applied': {
		coupon: true,
		cycle: 'monthly',
		method: 'card',
	},
	'invalid-cycle': {
		cycle: 'monthly',
		invalidCycle: true,
		method: 'card',
	},
	loading: {
		cycle: 'monthly',
		loading: true,
		method: 'card',
	},
	offline: {
		cycle: 'monthly',
		filled: true,
		method: 'card',
		offline: true,
	},
	pix: {
		cycle: 'annual',
		method: 'pix',
	},
	'pix-monthly': {
		cycle: 'monthly',
		method: 'card',
	},
	'sign-in-to-continue': {
		anonymous: true,
		cycle: 'annual',
		method: 'card',
	},
	submitting: {
		cycle: 'monthly',
		filled: true,
		method: 'card',
		submitting: true,
	},
	'summary-expanded': {
		cycle: 'annual',
		expanded: true,
		method: 'card',
	},
	'too-many-attempts': {
		cycle: 'monthly',
		filled: true,
		method: 'card',
		rateLimited: true,
	},
	'validation-errors': {
		cycle: 'monthly',
		fieldErrors: {
			expiry: 'Este cartão venceu. Use um cartão dentro da validade.',
			number: 'Confira o número do cartão: faltam dígitos.',
		},
		method: 'card',
	},
}

/**
 * A Pix "copia e cola" in the EMV BR Code layout — merchant account under
 * br.gov.bcb.pix, BRL (986), txid ACMEPRO48213. The key is the RFC 4122
 * example UUID, so it is well formed and pays no one.
 */
const PIX_CODE =
	'00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-4266141740005204000053039865406990.005802BR5920ACME TECNOLOGIA LTDA6009SAO PAULO62160512ACMEPRO4821363047E8D'

const BOLETO_LINE = '34191.79001 01043.510047 91020.150008 1 10480000099000'

/* ------------------------------------------------------------------ */
/* Coupon                                                               */
/* ------------------------------------------------------------------ */

/**
 * "Adicionar cupom", folded: a link that opens a code field and Aplicar.
 * Aplicar is inert with the reason until there is a code to send.
 */
function CouponField({
	applied,
	onChange,
}: {
	applied: boolean
	onChange: (applied: boolean) => void
}) {
	const [code, setCode] = useState('')

	if (applied) {
		return (
			<Flex
				align="center"
				gap="sm"
				wrap="wrap"
			>
				<Tag
					icon={<TagIcon size={12} />}
					onRemove={() => onChange(false)}
					variant="success"
				>
					{COUPON.code}
				</Tag>
				<Typography
					component="span"
					size="sm"
					variant="muted"
				>
					20% de desconto na primeira cobrança
				</Typography>
			</Flex>
		)
	}

	return (
		<Collapsible>
			<Collapsible.Trigger
				indicator
				leftSection={<TagIcon size={14} />}
			>
				Adicionar cupom
			</Collapsible.Trigger>
			<Collapsible.Panel>
				<Box paddingY="sm">
					<Flex
						align="end"
						gap="sm"
					>
						<Box grow>
							<Form.Field label="Código do cupom">
								<Input
									autoComplete="off"
									onChange={(value) => setCode(value ?? '')}
									placeholder="BEMVINDO20"
									value={code}
								/>
							</Form.Field>
						</Box>
						<Button
							disabledReason={
								code.trim()
									? undefined
									: 'Digite o código do cupom para aplicar.'
							}
							onClick={() => onChange(true)}
							size="lg"
							variant="outline"
						>
							Aplicar
						</Button>
					</Flex>
				</Box>
			</Collapsible.Panel>
		</Collapsible>
	)
}

/* ------------------------------------------------------------------ */
/* The first purchase                                                   */
/* ------------------------------------------------------------------ */

/** Nome and CPF: what a boleto is registered under. */
function BoletoFields() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Grid
				columns={{
					base: 1,
					sm: 2,
				}}
				gap="md"
			>
				<Form.Field label="Nome completo">
					<Input
						autoComplete="name"
						defaultValue={BUYER.name}
						placeholder="Melissa Campos"
					/>
				</Form.Field>
				<Form.Field label="CPF">
					<DocumentInput variant="cpf" />
				</Form.Field>
			</Grid>
			<BoletoCondition />
		</Flex>
	)
}

/** What pressing the primary authorises, per method. */
function consentOf(method: Method, quote: Quote): ReactNode {
	const total = (
		<MoneyText
			inheritColor
			size="inherit"
			value={quote.total}
		/>
	)

	if (method === 'pix') {
		return (
			<>
				Ao gerar o código, você concorda em pagar {total} por{' '}
				{quote.cycle === 'annual' ? '12 meses' : '1 mês'} de acesso, sem
				renovação automática.
			</>
		)
	}
	if (method === 'boleto') {
		return (
			<>
				Ao gerar o boleto, você concorda em pagar {total} até o vencimento, sem
				renovação automática.
			</>
		)
	}

	return (
		<>
			Ao assinar, você autoriza a cobrança de {total} hoje e de{' '}
			<MoneyText
				inheritColor
				size="inherit"
				value={quote.renewal}
			/>{' '}
			{quote.cycle === 'annual' ? 'por ano' : 'todo mês'} no cartão informado,
			até cancelar.
		</>
	)
}

const PRIMARY: Record<Method, string> = {
	boleto: 'Gerar boleto',
	card: 'Assinar',
	pix: 'Gerar código Pix',
}

/** The hand-off to `apps/auth`: the reason, the way there and back. */
function SignInToContinue({ cycle }: { cycle: Cycle }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="lg"
		>
			<PaymentTitle>Entrar para continuar</PaymentTitle>
			<Typography
				component="p"
				size="base"
				variant="muted"
			>
				Identifique a sua conta para concluir a assinatura. Você volta para este
				plano e este ciclo; nada é cobrado antes de você confirmar.
			</Typography>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Button
					block
					href={signInHref(cycle)}
					leftSection={<LogInIcon size={16} />}
					size="lg"
				>
					Entrar para continuar
				</Button>
				<Button
					block
					href={`${signInHref(cycle)}&mode=sign-up`}
					leftSection={<UserPlusIcon size={16} />}
					size="lg"
					variant="outline"
				>
					Criar conta
				</Button>
			</Flex>
			<LegalLinks />
		</Flex>
	)
}

/** Paid by Pix: the screen moved on by itself. */
function PixPaid() {
	return (
		<Card>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="lg"
				>
					<ResultHeadline
						description={`Sua assinatura está ativa. Enviamos o recibo para ${BUYER.email}.`}
						icon={<CircleCheckIcon size={40} />}
						title="Pagamento recebido"
					/>
					<Button
						block
						rightSection={<ArrowRightIcon size={16} />}
						size="lg"
					>
						Ir para o app
					</Button>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** The boleto issued: amount, due date, the line to copy and the PDF. */
function BoletoIssued({ amount }: { amount: number }) {
	return (
		<Card>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="lg"
				>
					<Grid
						columns={2}
						gap="md"
					>
						<Flex
							align="stretch"
							direction="column"
							gap="xs"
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
								value={amount}
								weight="bold"
							/>
						</Flex>
						<Flex
							align="stretch"
							direction="column"
							gap="xs"
						>
							<Typography
								component="span"
								size="sm"
								variant="muted"
							>
								Vencimento
							</Typography>
							<DateText
								size="2xl"
								value="2026-11-26T12:00:00-03:00"
								weight="bold"
							/>
						</Flex>
					</Grid>
					<Form.Field label="Linha digitável">
						<Input
							readOnly
							value={BOLETO_LINE}
						/>
					</Form.Field>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<CopyLine value={BOLETO_LINE.replace(/\D/g, '')} />
						<Button
							block
							size="lg"
							variant="outline"
						>
							Baixar PDF
						</Button>
					</Flex>
					<Typography
						component="p"
						size="sm"
						variant="muted"
					>
						O banco confirma em até 1 dia útil depois do pagamento. Avisamos por
						e-mail, e esta tela avança sozinha.
					</Typography>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** The primary of the boleto: copy its line; CopyButton says "Copiado". */
function CopyLine({ value }: { value: string }) {
	return (
		<CopyButton
			block
			label="Copiar linha digitável"
			size="lg"
			value={value}
			variant="default"
		/>
	)
}

/**
 * The first purchase, in every state its read and its write can be in.
 * Exported for the Pending layout, which is this same page after the Pix code
 * or the boleto was issued.
 */
export function FirstPurchase({ scenario }: { scenario: Scenario }) {
	const [cycle, setCycle] = useState<Cycle>(scenario.cycle)
	const [method, setMethod] = useState<Method>(
		scenario.pending?.kind === 'boleto-issued'
			? 'boleto'
			: scenario.pending
				? 'pix'
				: scenario.method,
	)
	const [coupon, setCoupon] = useState(scenario.coupon ?? false)
	const [pending, setPending] = useState(scenario.pending)
	const [declined, setDeclined] = useState(scenario.declined ?? false)
	// The card fields start as the scenario left them; a remount (back from
	// another tab) starts them the same way again.
	const [cardComplete, setCardComplete] = useState(scenario.filled ?? false)
	const quote = QUOTES[cycle][coupon ? 'coupon' : 'none']
	const pixReason = cycle === 'monthly' ? REASONS.pixAnnualOnly : undefined

	const changeCycle = (next: Cycle) => {
		setCycle(next)
		// Pix is annual only: falling to the monthly leaves the card chosen.
		if (next === 'monthly' && method === 'pix') {
			setMethod('card')
		}
	}
	const changeMethod = (next: Method) => {
		setDeclined(false)
		setPending(undefined)
		setCardComplete(scenario.filled ?? false)
		setMethod(next)
	}

	const cycleControl = (
		<CycleSwitch
			cycle={cycle}
			disabledReason={pending ? CYCLE_LOCKED : undefined}
			onChange={changeCycle}
		/>
	)
	const couponControl =
		scenario.anonymous || pending ? null : (
			<CouponField
				applied={coupon}
				onChange={setCoupon}
			/>
		)
	const notice = scenario.invalidCycle ? (
		<Alert variant="info">
			<Alert.Icon>
				<InfoIcon size={16} />
			</Alert.Icon>
			<Alert.Title>{ERRORS['plan.invalid_cycle'].title}</Alert.Title>
			<Alert.Description>
				{ERRORS['plan.invalid_cycle'].description}
			</Alert.Description>
		</Alert>
	) : undefined

	if (scenario.loading) {
		return (
			<CheckoutShell
				compact={<CompactSummarySkeleton />}
				payment={
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<PaymentTitle method="card" />
						<Identity email={BUYER.email} />
						<PaymentSkeleton />
					</Flex>
				}
				summary={<SummarySkeleton />}
			/>
		)
	}

	const summary = (
		<Flex
			align="stretch"
			direction="column"
			gap="lg"
		>
			<QuoteSummary
				cycleControl={cycleControl}
				method={method}
				quote={quote}
			/>
			{couponControl}
		</Flex>
	)
	const compact = (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<CompactQuote
				cycleControl={cycleControl}
				defaultOpen={scenario.expanded}
				method={method}
				quote={quote}
			/>
			{couponControl}
		</Flex>
	)

	let payment: ReactNode

	if (scenario.anonymous) {
		payment = <SignInToContinue cycle={cycle} />
	} else if (pending?.kind === 'pix-paid') {
		payment = (
			<Flex
				align="stretch"
				direction="column"
				gap="lg"
			>
				<PaymentTitle method="pix" />
				<Identity email={BUYER.email} />
				<PixPaid />
			</Flex>
		)
	} else if (pending) {
		payment = (
			<Flex
				align="stretch"
				direction="column"
				gap="lg"
			>
				<PaymentTitle method={method} />
				<Identity email={BUYER.email} />
				<MethodTabs
					onChange={changeMethod}
					pixReason={pixReason}
					value={method}
				>
					{pending.kind === 'pix' ? (
						<PixPanel
							amount={quote.total}
							code={PIX_CODE}
							onOtherMethod={() => changeMethod('card')}
							onRegenerate={() =>
								setPending({
									kind: 'pix',
									pix: 'waiting',
								})
							}
							state={pending.pix}
						/>
					) : (
						<BoletoIssued amount={quote.total} />
					)}
				</MethodTabs>
				<LegalLinks />
			</Flex>
		)
	} else {
		// A short form: until the card is typed, "Assinar" waits with what is
		// missing (UST-8); sending is the one inert state with no sentence.
		const blocked = scenario.offline
			? NO_CONNECTION
			: scenario.rateLimited
				? REASONS.rateLimited
				: method === 'card' && !cardComplete && !scenario.submitting
					? REASONS.cardIncompleteSubscribe
					: undefined

		payment = (
			<Form
				gap="lg"
				onSubmit={(event) => {
					event.preventDefault()
					if (method === 'pix') {
						setPending({
							kind: 'pix',
							pix: 'waiting',
						})
					}
					if (method === 'boleto') {
						setPending({
							kind: 'boleto-issued',
						})
					}
				}}
			>
				<PaymentTitle method={method} />
				{declined && method === 'card' ? (
					<FormError
						action={
							<Flex
								gap="sm"
								wrap="wrap"
							>
								<Button
									onClick={() => changeMethod('pix')}
									size="lg"
									variant="outline"
								>
									Pagar com Pix
								</Button>
							</Flex>
						}
						code="payment.card_declined"
					/>
				) : null}
				{scenario.rateLimited ? <FormError code="rate_limit.exceeded" /> : null}
				{scenario.offline ? <OfflineNotice /> : null}
				<Identity email={BUYER.email} />
				<MethodTabs
					onChange={changeMethod}
					pixReason={pixReason}
					value={method}
				>
					{method === 'card' ? (
						<CardFields
							errors={scenario.fieldErrors}
							filled={scenario.filled}
							onCompleteChange={setCardComplete}
						/>
					) : method === 'pix' ? (
						<PixCondition />
					) : (
						<BoletoFields />
					)}
				</MethodTabs>
				<Consent>{consentOf(method, quote)}</Consent>
				<PayButton
					disabledReason={blocked}
					loading={scenario.submitting}
					total={quote.total}
				>
					{PRIMARY[method]}
				</PayButton>
				<LegalLinks />
			</Form>
		)
	}

	return (
		<CheckoutShell
			compact={compact}
			notice={notice}
			payment={payment}
			summary={summary}
		/>
	)
}

/* ------------------------------------------------------------------ */
/* Existing customer                                                    */
/* ------------------------------------------------------------------ */

/** The end of the customer's current period: 14 of 30 days left. */
const PERIOD_END = '2026-12-07T12:00:00-03:00'

/** The cards on file, the default first; renewals charge the default. */
function SavedCards() {
	const [card, setCard] = useState('4242')

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<Radio.Group
				ariaLabel="Cartão salvo"
				card
				items={[
					{
						description: 'Padrão · vence 08/2028',
						label: 'Visa •••• 4242',
						rightSection: <CreditCardIcon size={18} />,
						value: '4242',
					},
					{
						description: 'Vence 03/2027',
						label: 'Mastercard •••• 1881',
						rightSection: <CreditCardIcon size={18} />,
						value: '1881',
					},
				]}
				onChange={(value) => setCard(String(value))}
				value={card}
			/>
			<Box>
				<Button
					leftSection={<PlusIcon size={16} />}
					size="lg"
					variant="ghost"
				>
					Usar outro cartão
				</Button>
			</Box>
		</Flex>
	)
}

/** The summary of a change, folded for a phone like the first purchase's. */
function ChangeCompact({
	children,
	title,
	total,
}: {
	children: ReactNode
	title: string
	total: number
}) {
	return (
		<CompactSummary
			title={title}
			total={total}
		>
			{children}
		</CompactSummary>
	)
}

/** Starter → Pro: unused Starter days credited, the Pro days charged. */
function UpgradeProration() {
	const lines = [
		{
			amount: 4620,
			key: 'charge',
			label: 'Acme Pro de hoje até 07/12 (14 dias)',
		},
		{
			amount: -2287,
			key: 'credit',
			label: 'Crédito do Acme Starter (14 dias não usados)',
		},
	]
	const totals = (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Totals
				lines={lines}
				total={2333}
			/>
			<Typography
				component="p"
				size="sm"
				variant="muted"
			>
				Depois,{' '}
				<MoneyText
					inheritColor
					size="inherit"
					value={9900}
				/>{' '}
				todo mês a partir de{' '}
				<DateText
					inheritColor
					size="inherit"
					value={PERIOD_END}
				/>
				. Cancele quando quiser, onde assinou.
			</Typography>
		</Flex>
	)

	return (
		<CheckoutShell
			backLabel="Voltar para a assinatura"
			compact={
				<ChangeCompact
					title="Acme Starter → Acme Pro"
					total={2333}
				>
					{totals}
				</ChangeCompact>
			}
			payment={
				<Form
					gap="lg"
					onSubmit={(event) => event.preventDefault()}
				>
					<PaymentTitle method="card" />
					<Identity email={CUSTOMER.email} />
					<SavedCards />
					<Consent>
						Ao confirmar, você autoriza a cobrança de{' '}
						<MoneyText
							inheritColor
							size="inherit"
							value={2333}
						/>{' '}
						hoje e de{' '}
						<MoneyText
							inheritColor
							size="inherit"
							value={9900}
						/>{' '}
						todo mês no cartão escolhido, até cancelar.
					</Consent>
					<PayButton total={2333}>Confirmar mudança</PayButton>
					<LegalLinks />
				</Form>
			}
			summary={
				<Flex
					align="stretch"
					direction="column"
					gap="xl"
				>
					<SummaryHeading
						eyebrow="Mudança de plano"
						period="por mês"
						price={9900}
					/>
					<LineItem
						amount={9900}
						detail="Hoje no Acme Starter, R$ 49,00 por mês"
						name="Acme Starter → Acme Pro"
					/>
					{totals}
				</Flex>
			}
		/>
	)
}

/** Pro → Starter: nothing today, the change lands at the period's end. */
function DowngradeScheduled() {
	const loss = (
		<Alert variant="warning">
			<Alert.Icon>
				<CircleAlertIcon size={16} />
			</Alert.Icon>
			<Alert.Title>
				O que muda em{' '}
				<DateText
					inheritColor
					size="inherit"
					value={PERIOD_END}
				/>
			</Alert.Title>
			<Alert.Description>
				O limite cai para 3 usuários — hoje há 5 ativos, e você escolhe quem
				fica. Relatórios avançados deixam de funcionar.
			</Alert.Description>
		</Alert>
	)
	const totals = (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Totals total={0} />
			<Typography
				component="p"
				size="sm"
				variant="muted"
			>
				A partir de{' '}
				<DateText
					inheritColor
					size="inherit"
					value={PERIOD_END}
				/>
				, cobrança de{' '}
				<MoneyText
					inheritColor
					size="inherit"
					value={4900}
				/>{' '}
				todo mês. Cancele quando quiser, onde assinou.
			</Typography>
		</Flex>
	)

	return (
		<CheckoutShell
			backLabel="Voltar para a assinatura"
			compact={
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<ChangeCompact
						title="Acme Pro → Acme Starter"
						total={0}
					>
						{totals}
					</ChangeCompact>
					{loss}
				</Flex>
			}
			payment={
				<Form
					gap="lg"
					onSubmit={(event) => event.preventDefault()}
				>
					<PaymentTitle>Confirmar mudança</PaymentTitle>
					<Identity email={CUSTOMER.email} />
					<Typography
						component="p"
						size="base"
					>
						Nada é cobrado hoje. Até{' '}
						<DateText
							inheritColor
							size="inherit"
							value={PERIOD_END}
						/>{' '}
						você continua com tudo o que o Acme Pro oferece; depois, o Acme
						Starter é cobrado no Visa •••• 4242.
					</Typography>
					<PayButton total={0}>Agendar mudança</PayButton>
					<Button
						block
						size="lg"
						variant="ghost"
					>
						Manter o Acme Pro
					</Button>
					<LegalLinks />
				</Form>
			}
			summary={
				<Flex
					align="stretch"
					direction="column"
					gap="xl"
				>
					<SummaryHeading
						benefit="Até 3 usuários e relatórios básicos."
						eyebrow="Mudança de plano"
						name="Acme Starter"
						period="por mês"
						price={4900}
					/>
					{loss}
					<LineItem
						amount={4900}
						detail="Hoje no Acme Pro, R$ 99,00 por mês"
						name="Acme Pro → Acme Starter"
					/>
					{totals}
				</Flex>
			}
		/>
	)
}

/** The monthly credit when moving the same plan to the annual. */
const MONTHLY_CREDIT = 4620

/** Same plan, a longer cycle: the switch reprices, the month is credited. */
function IntervalChange() {
	const [cycle, setCycle] = useState<Cycle>('annual')
	const annual = cycle === 'annual'
	const quote = QUOTES[cycle].none
	const total = annual ? 94380 : 0
	const cycleControl = (
		<CycleSwitch
			cycle={cycle}
			onChange={setCycle}
		/>
	)
	const totals = annual ? (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Totals
				discounts={quote.discounts}
				lines={[
					{
						amount: -MONTHLY_CREDIT,
						key: 'credit',
						label: 'Crédito do mês atual (14 dias não usados)',
					},
				]}
				subtotal={quote.subtotal}
				total={total}
			/>
			<Typography
				component="p"
				size="sm"
				variant="muted"
			>
				Depois,{' '}
				<MoneyText
					inheritColor
					size="inherit"
					value={quote.renewal}
				/>{' '}
				por ano, renovada automaticamente. Cancele quando quiser, onde assinou.
			</Typography>
		</Flex>
	) : (
		<Typography
			component="p"
			size="sm"
			variant="muted"
		>
			Você já paga mensalmente. Ligue o anual para ver a diferença.
		</Typography>
	)

	return (
		<CheckoutShell
			backLabel="Voltar para a assinatura"
			compact={
				<ChangeCompact
					title={`${PLAN.name} · ${annual ? 'Anual' : 'Mensal'}`}
					total={total}
				>
					<Flex
						align="stretch"
						direction="column"
						gap="md"
					>
						{cycleControl}
						{totals}
					</Flex>
				</ChangeCompact>
			}
			payment={
				<Form
					gap="lg"
					onSubmit={(event) => event.preventDefault()}
				>
					<PaymentTitle method="card" />
					<Identity email={CUSTOMER.email} />
					<SavedCards />
					<PayButton
						disabledReason={
							annual
								? undefined
								: 'Você já está no ciclo mensal. Ligue o anual para mudar.'
						}
						total={total}
					>
						Mudar para anual
					</PayButton>
					<LegalLinks />
				</Form>
			}
			summary={
				<Flex
					align="stretch"
					direction="column"
					gap="xl"
				>
					<SummaryHeading
						eyebrow="Mudança de ciclo"
						period={annual ? 'por ano' : 'por mês'}
						price={quote.price}
					/>
					<LineItem
						amount={quote.price}
						detail={annual ? 'Cobrado anualmente' : 'Cobrado mensalmente'}
						name={PLAN.name}
					>
						{cycleControl}
					</LineItem>
					{totals}
				</Flex>
			}
		/>
	)
}

/** A returning customer whose trial ended: the cards on file, ready. */
function SavedMethod() {
	const [cycle, setCycle] = useState<Cycle>('annual')
	const quote = QUOTES[cycle].none
	const cycleControl = (
		<CycleSwitch
			cycle={cycle}
			onChange={setCycle}
		/>
	)
	const trial = (
		<Alert variant="info">
			<Alert.Icon>
				<InfoIcon size={16} />
			</Alert.Icon>
			<Alert.Title>Seu teste terminou em 20/11</Alert.Title>
			<Alert.Description>
				Seus dados continuam aqui. Assine para voltar a usar o Acme.
			</Alert.Description>
		</Alert>
	)

	return (
		<CheckoutShell
			compact={
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					{trial}
					<CompactQuote
						cycleControl={cycleControl}
						method="card"
						quote={quote}
					/>
				</Flex>
			}
			payment={
				<Form
					gap="lg"
					onSubmit={(event) => event.preventDefault()}
				>
					<PaymentTitle method="card" />
					<Identity email={CUSTOMER.email} />
					<SavedCards />
					<Consent>{consentOf('card', quote)}</Consent>
					<PayButton total={quote.total}>Assinar</PayButton>
					<LegalLinks />
				</Form>
			}
			summary={
				<QuoteSummary
					cycleControl={cycleControl}
					method="card"
					notice={trial}
					quote={quote}
				/>
			}
		/>
	)
}

const EXISTING: Partial<Record<CheckoutVariant, () => ReactNode>> = {
	'downgrade-scheduled': DowngradeScheduled,
	'interval-change': IntervalChange,
	'saved-method': SavedMethod,
	'upgrade-proration': UpgradeProration,
}

/**
 * Each variant mounts under its own key, so the live cycle, method and
 * coupon start from that variant's state instead of carrying the last one's.
 */
export function Checkout({ variant }: { variant: CheckoutVariant }) {
	const Existing = EXISTING[variant]

	if (Existing) {
		return <Existing key={variant} />
	}

	return (
		<FirstPurchase
			key={variant}
			scenario={SCENARIOS[variant] ?? (SCENARIOS.card as Scenario)}
		/>
	)
}
