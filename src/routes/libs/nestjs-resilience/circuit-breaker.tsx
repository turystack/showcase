import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-resilience/circuit-breaker')(
	{
		component: Page,
	},
)

const options = [
	{
		default: '5',
		description: 'Consecutive failures that open the circuit.',
		name: 'failureThreshold',
		required: false,
		type: 'number',
	},
	{
		default: '30000',
		description: 'Time open before a trial call, in milliseconds.',
		name: 'resetTimeout',
		required: false,
		type: 'number',
	},
	{
		default: '1',
		description: 'Trial calls while half-open; one failure re-opens.',
		name: 'halfOpenAttempts',
		required: false,
		type: 'number',
	},
	{
		default: 'every error',
		description: 'Which errors count toward opening.',
		name: 'failOn',
		required: false,
		type: '(error: unknown) => boolean',
	},
	{
		default: 'ClassName.methodName',
		description: 'Circuit id for logs and metrics; never in the API body.',
		name: 'name',
		required: false,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@CircuitBreaker
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Stops calling a dependency that is already failing, so a degraded
					provider does not cascade into the caller.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import {
  CircuitBreaker,
  circuitState,
  resetCircuits,
  type CircuitBreakerOptions,
  type CircuitState,
} from '@turystack/nestjs-resilience'

CircuitBreaker(options?: CircuitBreakerOptions): MethodDecorator

circuitState(name: string): CircuitState | undefined   // 'closed' | 'half-open' | 'open'
resetCircuits(): void                                  // test seam`}
					filename="circuit-breaker.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					CircuitBreakerOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">States</h2>
				<CodeBlock
					code={`closed      calls pass through; consecutive failures are counted
   │        failureThreshold reached
   ▼
open        every call fails fast with ResilienceCircuitOpenError
   │        resetTimeout elapsed
   ▼
half-open   halfOpenAttempts trial calls are allowed
   │            ├── succeeds → closed, counter reset
   │            └── fails    → open again, immediately`}
					filename="state machine"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					A failed trial re-opens it for the full resetTimeout; a trial that
					succeeds later does not close it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import {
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
}`}
					filename="payment-gateway.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Failure</h2>
				<CodeBlock
					code={`ResilienceCircuitOpenError  // a ServiceUnavailableError — 503

// API body
{
  status_code: 503,
  code: 'resilience.circuit_open',
  message: 'The service is temporarily unavailable.',
}

// on the error, and in the log line
error.circuit                 // 'PaymentGatewayAdapter.charge'
error.retryAfterMilliseconds  // 24_310`}
					filename="error"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Without a decorator
				</h2>
				<p className="text-muted-foreground">
					circuitBreaker(name) is the circuit behind @CircuitBreaker; one name,
					one circuit. createCircuitBreaker gives a private one.
				</p>
				<CodeBlock
					code={`import { circuitBreaker, createCircuitBreaker } from '@turystack/nestjs-resilience'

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
await breaker.execute(() => stripe.charge(input))`}
					filename="circuit-breaker.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					An error failOn excludes still reaches the caller but leaves the
					circuit as it was: no failure, no success.
				</p>
				<p className="text-muted-foreground text-sm">
					onStateChange fires once per transition, e.g. to log it. A listener
					that throws is ignored; the decorator does not take it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					State lives in this process
				</h2>
				<p className="text-muted-foreground">
					One circuit per decorated method, in memory. It stops <em>this</em>{' '}
					process from spending connections on a dependency known to be down.
				</p>
				<p className="text-muted-foreground">
					Each instance paying a few calls to learn that is cheaper than
					coupling every instance to a shared store.
				</p>
			</div>
		</div>
	)
}
