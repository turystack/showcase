import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import{P as r}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const i=[{default:"5",description:"Consecutive failures that open the circuit.",name:"failureThreshold",required:!1,type:"number"},{default:"30000",description:"Time open before a trial call, in milliseconds.",name:"resetTimeout",required:!1,type:"number"},{default:"1",description:"Trial calls while half-open; one failure re-opens.",name:"halfOpenAttempts",required:!1,type:"number"},{default:"every error",description:"Which errors count toward opening.",name:"failOn",required:!1,type:"(error: unknown) => boolean"},{default:"ClassName.methodName",description:"Circuit id for logs and metrics; never in the API body.",name:"name",required:!1,type:"string"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@CircuitBreaker"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Stops calling a dependency that is already failing, so a degraded provider does not cascade into the caller."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import {
  CircuitBreaker,
  circuitState,
  resetCircuits,
  type CircuitBreakerOptions,
  type CircuitState,
} from '@turystack/nestjs-resilience'

CircuitBreaker(options?: CircuitBreakerOptions): MethodDecorator

circuitState(name: string): CircuitState | undefined   // 'closed' | 'half-open' | 'open'
resetCircuits(): void                                  // test seam`,filename:"circuit-breaker.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"CircuitBreakerOptions"}),e.jsx(r,{props:i})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"States"}),e.jsx(t,{code:`closed      calls pass through; consecutive failures are counted
   │        failureThreshold reached
   ▼
open        every call fails fast with ResilienceCircuitOpenError
   │        resetTimeout elapsed
   ▼
half-open   halfOpenAttempts trial calls are allowed
   │            ├── succeeds → closed, counter reset
   │            └── fails    → open again, immediately`,filename:"state machine",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A failed trial re-opens it for the full resetTimeout; a trial that succeeds later does not close it."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import {
  CircuitBreaker,
  Retry,
  Timeout,
} from '@turystack/nestjs-resilience'

@Injectable()
export class PaymentGatewayAdapter {
  @CircuitBreaker({ failureThreshold: 5, resetTimeout: 30_000 })
  @Retry({ attempts: 3 })
  @Timeout(5_000)
  async charge(input: ChargeInput) {
    return this.client.charge(input)
  }
}`,filename:"payment-gateway.adapter.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Failure"}),e.jsx(t,{code:`ResilienceCircuitOpenError  // a ServiceUnavailableError — 503

// API body
{
  status_code: 503,
  code: 'resilience.circuit_open',
  message: 'The service is temporarily unavailable.',
}

// on the error, and in the log line
error.circuit                 // 'PaymentGatewayAdapter.charge'
error.retryAfterMilliseconds  // 24_310`,filename:"error",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Without a decorator"}),e.jsx("p",{className:"text-muted-foreground",children:"circuitBreaker(name) is the circuit behind @CircuitBreaker; one name, one circuit. createCircuitBreaker gives a private one."}),e.jsx(t,{code:`import { circuitBreaker, createCircuitBreaker } from '@turystack/nestjs-resilience'

circuitBreaker(name: string, options?: Omit<CircuitBreakerOptions, 'name'>): {
  name: string
  state(): CircuitState
  execute<T>(operation: () => Promise<T>): Promise<T>
}

createCircuitBreaker(name: string, options?: CreateCircuitBreakerOptions)
  // same shape; a circuit of its own, off circuitState and resetCircuits

type CreateCircuitBreakerOptions = Omit<CircuitBreakerOptions, 'name'> & {
  onStateChange?: (change: { name: string; from: CircuitState; to: CircuitState }) => void
}

const breaker = circuitBreaker('stripe', { failOn: (error) => !isClientError(error) })
await breaker.execute(() => stripe.charge(input))`,filename:"circuit-breaker.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"An error failOn excludes still reaches the caller but leaves the circuit as it was: no failure, no success."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"onStateChange fires once per transition, e.g. to log it. A listener that throws is ignored; the decorator does not take it."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"State lives in this process"}),e.jsxs("p",{className:"text-muted-foreground",children:["One circuit per decorated method, in memory. It stops ",e.jsx("em",{children:"this"})," ","process from spending connections on a dependency known to be down."]}),e.jsx("p",{className:"text-muted-foreground",children:"Each instance paying a few calls to learn that is cheaper than coupling every instance to a shared store."})]})]})}export{l as component};
