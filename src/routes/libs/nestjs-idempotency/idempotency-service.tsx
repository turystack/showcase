import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-idempotency/idempotency-service',
)({
	component: Page,
})

const options = [
	{
		default: '"replay"',
		description: 'replay returns the first result; skip stores nothing.',
		name: 'mode',
		required: false,
		type: "'replay' | 'skip'",
	},
	{
		default: '86400',
		description: 'How long the key is remembered, in seconds.',
		name: 'timeToLiveSeconds',
		required: false,
		type: 'number',
	},
	{
		default: '5000',
		description: 'Wait for an in-flight execution, in milliseconds.',
		name: 'waitTimeout',
		required: false,
		type: 'number',
	},
	{
		default: '30000',
		description:
			'The lease: how long a crashed attempt blocks the key. Longer than one execution.',
		name: 'lockTimeToLiveMilliseconds',
		required: false,
		type: 'number',
	},
	{
		description: 'Arguments, fingerprinted to catch key reuse.',
		name: 'payload',
		required: false,
		type: 'unknown',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					IdempotencyService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Runs an operation at most once per key.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { IdempotencyService } from '@turystack/nestjs-idempotency'

run<T>(
  key: string,
  operation: () => Promise<T>,
  options?: IdempotencyOptions & { payload?: unknown },
): Promise<T | undefined>`}
					filename="idempotency.service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					IdempotencyOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`@Injectable()
export class PaymentsService {
  constructor(private readonly idempotencyService: IdempotencyService) {}

  async create(key: string, input: CreatePaymentInput) {
    return this.idempotencyService.run(
      \`payment:\${key}\`,
      () => this.createPaymentUseCase.execute(input),
      { timeToLiveSeconds: 604_800, payload: input },
    )
  }
}`}
					filename="payments.service.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Two timers, two jobs
				</h2>
				<p className="text-muted-foreground">
					<code>timeToLiveSeconds</code> is how long the key is remembered.{' '}
					<code>lockTimeToLiveMilliseconds</code> is how long the in-flight
					guard survives a crashed process. They are separate on purpose.
				</p>
				<CodeBlock
					code={`timeToLiveSeconds:     604_800s (7d)   the key stays known for a week
lockTimeToLiveMilliseconds: 30_000 (30s)    the guard only has to outlast one execution`}
					filename="why"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					A guard held for the whole window would block every retry — a crashed
					process would lock the operation out for a week. A guard shorter than
					the operation lets another caller run it a second time.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Guarantees</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A caller that waited on the guard re-reads before running, so it
							never executes a second time
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A failed operation is not remembered — the next call runs it again
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Another caller still holds the key when the wait is over: 409{' '}
							<code>IdempotencyInFlightError</code>, code{' '}
							<code>idempotency.in_flight</code>. The operation did not run
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Same key, other payload: 409{' '}
							<code>IdempotencyKeyReusedError</code>, code{' '}
							<code>idempotency.key_reused</code>; the log gets <code>key</code>
							, the resolved key in full
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>The guard is released even when the operation throws</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
