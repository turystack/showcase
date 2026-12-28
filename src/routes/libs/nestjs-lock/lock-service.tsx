import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-lock/lock-service')({
	component: Page,
})

const lockOptions = [
	{
		default: '10000',
		description:
			'How long the lock holds without a renewal, in milliseconds. A positive number.',
		name: 'timeToLiveMilliseconds',
		required: false,
		type: 'number',
	},
	{
		default: '5000',
		description: 'Max wait for the lock, in milliseconds; 0 tries once.',
		name: 'waitTimeout',
		required: false,
		type: 'number',
	},
	{
		default: '100',
		description: 'Delay between acquire retries, in milliseconds.',
		name: 'retryInterval',
		required: false,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					LockService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Injectable service that takes, renews and releases distributed locks.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { LockService, type AcquiredLock, type LockOptions } from '@turystack/nestjs-lock'

lock(key: string, options?: LockOptions): Promise<AcquiredLock>

type AcquiredLock = {
  renew: (timeToLiveMilliseconds?: number) => Promise<void>
  unlock: () => Promise<void>
}`}
					filename="lock-service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { LockService } from '@turystack/nestjs-lock'

@Injectable()
export class OrderService {
  constructor(private readonly lockService: LockService) {}

  async processOrder(orderId: string) {
    const { unlock } = await this.lockService.lock(\`order:\${orderId}\`)
    try {
      // critical section
    } finally {
      await unlock()
    }
  }
}`}
					filename="order.service.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">LockOptions</h2>
				<PropsTable props={lockOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Expiry</h2>
				<p className="text-muted-foreground">
					Set the time to live above the longest run, or renew it between the
					steps of long work.
				</p>
				<CodeBlock
					code={`const { renew, unlock } = await this.lockService.lock(\`import:\${id}\`, {
  timeToLiveMilliseconds: 30_000,
})

try {
  for (const page of pages) {
    await this.importPage(page)
    await renew() // another 30 s from now; LockLostError when it is no longer ours
  }
} finally {
  await unlock()
}`}
					filename="import-file.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Work that outlives it has lost the lock.{' '}
					<code className="text-sm">renew</code> throws,{' '}
					<code className="text-sm">unlock</code> leaves the next holder alone
					and logs a warning.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<p className="text-muted-foreground">
					Both are a <code className="text-sm">ConflictError</code> (HTTP 409)
					of <code className="text-sm">@turystack/exceptions</code>. An error of
					the storage is thrown as it is.
				</p>
				<CodeBlock
					code={`LockError       lock.not_acquired   someone else holds the lock and the wait is over
LockLostError   lock.lost           renew found the lock expired or someone else's: stop the work`}
					filename="errors"
					language="text"
				/>
				<p className="text-muted-foreground">
					The key stays off the body. The log gets it in full as{' '}
					<code className="text-sm">key</code> (
					<code className="text-sm">order:123</code>).
				</p>
				<CodeBlock
					code={`import { LockError, LockService } from '@turystack/nestjs-lock'

async processOrder(orderId: string) {
  try {
    const { unlock } = await this.lockService.lock(\`order:\${orderId}\`)
    try {
      // critical section
    } finally {
      await unlock()
    }
  } catch (error) {
    if (error instanceof LockError) {
      // 409, code 'lock.not_acquired'; error.key, logged as key
    }
  }
}`}
					filename="order.service.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
