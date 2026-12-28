import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-context/context-module')({
	component: Page,
})

const options = [
	{
		default: '"x-correlation-id"',
		description: 'Inbound correlation id header, kept across the chain.',
		name: 'header',
		required: false,
		type: 'string',
	},
	{
		default: 'true',
		description: 'Adds request_id, trace_id, organization_id, actor_id to logs',
		name: 'enrichLogs',
		required: false,
		type: 'boolean',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					ContextModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers the request context for the whole application.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { ContextModule } from '@turystack/nestjs-context'

ContextModule.register(
  options?: ContextModuleOptions | ((config: ConfigService) => ContextModuleOptions),
): DynamicModule`}
					filename="context.module.d.ts"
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
					ContextModuleOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { ContextModule } from '@turystack/nestjs-context'

@Module({
  imports: [ContextModule.register()],
})
export class AppModule {}`,
							label: 'Static',
						},
						{
							code: `import { ContextModule } from '@turystack/nestjs-context'
import { ConfigModule, defineConfigSchema } from '@turystack/nestjs-config'
import { z } from 'zod'

const configSchema = defineConfigSchema({ CORRELATION_HEADER: z.string() })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    ContextModule.register((config) => ({
      header: config.get('CORRELATION_HEADER'),
    })),
  ],
})
export class AppModule {}`,
							label: 'From config',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					The module is global. Logging, tracing, auditing and publishing all
					read the context, so requiring every module to import it would be
					noise.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Logs get the correlation id for free
				</h2>
				<p className="text-muted-foreground">
					With <code>enrichLogs</code> on, every line written through
					@turystack/nestjs-logger carries the operation's fields without any
					caller passing them.
				</p>
				<CodeBlock
					code={`logger.info('Order cancelled', { order_id: 'o1' })

// what the adapter receives:
{ request_id: 'req-42', trace_id: '4bf9…', organization_id: 'org-1', actor_id: 'user-9', order_id: 'o1' }`}
					filename="enrichment"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The context wins a key collision; your value moves under
					caller_fields. The logger knows nothing of this package; this module
					pushes the reader in.
				</p>
				<p className="text-muted-foreground text-sm">
					request_id is the correlation id. organization_id is the actor's, else
					the tenant. An absent field is left out.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Who opens the scope
				</h2>
				<CodeBlock
					code={`@turystack/nestjs-server       HTTP request — honours x-correlation-id, reads traceparent
@turystack/nestjs-events       one scope per record or scheduled tick, inheriting the publisher's id
@WithContext()                 anything else — CLI, custom entrypoint`}
					filename="entrypoints"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					Each of those declares this package as an <em>optional</em> peer: an
					application without it works the same, only without correlation.
				</p>
			</div>
		</div>
	)
}
