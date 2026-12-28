import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-observability/observability-module',
)({
	component: Page,
})

const options = [
	{
		description: 'The metric backend to use.',
		name: 'adapter',
		required: true,
		type: "'cloudwatch' | 'local'",
	},
	{
		description: "CloudWatch namespace (e.g. 'MyApp'); cloudwatch only.",
		name: 'cloudwatch.namespace',
		required: true,
		type: 'string',
	},
	{
		description: 'Dimensions on every metric (e.g. env, service).',
		name: 'defaultDimensions',
		type: 'Record<string, string>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					ObservabilityModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A global NestJS DynamicModule that registers the metric adapter, the
					MetricsService and the singleton behind @Measure.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { ObservabilityModule } from '@turystack/nestjs-observability'

ObservabilityModule.register(
  options: ObservabilityModuleOptions | ((config: ConfigService) => ObservabilityModuleOptions),
): DynamicModule`}
					filename="observability-module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form injects the ConfigService (needs
					ConfigModule.register). The module is global: register once, inject
					anywhere.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { Module } from '@nestjs/common'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { ObservabilityModule } from '@turystack/nestjs-observability'

const configSchema = defineConfigSchema({
  ...envSchema('METRICS_NAMESPACE', 'NODE_ENV'),
})

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    ObservabilityModule.register((config) => ({
      adapter: 'cloudwatch',
      cloudwatch: { namespace: config.get('METRICS_NAMESPACE') },
      defaultDimensions: {
        env: config.get('NODE_ENV'),
        service: 'orders-api',
      },
    })),
  ],
})
export class AppModule {}`,
							label: 'cloudwatch',
						},
						{
							code: `import { Module } from '@nestjs/common'
import { ObservabilityModule } from '@turystack/nestjs-observability'

@Module({
  imports: [
    ObservabilityModule.register({
      adapter: 'local',
      defaultDimensions: { service: 'orders-api' },
    }),
  ],
})
export class AppModule {}`,
							label: 'local',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					ObservabilityModuleOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Notes</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							'cloudwatch' writes one bare EMF JSON line to stdout, never via a
							logger — zero API calls, SDK or latency
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							defaultDimensions form one set; a metric's own dimensions add a
							combined set — query at either granularity
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							'local' is for dev: metrics go through the nestjs-logger
							LoggerService under the 'Metrics' context
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Custom backends implement ObservabilityAdapter (sync, never
							throws) bound to OBSERVABILITY_ADAPTER
						</span>
					</li>
				</ul>
				<CodeBlock
					code={`{
  "_aws": {
    "CloudWatchMetrics": [
      {
        "Dimensions": [["env", "service"], ["env", "service", "status"]],
        "Metrics": [{ "Name": "Checkout", "Unit": "Milliseconds" }],
        "Namespace": "MyApp"
      }
    ],
    "Timestamp": 1721400000000
  },
  "env": "production",
  "service": "orders-api",
  "status": "success",
  "Checkout": 412
}`}
					filename="stdout — one EMF line, shown expanded"
					language="json"
				/>
			</div>
		</div>
	)
}
