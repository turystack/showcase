import { createFileRoute } from '@tanstack/react-router'

import {
	StorageBullets,
	StorageSection,
} from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-lock/storage')({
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
					DynamoDB, the default, on a table of the lock's own, or Redis. One
					behaviour suite runs on both.
				</p>
			</div>

			<StorageSection
				definition={{
					constant: 'LOCK_TABLE',
					resolver: 'lockTableName',
					resource: 'Lock',
				}}
				item={`Item            pk (the key, or its SHA-256 over 2048 bytes), token,
                valid_until (N, epoch ms), expires_at`}
				library="nestjs-lock"
				permissions={
					<>
						<code>GetItem</code>, <code>PutItem</code>, <code>UpdateItem</code>{' '}
						and <code>DeleteItem</code>
					</>
				}
				redisPrefix="lock:"
				table="lock"
			>
				<p className="text-muted-foreground">
					A lock is taken by one conditional write, so of any number of callers
					exactly one wins. One that expired is free at once, even while AWS has
					not deleted its item.
				</p>
			</StorageSection>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Limits of DynamoDB
				</h2>
				<StorageBullets
					items={[
						'The time comes from the processes themselves. Keep their clocks synchronized, and the time to live well above the difference between them',
						'Taking, renewing and releasing are one write each, a refused attempt included. Waiting is one read per retryInterval',
						'A few milliseconds per call, over HTTP, against well under one on Redis',
						'One key takes about 1000 writes per second. Past that AWS throttles, the SDK retries and the error reaches you',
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
					When the database is enough
				</h2>
				<p className="text-muted-foreground">
					When what two processes compete for is a row, lock the row: it is
					released with the transaction and costs nothing here.
				</p>
			</div>
		</div>
	)
}
