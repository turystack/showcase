import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/nestjs-idempotency/idempotent-decorator',
)({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Idempotent
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Runs the decorated method at most once per resolved key.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import {
  Idempotent,
  type IdempotencyKeyResolver,
  type IdempotencyOptions,
} from '@turystack/nestjs-idempotency'

Idempotent<T extends unknown[]>(
  key: IdempotencyKeyResolver<T>,
  options?: IdempotencyOptions,
): MethodDecorator

// IdempotencyKeyResolver<T>
// a static string, or (args: T) => string | Promise<string>`}
					filename="idempotent.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HTTP — the caller waits for a body
				</h2>
				<p className="text-muted-foreground">
					The client retries with the same <code>Idempotency-Key</code>.{' '}
					<code>replay</code>, the default, returns the first result it lost.
				</p>
				<CodeBlock
					code={`@Controller({ path: 'payments', tag: 'Payments' })
export class PaymentController {
  constructor(private readonly idempotencyService: IdempotencyService) {}

  @Route({ method: 'POST', summary: 'Create Payment', description: 'Creates a payment.' })
  @Idempotent(([{ headers }]) => \`payment:\${headers['idempotency-key']}\`, {
    timeToLiveSeconds: 604_800,
  })
  createPayment(@Request() { body, headers }) {
    return this.createPaymentUseCase.execute(body)
  }
}`}
					filename="payment.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Queue handler — nobody is waiting
				</h2>
				<p className="text-muted-foreground">
					Delivery is at-least-once, so the same event arrives twice.{' '}
					<code>skip</code> records that the work happened without storing a
					result nobody will read.
				</p>
				<CodeBlock
					code={`@Handler('eventbridge-sqs', { event: PaymentRequested })
export class ProcessPaymentHandler {
  constructor(private readonly idempotencyService: IdempotencyService) {}

  @Idempotent(([event]) => \`payment:\${event.identifier}\`, { mode: 'skip' })
  async execute(event: PaymentRequested) {
    return this.processPaymentUseCase.execute(event)
  }
}`}
					filename="process-payment.handler.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The key is the event's stable <code>identifier</code>, carried by
					every published payload — not generated on arrival.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Injection</h2>
				<p className="text-muted-foreground">
					The host injects <code>IdempotencyService</code> as{' '}
					<code>idempotency</code> or <code>idempotencyService</code>; a missing
					one fails naming the method.
				</p>
			</div>
		</div>
	)
}
