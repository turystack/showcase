import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/nestjs-observability/metrics-service',
)({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					MetricsService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Fire-and-forget metric emission — every method is synchronous, returns
					void and never throws.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { MetricsService } from '@turystack/nestjs-observability'

class MetricsService {
  count<Name extends MetricName>(
    name: Name,
    value = 1,
    dimensions?: MetricDimensions<Name>,
  ): void

  gauge<Name extends MetricName>(
    name: Name,
    value: number,
    dimensions?: MetricDimensions<Name>,
  ): void

  duration<Name extends MetricName>(
    name: Name,
    millis: number,
    dimensions?: MetricDimensions<Name>,
  ): void
}`}
					filename="metrics.service.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					count emits 'Count' (default 1), gauge a point-in-time 'None',
					duration 'Milliseconds'.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { Injectable } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'
import { MetricsService } from '@turystack/nestjs-observability'

@Injectable()
export class CreateOrderUseCase {
  constructor(
    private readonly metricsService: MetricsService,
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  async execute(input: CreateOrderInput) {
    const startedAt = Date.now()
    const order = await this.orderRepository.insert(input)

    this.metricsService.count('OrderCreated', 1, { paymentMethod: input.payment_method })
    this.metricsService.duration('OrderCreate', Date.now() - startedAt)
    this.metricsService.gauge('OrderQueueDepth', await this.queue.size())

    return order
  }
}`,
							label: 'emit',
						},
						{
							code: `declare module '@turystack/nestjs-observability' {
  interface MetricMap {
    OrderCreated: { dimensions: { paymentMethod: string } }
  }
}

metrics.count('OrderCreated', 1, { paymentMethod: 'pix' }) // typed
metrics.count('Unknown', 1) // compile error once MetricMap is augmented`,
							label: 'typed names',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Notes</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Fire-and-forget: adapter errors are swallowed, so a broken metric
							backend cannot break or slow the app
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Augment MetricMap via declare module to type names and dimensions;
							without it, any name and Record&lt;string, string&gt;
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Low cardinality: each dimension combination is a billed metric.
							Slice by env, service, status — never ids; ids go in logs
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
