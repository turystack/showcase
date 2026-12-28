import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { StorageBullets } from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-cache/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-cache
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Keeps an answer ready, shared by several processes: on DynamoDB, the
					default, or on Redis.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-cache',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-cache',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-cache',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-cache',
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
							<code>&lt;stage&gt;-&lt;project&gt;-cache</code>, or Redis by name
						</>,
						'Groups: name what the entries have in common and drop them all with one call, on both adapters',
						'Method-level decorators: @Cache.Get, @Cache.Delete, @Cache.DeleteGroups',
						'NX and XX writes, atomic counters, superjson values',
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { CacheModule } from '@turystack/nestjs-cache'

@Module({
  imports: [
    CacheModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-cache
    })),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Before adding it: a slow read is answered first by its index, then by
					a table a routine refreshes.
				</p>
			</div>
		</div>
	)
}
