import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { StorageBullets } from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-lock/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-lock
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Stops two processes from doing the same thing at the same time: on
					DynamoDB, the default, or on Redis.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-lock',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-lock',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-lock',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-lock',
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
							<code>&lt;stage&gt;-&lt;project&gt;-lock</code>, or Redis by name
						</>,
						'Only who holds the lock renews or releases it',
						'renew gives long work more time, between its steps',
						'Time to live, wait timeout and retry interval per lock',
						'Method-level @Lock decorator',
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { LockModule } from '@turystack/nestjs-lock'

@Module({
  imports: [
    LockModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-lock
    })),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					For what lives outside the database. In the database, lock the row.
				</p>
			</div>
		</div>
	)
}
