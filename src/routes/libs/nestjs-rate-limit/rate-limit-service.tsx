import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-rate-limit/rate-limit-service',
)({
	component: Page,
})

const rateLimitOptions = [
	{
		description: 'Maximum number of allowed requests within the window.',
		name: 'limit',
		required: true,
		type: 'number',
	},
	{
		description: 'Time window in milliseconds. A positive number, kept exact.',
		name: 'window',
		required: true,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					RateLimitService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Injectable service that enforces distributed rate limits with an
					atomic counter per key.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { RateLimitService, RateLimitExceededError, type RateLimitOptions } from '@turystack/nestjs-rate-limit'

consume(key: string, options: RateLimitOptions): Promise<void>`}
					filename="rate-limit-service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { RateLimitService } from '@turystack/nestjs-rate-limit'

@Injectable()
export class PaymentService {
  constructor(private readonly rateLimitService: RateLimitService) {}

  async charge(userId: string) {
    await this.rateLimitService.consume(\`charge:\${userId}\`, {
      limit: 5,
      window: 60_000,
    })
    // proceed with charge
  }
}`}
					filename="payment.service.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">RateLimitOptions</h2>
				<PropsTable props={rateLimitOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					How the window behaves
				</h2>
				<p className="text-muted-foreground">
					Fixed window: it opens on a key's first request and closes{' '}
					<code className="text-sm">window</code> ms later. Rejected requests
					stay counted and do not extend it.
				</p>
				<CodeBlock
					code={`limit: 2, window: 60_000

t=0s    request 1   allowed     window opens, closes at t=60s
t=10s   request 2   allowed
t=20s   request 3   rejected    the window still closes at t=60s
t=50s   request 4   rejected
t=61s   request 5   allowed     new window`}
					filename="fixed window"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					Counting the request and opening the window are one step, so a counter
					never stays without an end. Two limits on one key see each other's
					refusals: give each its own key.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					RateLimitExceededError
				</h2>
				<p className="text-muted-foreground">
					A <code className="text-sm">TooManyRequestsError</code> (HTTP 429)
					with code <code className="text-sm">rate_limit.exceeded</code>, thrown
					over the limit. The key goes to the log line, never to the body.
				</p>
				<CodeBlock
					code={`import { RateLimitExceededError, RateLimitService } from '@turystack/nestjs-rate-limit'

async charge(userId: string) {
  try {
    await this.rateLimitService.consume(\`charge:\${userId}\`, {
      limit: 5,
      window: 60_000,
    })
    // proceed with charge
  } catch (error) {
    if (error instanceof RateLimitExceededError) {
      // 429, code 'rate_limit.exceeded'
      // error.limiter    'charge'
      // error.key        'charge:<userId>' — the key in full, logged as key
    }
  }
}`}
					filename="payment.service.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					On the wire the refusal says how long to wait, in the body and in the
					header:
				</p>
				<CodeBlock
					code={`HTTP/1.1 429 Too Many Requests
Retry-After: 19

{ "status_code": 429, "code": "rate_limit.exceeded", "message": "Too many requests. Try again later.",
  "retry_after": 19, "retry_at": "2026-12-08T20:00:19.000Z" }`}
					filename="429"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The count and the end of the window are read in the same step, so the
					wait is always the one of the window that refused: rounded up, at
					least one second, at most the whole window.
				</p>
			</div>
		</div>
	)
}
