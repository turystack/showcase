import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-postal-address/')({
	component: Page,
})

const features = [
	'One port for every country: another one is another adapter',
	'ViaCEP for Brazil, public and with no key; fixed local data for tests',
	'The route on each audience you name, with no controller in the project',
	'The same route for the contract, with its mocks and its three errors',
	'Three seconds in all, and a second attempt only when the connection fails',
	'An optional cache, by a port of its own: CacheService fits as it is',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-postal-address
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The street, the city and the state of a postal code, for a form on the
					web or in an app to fill by itself.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-postal-address',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-postal-address',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-postal-address',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-postal-address',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { PostalAddressModule } from '@turystack/nestjs-postal-address'

@Module({
  imports: [
    PostalAddressModule.register(
      { adapter: 'viacep' },
      { routes: { audiences: { console: {}, customer: {} } } },
    ),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
				<CodeBlock
					code={`// GET /api/v1/customer/postal-addresses/60165-121
{
  "address_line": "Avenida Beira Mar",
  "city": "Fortaleza",
  "country": "br",
  "district": "Mucuripe",
  "postal_code": "60165-121",
  "region": "CE"
}`}
					filename="response.json"
					language="json"
				/>
			</div>
		</div>
	)
}
