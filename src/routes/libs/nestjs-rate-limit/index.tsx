import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { StorageBullets } from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-rate-limit/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-rate-limit
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Limits calls per person across several API processes: on DynamoDB, the
					default, or on Redis.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-rate-limit',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-rate-limit',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-rate-limit',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-rate-limit',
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
						<>
							A table of its own,{' '}
							<code>&lt;stage&gt;-&lt;project&gt;-rate-limit</code>, or Redis by
							name
						</>,
						'Fixed window: an atomic counter per key, with the window measured from the first hit',
						'A refusal is a 429 that says how long to wait',
						'Method-level @RateLimit decorator',
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { RateLimitModule } from '@turystack/nestjs-rate-limit'

@Module({
  imports: [
    RateLimitModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-rate-limit
    })),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					For a limit per person. Raw volume is stopped at the edge: the proxy,
					the API gateway or a WAF.
				</p>
			</div>
		</div>
	)
}
