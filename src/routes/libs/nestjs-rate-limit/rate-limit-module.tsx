import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { storageClockOption, storageOptions } from '@/data/storage-options'

export const Route = createFileRoute(
	'/libs/nestjs-rate-limit/rate-limit-module',
)({
	component: Page,
})

const properties = [
	...storageOptions('rate-limit'),
	storageClockOption,
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					RateLimitModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers the limit once, for the whole application, on a storage of
					its own: DynamoDB or Redis.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { RateLimitModule } from '@turystack/nestjs-rate-limit'

const configSchema = defineConfigSchema({ ...envSchema('DYNAMODB_TABLE_PREFIX') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    RateLimitModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-rate-limit
    })),
  ],
})
export class AppModule {}`,
							label: 'DynamoDB',
						},
						{
							code: `import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { RateLimitModule } from '@turystack/nestjs-rate-limit'

const configSchema = defineConfigSchema({ ...envSchema('REDIS_URL') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    RateLimitModule.register((config) => ({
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
					Once, in the app root: the registration is global. The application
					does not start when the table is missing. register also accepts a
					plain options object.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					RateLimitModuleOptions
				</h2>
				<PropsTable props={properties} />
			</div>
		</div>
	)
}
