import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-postal-address/postal-address-module',
)({
	component: Page,
})

const options = [
	{
		description: 'One per country: a list when you serve more than one.',
		name: 'adapter',
		required: true,
		type: "'viacep' | 'local' | PostalAddressAdapter | (…)[]",
	},
]

const setup = [
	{
		description: 'Each audience that serves the route.',
		name: 'routes.audiences',
		required: false,
		type: 'Record<string, { path?, tag?, version? }>',
	},
	{
		description: 'The provider that keeps an address found, for 30 days.',
		name: 'cache',
		required: false,
		type: 'InjectionToken<PostalAddressCache>',
	},
]

const audience = [
	{
		default: "'postal-addresses'",
		description: 'The path after the audience.',
		name: 'path',
		required: false,
		type: 'string',
	},
	{
		default: "'PostalAddress'",
		description: 'The OpenAPI tag, which names the SDK module.',
		name: 'tag',
		required: false,
		type: 'string',
	},
	{
		default: '1',
		description: 'The URI version.',
		name: 'version',
		required: false,
		type: 'number',
	},
]

const errors = [
	{
		description: 'The format is wrong. Every route already answers it.',
		name: 'validation.invalid_payload',
		required: false,
		type: '400',
	},
	{
		description: 'No address has this code.',
		name: 'postal_address.not_found',
		required: false,
		type: '404',
	},
	{
		description: 'No adapter answers for the country.',
		name: 'postal_address.country_not_supported',
		required: false,
		type: '422',
	},
	{
		description: 'The source did not answer. The person types the address.',
		name: 'postal_address.unavailable',
		required: false,
		type: '503',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					PostalAddressModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registered once, at the root. It provides the service to every module
					and serves the route on the audiences you name.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { PostalAddressModule } from '@turystack/nestjs-postal-address'

PostalAddressModule.register(
  options: PostalAddressModuleOptions | ((config: ConfigService) => PostalAddressModuleOptions),
  setup?: PostalAddressSetup,
): DynamicModule`}
					filename="postal-address.module.d.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground text-sm">
					setup is static: the routes are made while the module is built.
				</p>
				<PropsTable props={setup} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					By environment, with a cache
				</h2>
				<CodeBlock
					code={`// config.schema.ts
POSTAL_ADDRESS_ADAPTER: z.enum(['local', 'viacep']).default('viacep'),

// postal-address.audiences.ts: the module and the contract read the same map
export const postalAddressAudiences = { console: {}, customer: {} }

// app.module.ts
PostalAddressModule.register(
  (config) => ({ adapter: config.get('POSTAL_ADDRESS_ADAPTER') }),
  {
    cache: CacheService, // of @turystack/nestjs-cache, registered beside it
    routes: { audiences: postalAddressAudiences },
  },
)`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The route</h2>
				<p className="text-muted-foreground">
					<code className="font-mono text-sm">
						GET
						/api/v1/&lt;audience&gt;/postal-addresses/&#123;postal_code&#125;
					</code>
					, with an optional <code className="font-mono text-sm">country</code>{' '}
					that is <code className="font-mono text-sm">br</code> when left out.
					It asks for a session and for no permission.
				</p>
				<PropsTable props={audience} />
				<h3 className="font-display font-semibold">Errors</h3>
				<PropsTable props={errors} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In the contract</h2>
				<CodeBlock
					code={`import { defineContract } from '@turystack/nestjs-server/contract'
import { postalAddressRoutes } from '@turystack/nestjs-postal-address/contract'

export const contract = defineContract({
  title: 'Store',
  routes: [...postalAddressRoutes({ audiences: postalAddressAudiences })],
})`}
					filename="contract.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The operation is getPostalAddress. Its mocks are default, which
					answers the code asked for, and one per error: not_found, unavailable
					and country_not_supported.
				</p>
			</div>
		</div>
	)
}
