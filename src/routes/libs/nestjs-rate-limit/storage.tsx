import { createFileRoute } from '@tanstack/react-router'

import {
	StorageBullets,
	StorageSection,
} from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-rate-limit/storage')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Storage
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					DynamoDB, the default, on a table of the limit's own, or Redis. One
					behaviour suite runs on both.
				</p>
			</div>

			<StorageSection
				definition={{
					constant: 'RATE_LIMIT_TABLE',
					resolver: 'rateLimitTableName',
					resource: 'RateLimit',
				}}
				item={`Item            pk (the key, or its SHA-256 over 2048 bytes), count,
                valid_until (N, epoch ms), expires_at`}
				library="nestjs-rate-limit"
				permissions={
					<>
						<code>GetItem</code> and <code>UpdateItem</code>
					</>
				}
				redisPrefix="rate-limit:"
				table="rate-limit"
			>
				<p className="text-muted-foreground">
					AWS deletes an expired item days after its time. The count never waits
					for it: the end of the window is compared with the clock in the
					condition of the write.
				</p>
			</StorageSection>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Limits of DynamoDB
				</h2>
				<StorageBullets
					items={[
						'Every call is one write, refused ones included; two on the call that finds the last window over',
						'One key takes about 1000 writes per second. Past that AWS throttles, the SDK retries and the error reaches you',
						'A few milliseconds per call, over HTTP, against well under one on Redis',
						'The end of a window is written by one process and read by another: it is as exact as their clocks agree',
						'A hit may count twice when the network loses an answer and the SDK sends it again',
					]}
				/>
				<p className="text-muted-foreground">
					Switch to Redis when one of these was measured as the problem, not
					expected: until then it is one more service to run, secure and pay
					for.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A person, never a flood
				</h2>
				<p className="text-muted-foreground">
					This limits a person across several processes, and each call is paid.
					Raw volume is stopped at the edge, before it gets here: the proxy, the
					API gateway or a WAF.
				</p>
			</div>
		</div>
	)
}
