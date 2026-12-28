import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { StorageBullets } from '@/components/docs/StorageSection'
import { storageOptions } from '@/data/storage-options'

export const Route = createFileRoute(
	'/libs/nestjs-idempotency/idempotency-module',
)({
	component: Page,
})

const options = [
	...storageOptions('idempotent-requests').map((option) =>
		option.name === 'adapter'
			? {
					...option,
					description:
						"Where the keys live. 'memory' is this process only, for tests.",
					type: "'dynamodb' | 'redis' | 'memory'",
				}
			: option,
	),
	{
		default: '86400',
		description: 'Key memory in seconds; overridable per operation.',
		name: 'timeToLiveSeconds',
		required: false,
		type: 'number',
	},
	{
		description:
			'What every key starts with, for two applications on one storage.',
		name: 'prefix',
		required: false,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					IdempotencyModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers idempotency once, for the whole application, on a storage of
					its own: DynamoDB or Redis.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { IdempotencyModule } from '@turystack/nestjs-idempotency'

IdempotencyModule.register(
  options:
    | IdempotencyModuleOptions
    | ((config: ConfigService) => IdempotencyModuleOptions),
): DynamicModule`}
					filename="idempotency.module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form injects the ConfigService from
					@turystack/nestjs-config — requires ConfigModule.register({'{'} schema{' '}
					{'}'}) in the app.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					IdempotencyModuleOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { IdempotencyModule } from '@turystack/nestjs-idempotency'

const configSchema = defineConfigSchema({ ...envSchema('DYNAMODB_TABLE_PREFIX') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    IdempotencyModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-idempotent-requests
      timeToLiveSeconds: 604_800,
    })),
  ],
})
export class AppModule {}`,
							label: 'DynamoDB',
						},
						{
							code: `IdempotencyModule.register((config) => ({
  adapter: 'redis',
  redis: { url: config.get('REDIS_URL') },
  timeToLiveSeconds: 604_800,
}))`,
							label: 'Redis',
						},
						{
							code: `// this process only, for tests
IdempotencyModule.register({ adapter: 'memory' })`,
							label: 'Memory',
						},
					]}
				/>
				<StorageBullets
					items={[
						'The application does not start when the table is missing',
						<>
							The adapter loads its own package:{' '}
							<code>@aws-sdk/client-dynamodb</code> or <code>ioredis</code>
						</>,
						<>
							<code>nestjs-events</code> has another table, for the messages its
							consumers already ran. Never hand its name to this module
						</>,
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Picking a TTL</h2>
				<p className="text-muted-foreground">
					The window must outlive every retry: days for a webhook retried for
					days, a minute for a request that gives up in one.
				</p>
			</div>
		</div>
	)
}
