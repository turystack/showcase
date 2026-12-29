import{j as e}from"./index-F7w5fGnK.js";import{C as s}from"./CodeBlock-D9zHDkNF.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Measure"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Method decorator that measures the wrapped call — a duration and a count per invocation, tagged with success or error."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { Measure } from '@turystack/nestjs-observability'

Measure<Name extends MetricName>(
  name: Name,
  dimensions?: MetricDimensions<Name>,
): MethodDecorator`,filename:"measure.decorator.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Names and dimensions are typed by the MetricMap registry when the consumer augments it — same registry as MetricsService."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { Injectable } from '@nestjs/common'
import { Measure } from '@turystack/nestjs-observability'

@Injectable()
export class CheckoutService {
  @Measure('Checkout', { domain: 'orders' })
  async run(input: CheckoutInput) {
    return this.processPayment(input)
  }
}`,filename:"checkout.service.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each run emits Checkout as a duration and a count, with ","{"," domain: 'orders', status: 'success' | 'error' ","}","."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Notes"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Emits a duration (ms) and a count (1) under the name, with status 'success' or 'error' merged into the dimensions"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Errors are RETHROWN untouched. Works on sync and async methods; metrics emit when the Promise settles"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:'MetricsService resolves lazily from the module, so no injection; before register() a call throws "metrics not initialized"'})]})]})]})]})}export{n as component};
