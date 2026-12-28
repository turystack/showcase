import { FirstPurchase } from '@/components/audiences/checkout/checkout'

/**
 * Paid, not confirmed yet. It is the checkout itself after the Pix code or
 * the boleto was issued — the summary stays, its cycle held still with the
 * reason, and the payment column shows what the method needs next. Changing
 * the method tab goes back to that method's form.
 *
 * Pix: the QR, the amount, the copia e cola with "Copiado", the countdown and
 * the sentence that the screen moves on by itself; expired, the QR is veiled
 * and the primary is "Gerar novo código"; paid, the screen moved on; failed
 * to generate, the dictionary's sentence, a retry and the card.
 */
export type CheckoutPendingVariant =
	| 'pix-waiting'
	| 'pix-expired'
	| 'pix-paid'
	| 'pix-error'
	| 'boleto-issued'

export function CheckoutPending({
	variant,
}: {
	variant: CheckoutPendingVariant
}) {
	if (variant === 'boleto-issued') {
		return (
			<FirstPurchase
				key={variant}
				scenario={{
					cycle: 'annual',
					method: 'boleto',
					pending: {
						kind: 'boleto-issued',
					},
				}}
			/>
		)
	}
	if (variant === 'pix-paid') {
		return (
			<FirstPurchase
				key={variant}
				scenario={{
					cycle: 'annual',
					method: 'pix',
					pending: {
						kind: 'pix-paid',
					},
				}}
			/>
		)
	}

	return (
		<FirstPurchase
			key={variant}
			scenario={{
				cycle: 'annual',
				method: 'pix',
				pending: {
					kind: 'pix',
					pix:
						variant === 'pix-expired'
							? 'expired'
							: variant === 'pix-error'
								? 'error'
								: 'waiting',
				},
			}}
		/>
	)
}
