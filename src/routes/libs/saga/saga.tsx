import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/saga/saga')({
	component: Page,
})

const methods = [
	{
		description: 'Registers a compensation; rollback runs them LIFO.',
		name: 'addCompensation(fn)',
		type: '(fn: () => Promise<unknown> | unknown) => void',
	},
	{
		description: 'Runs compensations LIFO; failures are logged, not fatal.',
		name: 'rollback()',
		type: '() => Promise<void>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">Saga</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Register a compensation for each completed step; on failure, rollback
					undoes them in reverse order.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Constructor</h2>
				<CodeBlock
					code="new Saga(name: string, loggerService?: SagaLogger)"
					filename="saga.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Methods</h2>
				<PropsTable props={methods} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Concurrency</h2>
				<p className="text-muted-foreground">
					Concurrent <code>rollback()</code> calls share one run. Compensations
					added mid-rollback wait for the next one.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Saga } from '@turystack/saga'

async function createOrderWithPayment(data: CreateOrderDto) {
  const saga = new Saga('CreateOrder')

  try {
    const order = await createOrder(data)
    saga.addCompensation(() => deleteOrder(order.order_id))

    const payment = await chargePayment(order)
    saga.addCompensation(() => refundPayment(payment.payment_id))

    const shipment = await createShipment(order)
    saga.addCompensation(() => cancelShipment(shipment.shipment_id))

    return { order, payment, shipment }
  } catch (error) {
    await saga.rollback()
    throw error
  }
}`}
					filename="example.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
