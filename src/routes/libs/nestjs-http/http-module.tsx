import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-http/http-module')({
	component: Page,
})

const moduleOptions = [
	{
		description: 'Options every client inherits.',
		name: 'defaults',
		required: false,
		type: 'HttpClientDefaults',
	},
]

const clientOptions = [
	{
		description: 'Prefix of every path; required without absoluteUrls.',
		name: 'baseUrl',
		required: false,
		type: 'string',
	},
	{
		description: 'Takes absolute URLs, behind an SSRF guard.',
		name: 'absoluteUrls',
		required: false,
		type: 'HttpAbsoluteUrlOptions',
	},
	{
		default: '10000',
		description: 'Budget of one attempt, in milliseconds.',
		name: 'timeout',
		required: false,
		type: 'number',
	},
	{
		default: '30000',
		description: 'Most ms of silence between two stream chunks.',
		name: 'streamIdleTimeout',
		required: false,
		type: 'number',
	},
	{
		description: 'Retry policy; false turns retry off.',
		name: 'retry',
		required: false,
		type: 'HttpRetryOptions | false',
	},
	{
		description: 'The circuit of this client; false turns it off.',
		name: 'circuitBreaker',
		required: false,
		type: 'HttpCircuitBreakerOptions | false',
	},
	{
		description: 'Headers sent on every request.',
		name: 'headers',
		required: false,
		type: 'Record<string, string>',
	},
	{
		description: 'Key header and policy for retried mutations.',
		name: 'idempotency',
		required: false,
		type: 'HttpIdempotencyOptions',
	},
	{
		description: 'undici dispatcher: proxy, tuned pool, MockAgent.',
		name: 'dispatcher',
		required: false,
		type: 'HttpDispatcher',
	},
	{
		description: '4xx returned as a response; a call accept wins.',
		name: 'accept',
		required: false,
		type: 'readonly number[]',
	},
	{
		default: 'true',
		description: 'Path in the log: true, false (omit) or a redactor.',
		name: 'logPath',
		required: false,
		type: 'HttpLogPath',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					HttpModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					forFeature registers one client in its adapter's module. forRoot,
					optional, sets the defaults.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { HttpModule, type HttpModuleOptions } from '@turystack/nestjs-http'

HttpModule.forFeature(
  name: HttpClientName,
  options: HttpClientOptions | ((config: ConfigService) => HttpClientOptions),
): DynamicModule

HttpModule.forRoot(
  options: HttpModuleOptions | ((config: ConfigService) => HttpModuleOptions),
): DynamicModule`}
					filename="http.module.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					forFeature in the adapter module
				</h2>
				<p className="text-muted-foreground">
					Not global: only the module that imports it can inject the client. One
					name in two forFeature calls fails the boot.
				</p>
				<CodeBlock
					code={`@Module({
  imports: [
    HttpModule.forFeature('stripe', {
      baseUrl: 'https://api.stripe.com/v1',
      idempotency: { header: 'Idempotency-Key', auto: true },
      retry: { methods: ['GET', 'POST'] },
    }),
  ],
  providers: [{ provide: PAYMENT_GATEWAY_PORT, useClass: StripePaymentGatewayAdapter }],
  exports: [PAYMENT_GATEWAY_PORT],
})
export class PaymentGatewayModule {}`}
					filename="domains/billing/src/adapters/payment-gateway/payment-gateway.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A baseUrl that is not absolute, or carries user:pw@, fails the boot:
					credentials go in headers.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HttpModuleOptions
				</h2>
				<p className="text-muted-foreground">
					forRoot is optional, global and once per app; without it the lib
					defaults apply.
				</p>
				<PropsTable props={moduleOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HttpClientOptions
				</h2>
				<p className="text-muted-foreground">
					defaults take the same options except baseUrl, absoluteUrls,
					idempotency, accept and logPath.
				</p>
				<PropsTable props={clientOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The most specific level wins
				</h2>
				<p className="text-muted-foreground">
					forRoot defaults, then forFeature, then the call. Sections merge key
					by key; false at a level turns the feature off.
				</p>
				<CodeBlock
					code={`// app.module.ts
HttpModule.forRoot({
  defaults: { timeout: 5_000, retry: { attempts: 3, backoff: 'exponential' } },
})

// domains/billing/src/adapters/payment-gateway/payment-gateway.module.ts
HttpModule.forFeature('stripe', { baseUrl: '…', timeout: 10_000, retry: { attempts: 2 } })

// stripe: timeout 10_000, retry { attempts: 2, backoff: 'exponential' }
await stripe.get('/balance', { timeout: 2_000 }) // this call: 2_000`}
					filename="precedence"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Typed names</h2>
				<CodeBlock
					code={`declare module '@turystack/nestjs-http' {
  interface HttpClientRegistry {
    stripe: true
    viacep: true
  }
}`}
					filename="http-clients.d.ts"
					language="ts"
				/>
				<CodeBlock
					code={`HttpModule.forFeature('viacpe', { baseUrl: '…' }) // type error
@InjectHttpClient('viacpe') // type error: not a configured client`}
					filename="usage"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Without the augmentation any string is accepted. A client its module
					did not register still fails the boot.
				</p>
			</div>
		</div>
	)
}
