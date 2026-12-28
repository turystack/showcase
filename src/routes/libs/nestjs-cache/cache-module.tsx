import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { storageClockOption, storageOptions } from '@/data/storage-options'

export const Route = createFileRoute('/libs/nestjs-cache/cache-module')({
	component: Page,
})

const options = [
	...storageOptions('cache'),
	storageClockOption,
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					CacheModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers the cache once, for the whole application, on DynamoDB or on
					Redis.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { CacheModule } from '@turystack/nestjs-cache'

CacheModule.register(
  options: CacheModuleOptions | ((config: ConfigService) => CacheModuleOptions),
): DynamicModule`}
					filename="cache-module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form injects the ConfigService from
					@turystack/nestjs-config — requires ConfigModule.register({'{'} schema{' '}
					{'}'}) in the app.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { CacheModule } from '@turystack/nestjs-cache'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'

const configSchema = defineConfigSchema({ ...envSchema('DYNAMODB_TABLE_PREFIX') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    CacheModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-cache
    })),
  ],
})
export class AppModule {}`,
							label: 'DynamoDB',
						},
						{
							code: `import { CacheModule } from '@turystack/nestjs-cache'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'

const configSchema = defineConfigSchema({ ...envSchema('REDIS_URL') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    CacheModule.register((config) => ({
      adapter: 'redis',
      redis: { url: config.get('REDIS_URL') },
    })),
  ],
})
export class AppModule {}`,
							label: 'Redis',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					The adapter loads its own package:{' '}
					<code>@aws-sdk/client-dynamodb</code> or <code>ioredis</code>. The
					application does not start when the table is missing.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					CacheModuleOptions
				</h2>
				<PropsTable props={options} />
			</div>
		</div>
	)
}
