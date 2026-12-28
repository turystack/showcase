import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { StorageBullets } from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-idempotency/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-idempotency
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Runs an operation at most once per key — for repeatable requests and
					redeliverable events.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-idempotency',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-idempotency',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-idempotency',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-idempotency',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Plus the package of the adapter: <code>@aws-sdk/client-dynamodb</code>{' '}
					for DynamoDB, <code>ioredis</code> for Redis.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<StorageBullets
					items={[
						'Replay the first result for an HTTP caller, or skip silently for a queue handler',
						'Concurrent callers of the same key wait instead of running twice',
						'A key reused with a different payload is reported, not served the wrong result',
						<>
							A table of its own,{' '}
							<code>&lt;stage&gt;-&lt;project&gt;-idempotent-requests</code>, or
							Redis by name, or memory for tests
						</>,
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Why it is needed</h2>
				<p className="text-muted-foreground">
					Delivery is at-least-once: queues redeliver, clients retry, lambdas
					rerun. Without a key, the effect is applied twice.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { IdempotencyModule } from '@turystack/nestjs-idempotency'

@Module({
  imports: [
    IdempotencyModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-idempotent-requests
    })),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
