import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import {
	StorageBullets,
	StorageSection,
} from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-cache/storage')({
	component: Page,
})

const differences = [
	{
		dynamodb:
			'Refused with CachePatternNotSupportedError before anything is sent: it would read the whole table',
		name: "keys('user:*'), delete(['user:*'])",
		redis: 'Works, scanning every key',
	},
	{
		dynamodb: 'One write per group, whatever its size',
		name: "deleteGroups(['user:1'])",
		redis:
			'One script over the members, not on Redis Cluster. Also drops an entry that left the group on its last write',
	},
	{
		dynamodb: 'Up to 400 KB, key and attribute names included',
		name: 'One entry',
		redis: 'Up to 512 MB',
	},
	{
		dynamodb: "The application's",
		name: 'Clock of the expiry',
		redis: "The server's",
	},
]

const headerCell = 'px-4 py-3 text-left font-medium text-muted-foreground'

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Storage
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					DynamoDB, the default, on a table of the cache's own, or Redis. One
					behaviour suite runs on both.
				</p>
			</div>

			<StorageSection
				definition={{
					constant: 'CACHE_TABLE',
					resolver: 'cacheTableName',
					resource: 'Cache',
				}}
				item={`Entry           pk (the key), value, valid_until (N, epoch ms), expires_at,
                groups and write_id when needed
Group           pk (group:<name>), generation, valid_until, expires_at`}
				library="nestjs-cache"
				permissions={
					<>
						<code>GetItem</code>, <code>PutItem</code>, <code>UpdateItem</code>{' '}
						and <code>DeleteItem</code>
					</>
				}
				redisPrefix="cache:"
				table="cache"
			>
				<StorageBullets
					items={[
						<>
							AWS deletes an expired item days after its time. The adapter never
							waits for it: <code>valid_until</code> is compared with the clock
							on every read and in the condition of every write
						</>,
						<>
							A key over 2048 bytes, or one that starts with <code>group:</code>
							, is stored under its SHA-256
						</>,
					]}
				/>
			</StorageSection>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What differs</h2>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[44rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50">
								<th className={headerCell}>Operation</th>
								<th className={headerCell}>DynamoDB</th>
								<th className={headerCell}>Redis</th>
							</tr>
						</thead>
						<tbody>
							{differences.map((row, index) => (
								<tr
									className={
										index < differences.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={row.name}
								>
									<td className="px-4 py-3">
										<code className="text-xs">{row.name}</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{row.dynamodb}
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{row.redis}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Limits of DynamoDB
				</h2>
				<StorageBullets
					items={[
						'One key takes at most 1000 write units and 3000 read units per second. Past that AWS throttles, the SDK retries and the error reaches you',
						'Every call is paid: one read unit per 4 KB, one write unit per 1 KB. A refused condition, such as NX on a taken key, costs like a write',
						'A few milliseconds per call, over HTTP, against well under one on Redis',
						'An expiry is written by one process and read by another: it is as exact as their clocks agree',
						<>
							<code>increment</code> may count twice when the network loses an
							answer and the SDK sends it again. An <code>NX</code> write
							recognizes its own
						</>,
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					When to switch to Redis
				</h2>
				<p className="text-muted-foreground">
					When one of these was measured, not expected. Until then Redis is one
					more service to run, secure and pay for.
				</p>
				<StorageBullets
					items={[
						'A single key past 1000 writes or 3000 reads per second',
						'A DynamoDB bill for these reads above the price of a Redis that is always on',
						'An operation where the milliseconds per call add up to a problem',
						'Entries over 400 KB that cannot be split',
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<p className="text-muted-foreground">
					An error of the storage is thrown as it is: the cache has no fallback
					for its absence. Two errors are the library's own.
				</p>
				<CodeBlock
					code={`CacheItemTooLargeError         cache.item_too_large
  DynamoDB, before sending an entry over 400 KB.

CachePatternNotSupportedError  cache.pattern_not_supported
  DynamoDB, on keys(pattern) or a delete with *. Nothing is deleted.`}
					filename="errors"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The raw client</h2>
				<p className="text-muted-foreground">
					<code>CACHE_ADAPTER_DYNAMODB</code> and{' '}
					<code>CACHE_ADAPTER_REDIS</code> inject it. The one of the adapter not
					in use is <code>null</code>. Another storage is a class that
					implements <code>CacheAdapter</code>, bound to{' '}
					<code>CACHE_ADAPTER</code>.
				</p>
			</div>
		</div>
	)
}
