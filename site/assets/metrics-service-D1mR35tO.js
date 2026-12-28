import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"MetricsService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Fire-and-forget metric emission — every method is synchronous, returns void and never throws."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { MetricsService } from '@turystack/nestjs-observability'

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
}`,filename:"metrics.service.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"count emits 'Count' (default 1), gauge a point-in-time 'None', duration 'Milliseconds'."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{tabs:[{code:`import { Injectable } from '@nestjs/common'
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
}`,label:"emit"},{code:`declare module '@turystack/nestjs-observability' {
  interface MetricMap {
    OrderCreated: { dimensions: { paymentMethod: string } }
  }
}

metrics.count('OrderCreated', 1, { paymentMethod: 'pix' }) // typed
metrics.count('Unknown', 1) // compile error once MetricMap is augmented`,label:"typed names"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Notes"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Fire-and-forget: adapter errors are swallowed, so a broken metric backend cannot break or slow the app"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Augment MetricMap via declare module to type names and dimensions; without it, any name and Record<string, string>"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Low cardinality: each dimension combination is a billed metric. Slice by env, service, status — never ids; ids go in logs"})]})]})]})]})}export{n as component};
