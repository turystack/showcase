/**
 * The checkout's words that are not plain labels: the dictionary sentence for
 * each error code the payment API answers with, the reasons an action is
 * inert, counts that pick their plural form ICU-style, and the Pix countdown.
 * A screen never writes an API error by hand (FRM-11, ERR-9): it looks the
 * code up here, and the same code reads the same on every screen.
 *
 * The dictionary keeps sentence case (TXT-4); capitals, where a theme draws
 * them, are the component's style.
 */

const pluralRules = new Intl.PluralRules('pt-BR')
const numberFormat = new Intl.NumberFormat('pt-BR')

/** The forms of one message, keyed by plural category. */
export type PluralForms = {
	one: string
	other: string
	/** `=0`: a sentence of its own — pt-BR files 0 under `one` ("0 resultado"). */
	zero?: string
}

/**
 * `plural(3, { one: '# item', other: '# itens' })` → "3 itens".
 * The `#` is the count written by the locale's number format (TXT-8).
 */
export function plural(value: number, forms: PluralForms): string {
	if (value === 0 && forms.zero !== undefined) {
		return forms.zero
	}
	const form = pluralRules.select(value) === 'one' ? forms.one : forms.other

	return form.replaceAll('#', numberFormat.format(value))
}

/** A wait in seconds as a clock: 1778 → "29:38". */
export function countdown(seconds: number): string {
	const safe = Math.max(0, seconds)
	const minutes = Math.floor(safe / 60)
	const rest = safe % 60

	return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
}

/** The codes of the payment API's catalogue these screens react to. */
export type CheckoutErrorCode =
	| 'payment.card_declined'
	| 'payment.insufficient_funds'
	| 'payment.processor_unavailable'
	| 'payment.pix_unavailable'
	| 'checkout.unavailable'
	| 'plan.not_found'
	| 'plan.invalid_cycle'
	| 'rate_limit.exceeded'

export type ErrorText = {
	title: string
	description: string
}

/**
 * The dictionary's sentence for each code. A refusal (`card_declined`,
 * `insufficient_funds`) asks for another card or method; only the transient
 * ones (`processor_unavailable`, `pix_unavailable`, `checkout.unavailable`)
 * offer to try again (ARC-RES-2).
 */
export const ERRORS: Record<CheckoutErrorCode, ErrorText> = {
	'checkout.unavailable': {
		description:
			'Nada foi cobrado. Tente de novo em instantes; se continuar, fale com a gente.',
		title: 'Não conseguimos abrir o pagamento',
	},
	'payment.card_declined': {
		description:
			'Nada foi cobrado. Use outro cartão ou pague com Pix — o banco não informou o motivo.',
		title: 'O banco recusou este cartão',
	},
	'payment.insufficient_funds': {
		description:
			'O cartão não tem limite para este valor. Nada foi cobrado. Use outro cartão ou outro método.',
		title: 'Pagamento não concluído',
	},
	'payment.pix_unavailable': {
		description:
			'O banco que gera o código não respondeu. Nada foi cobrado; tente de novo em instantes.',
		title: 'Não foi possível gerar o código Pix',
	},
	'payment.processor_unavailable': {
		description:
			'O emissor do cartão não respondeu a tempo. Nada foi cobrado — tente de novo ou troque o método.',
		title: 'Pagamento não concluído',
	},
	'plan.invalid_cycle': {
		description: 'O link pedia um ciclo que este plano não tem.',
		title: 'Mostramos o plano mensal',
	},
	'plan.not_found': {
		description:
			'O link pode estar incompleto, ou o plano não é mais vendido. Escolha um dos planos disponíveis.',
		title: 'Este plano não existe',
	},
	'rate_limit.exceeded': {
		description:
			'Por segurança, os pagamentos estão pausados nesta conta. Tente de novo em alguns minutos.',
		title: 'Muitas tentativas',
	},
}

/** The UST-12 reason every write carries while the device is offline. */
export const NO_CONNECTION = 'Sem conexão'

/** The offline notice: what was typed stays, nothing is sent by itself. */
export const OFFLINE: ErrorText = {
	description:
		'O que você digitou continua aqui. Assine quando a conexão voltar — nada é enviado sozinho.',
	title: 'Você está sem conexão',
}

/** The reasons an action is inert, from the catalogue (UST-8). */
export const REASONS = {
	cardIncompletePay: 'Preencha os dados do cartão para pagar.',
	cardIncompleteSave: 'Preencha os dados do cartão para salvar.',
	cardIncompleteSubscribe: 'Preencha os dados do cartão para assinar.',
	cycleLocked:
		'O ciclo fica fixo enquanto o código vale. Gere um novo código para mudar.',
	defaultMethod: 'Defina outra forma como padrão antes de remover esta.',
	invoicePaid: 'Esta fatura já foi paga.',
	isDefault: 'Esta já é a forma padrão.',
	pixAnnualOnly: 'O Pix só está disponível no plano anual.',
	rateLimited: 'Muitas tentativas. Tente de novo em alguns minutos.',
} as const

/** Where a stuck buyer gets a person: both are links, not text. */
export const SUPPORT = {
	email: 'ajuda@acme.com.br',
	phone: '+551140001234',
	phoneLabel: '(11) 4000-1234',
}

/**
 * Where checkout sends a buyer with no session: `apps/auth`, with the return
 * path and the reason (PRM-3, RTE-7). The return path keeps the plan and the
 * cycle, so the buyer lands back on the same quote.
 */
export function signInHref(cycle: string): string {
	const returnTo = `/checkout/acme-pro?cycle=${cycle}`

	return `https://auth.acme.com.br/sign-in?return_to=${encodeURIComponent(returnTo)}&reason=checkout`
}
