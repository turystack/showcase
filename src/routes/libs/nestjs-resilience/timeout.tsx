import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-resilience/timeout')({
	component: Page,
})

const params = [
	{
		description: 'Per-call budget in ms; rejects with ResilienceTimeoutError.',
		name: 'ms',
		required: true,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Timeout
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Fails a call that has not settled within the budget.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { Timeout } from '@turystack/nestjs-resilience'

Timeout(milliseconds: number): MethodDecorator`}
					filename="timeout.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Parameters</h2>
				<PropsTable props={params} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Timeout } from '@turystack/nestjs-resilience'

@Injectable()
export class PostalCodeAdapter {
  @Timeout(3_000)
  async lookup(postalCode: string) {
    return this.client.get(\`/address/\${postalCode}\`)
  }
}`}
					filename="postal-code.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Failure</h2>
				<CodeBlock
					code={`ResilienceTimeoutError  // a GatewayTimeoutError — 504

// API body
{
  status_code: 504,
  code: 'resilience.timeout',
  message: 'The operation took too long to complete.',
}

// on the error, and in the log line
error.operation            // 'lookup'
error.timeoutMilliseconds  // 3000`}
					filename="error"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The work is abandoned, not aborted: the request keeps running. Pass an
					AbortSignal where the provider supports it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Without a decorator
				</h2>
				<p className="text-muted-foreground">
					withTimeout is the function behind @Timeout. It hands the work an
					AbortSignal, so a fetch that forwards it is cancelled.
				</p>
				<CodeBlock
					code={`import { withTimeout } from '@turystack/nestjs-resilience'

withTimeout<T>(run: (signal: AbortSignal) => Promise<T>, milliseconds: number, operation?: string): Promise<T>

const response = await withTimeout((signal) => fetch(url, { signal }), 3_000, 'lookup')`}
					filename="timeout.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Placement</h2>
				<p className="text-muted-foreground">
					Keep it closest to the method. Above <code>@Retry</code> it would
					bound the entire retry sequence instead of each attempt.
				</p>
			</div>
		</div>
	)
}
