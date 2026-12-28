import {
	ArrowRightIcon,
	BadgeCheckIcon,
	CalendarIcon,
	CircleCheckIcon,
	CircleXIcon,
	CloudOffIcon,
	HourglassIcon,
	MailIcon,
	MessageCircleIcon,
	ReceiptIcon,
	RefreshCwIcon,
	SearchIcon,
	Undo2Icon,
} from '@turystack/react-icons'
import {
	Alert,
	Button,
	Card,
	DateText,
	DescriptionList,
	EmptyState,
	Flex,
	Loader,
	MoneyText,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import {
	BUYER,
	CUSTOMER,
	MessageShell,
	ResultHeadline,
} from '@/components/audiences/checkout/checkout-shared'
import { ERRORS, SUPPORT } from '@/components/audiences/checkout/copy'

/**
 * How it ended, and the two pages that end it before it starts. Each says
 * what happened and the next step, with one primary in the checkout's own
 * button style (15-checkout): success ("Ir para o app"), processing (what to
 * expect and when), an error with its reason ("Tentar de novo" and "Trocar
 * método"), the bank's verification return ("Confirmando…"), a buyer who
 * already subscribes, and the plan changes a customer confirmed.
 *
 * A declined card is not here: it stays on the checkout with the reason at
 * the top of the payment column, because the next move is another card.
 */
export type CheckoutResultVariant =
	| 'confirmed'
	| 'processing'
	| 'error'
	| 'bank-verification'
	| 'boleto-awaiting'
	| 'already-subscribed'
	| 'upgrade-confirmed'
	| 'downgrade-scheduled-confirmed'
	| 'invalid-plan'
	| 'unavailable'

const BOLETO_DUE = '2026-11-26T12:00:00-03:00'

/** One full-width primary, then the secondary under it. */
function Actions({
	primary,
	secondary,
}: {
	primary: ReactNode
	secondary?: ReactNode
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			{primary}
			{secondary}
		</Flex>
	)
}

function GoToApp({ label = 'Ir para o app' }: { label?: string }) {
	return (
		<Button
			block
			rightSection={<ArrowRightIcon size={16} />}
			size="lg"
		>
			{label}
		</Button>
	)
}

function Confirmed() {
	return (
		<MessageShell>
			<ResultHeadline
				description={`Enviamos o recibo para ${BUYER.email}. Pedido nº 48213.`}
				icon={<CircleCheckIcon size={40} />}
				title="Assinatura confirmada"
			/>
			<Card>
				<Card.Content>
					<DescriptionList
						dividers
						items={[
							{
								label: 'Plano',
								value: 'Acme Pro · Anual',
							},
							{
								label: 'Cobrado hoje',
								value: (
									<MoneyText
										size="inherit"
										value={99000}
									/>
								),
							},
							{
								label: 'Método',
								value: 'Visa •••• 0002',
							},
							{
								label: 'Próxima cobrança',
								value: (
									<DateText
										size="inherit"
										value="2027-11-23T12:00:00-03:00"
									/>
								),
							},
						]}
						layout="inline"
					/>
				</Card.Content>
			</Card>
			<Actions primary={<GoToApp />} />
		</MessageShell>
	)
}

function Processing() {
	return (
		<MessageShell>
			<ResultHeadline
				description="O banco ainda está confirmando. Costuma levar alguns minutos — avisamos por e-mail assim que cair, e nada é cobrado duas vezes."
				icon={<HourglassIcon size={40} />}
				title="Pagamento em processamento"
			/>
			<Actions
				primary={<GoToApp label="Voltar para o Acme" />}
				secondary={
					<Button
						block
						size="lg"
						variant="ghost"
					>
						Ver o status do pedido
					</Button>
				}
			/>
		</MessageShell>
	)
}

/** A transient failure: the reason, a retry with the same key, another method. */
function PaymentError() {
	const text = ERRORS['payment.processor_unavailable']

	return (
		<MessageShell backLabel="Voltar ao checkout">
			<ResultHeadline
				description={text.description}
				icon={<CircleXIcon size={40} />}
				title={text.title}
			/>
			<Actions
				primary={
					<Button
						block
						leftSection={<RefreshCwIcon size={16} />}
						size="lg"
					>
						Tentar de novo
					</Button>
				}
				secondary={
					<Button
						block
						size="lg"
						variant="outline"
					>
						Trocar método
					</Button>
				}
			/>
		</MessageShell>
	)
}

/** Back from the bank's verification (3-D Secure): confirming, in place. */
function BankVerification() {
	return (
		<MessageShell>
			<ResultHeadline
				description="Você voltou da verificação do banco. Leva alguns segundos — esta tela avança sozinha; não feche a página."
				icon={
					<Loader
						label="Confirmando com o seu banco"
						size="lg"
					/>
				}
				title="Confirmando…"
			/>
		</MessageShell>
	)
}

function BoletoAwaiting() {
	return (
		<MessageShell>
			<ResultHeadline
				description="O acesso começa quando o banco confirmar o pagamento, em até 1 dia útil. Avisamos por e-mail."
				icon={<ReceiptIcon size={40} />}
				title="Boleto gerado"
			/>
			<Card>
				<Card.Content>
					<DescriptionList
						dividers
						items={[
							{
								label: 'Valor',
								value: (
									<MoneyText
										size="inherit"
										value={99000}
									/>
								),
							},
							{
								label: 'Vencimento',
								value: (
									<DateText
										size="inherit"
										value={BOLETO_DUE}
									/>
								),
							},
							{
								label: 'Enviado para',
								value: BUYER.email,
							},
						]}
						layout="inline"
					/>
				</Card.Content>
			</Card>
			<Actions
				primary={
					<Button
						block
						size="lg"
					>
						Baixar boleto em PDF
					</Button>
				}
				secondary={
					<Button
						block
						size="lg"
						variant="ghost"
					>
						Voltar para o Acme
					</Button>
				}
			/>
		</MessageShell>
	)
}

/** Whoever already subscribes does not pay again: the way into the product. */
function AlreadySubscribed() {
	return (
		<MessageShell>
			<ResultHeadline
				description={
					<>
						A conta {BUYER.email} já tem o Acme Pro ativo até{' '}
						<DateText
							inheritColor
							size="inherit"
							value="2027-09-26T12:00:00-03:00"
						/>
						. Nada foi cobrado.
					</>
				}
				icon={<BadgeCheckIcon size={40} />}
				title="Você já é assinante"
			/>
			<Actions
				primary={<GoToApp />}
				secondary={
					<Button
						block
						size="lg"
						variant="ghost"
					>
						Gerenciar assinatura
					</Button>
				}
			/>
		</MessageShell>
	)
}

function UpgradeConfirmed() {
	return (
		<MessageShell>
			<ResultHeadline
				description={`Os recursos novos já estão liberados para toda a Padaria Estrela. Recibo enviado para ${CUSTOMER.email}.`}
				icon={<CircleCheckIcon size={40} />}
				title="Você agora está no Acme Pro"
			/>
			<Card>
				<Card.Content>
					<DescriptionList
						dividers
						items={[
							{
								label: 'Plano',
								value: 'Acme Starter → Acme Pro · Mensal',
							},
							{
								label: 'Cobrado hoje',
								value: (
									<MoneyText
										size="inherit"
										value={2333}
									/>
								),
							},
							{
								label: 'Próxima cobrança',
								value: (
									<>
										<MoneyText
											size="inherit"
											value={9900}
										/>{' '}
										em{' '}
										<DateText
											size="inherit"
											value="2026-12-07T12:00:00-03:00"
										/>
									</>
								),
							},
						]}
						layout="inline"
					/>
				</Card.Content>
			</Card>
			<Actions primary={<GoToApp />} />
		</MessageShell>
	)
}

function DowngradeScheduledConfirmed() {
	return (
		<MessageShell>
			<ResultHeadline
				description={
					<>
						Nada muda até{' '}
						<DateText
							inheritColor
							size="inherit"
							value="2026-12-07T12:00:00-03:00"
						/>
						. Até lá, você continua com tudo o que o Acme Pro oferece.
					</>
				}
				icon={<CalendarIcon size={40} />}
				title="Mudança agendada"
			/>
			<Alert variant="warning">
				<Alert.Title>Escolha quem fica antes de 07/12</Alert.Title>
				<Alert.Description>
					O Acme Starter tem até 3 usuários e hoje há 5 ativos. Sem escolha, os
					2 acessos mais recentes são suspensos.
				</Alert.Description>
			</Alert>
			<Actions
				primary={
					<Button
						block
						size="lg"
					>
						Escolher usuários
					</Button>
				}
				secondary={
					<Button
						block
						leftSection={<Undo2Icon size={16} />}
						size="lg"
						variant="ghost"
					>
						Desfazer agendamento
					</Button>
				}
			/>
		</MessageShell>
	)
}

/** The link names a plan that does not exist: say so, and lead to the plans. */
function InvalidPlan() {
	const text = ERRORS['plan.not_found']

	return (
		<MessageShell backLabel="Voltar para Acme">
			<EmptyState
				action={
					<Button
						rightSection={<ArrowRightIcon size={16} />}
						size="lg"
					>
						Ver planos
					</Button>
				}
				description={text.description}
				headingLevel={1}
				icon={<SearchIcon size={32} />}
				size="lg"
				title={text.title}
			/>
		</MessageShell>
	)
}

/** The checkout could not open: the reason, a retry and a person to reach. */
function Unavailable() {
	const text = ERRORS['checkout.unavailable']

	return (
		<MessageShell backLabel="Voltar para Acme">
			<EmptyState
				action={
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						<Button
							leftSection={<RefreshCwIcon size={16} />}
							size="lg"
						>
							Tentar de novo
						</Button>
						<Button
							href={`mailto:${SUPPORT.email}`}
							leftSection={<MailIcon size={16} />}
							size="lg"
							variant="link"
						>
							{SUPPORT.email}
						</Button>
						<Button
							href={`https://wa.me/${SUPPORT.phone.replace('+', '')}`}
							leftSection={<MessageCircleIcon size={16} />}
							size="lg"
							variant="link"
						>
							{`WhatsApp ${SUPPORT.phoneLabel}`}
						</Button>
					</Flex>
				}
				description={text.description}
				headingLevel={1}
				icon={<CloudOffIcon size={32} />}
				size="lg"
				title={text.title}
			/>
		</MessageShell>
	)
}

const RESULTS: Record<CheckoutResultVariant, () => ReactNode> = {
	'already-subscribed': AlreadySubscribed,
	'bank-verification': BankVerification,
	'boleto-awaiting': BoletoAwaiting,
	confirmed: Confirmed,
	'downgrade-scheduled-confirmed': DowngradeScheduledConfirmed,
	error: PaymentError,
	'invalid-plan': InvalidPlan,
	processing: Processing,
	unavailable: Unavailable,
	'upgrade-confirmed': UpgradeConfirmed,
}

export function CheckoutResult({
	variant,
}: {
	variant: CheckoutResultVariant
}) {
	const Result = RESULTS[variant] ?? Confirmed

	return <Result />
}
