import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-postal-address/adapter')({
	component: Page,
})

const adapters = [
	{
		description: 'Brazil, by ViaCEP. Option: timeoutMs, 3000 by default.',
		name: "'viacep' · new ViaCepAdapter(options)",
		required: false,
		type: 'br',
	},
	{
		description: 'Brazil, from fixed addresses. Option: addresses.',
		name: "'local' · new LocalAdapter(options)",
		required: false,
		type: 'br',
	},
]

const tokens = [
	{
		description: 'The adapters in use, by country.',
		name: 'POSTAL_ADDRESS_ADAPTERS',
		required: false,
		type: 'symbol',
	},
	{
		description: 'The cache in use, or null.',
		name: 'POSTAL_ADDRESS_CACHE',
		required: false,
		type: 'symbol',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Adapter
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Each adapter answers for one country. Two for the same one stop the
					boot.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Built-in</h2>
				<PropsTable props={adapters} />
				<p className="text-muted-foreground text-sm">
					ViaCEP is asked twice at most, and only when the connection failed.
					Both attempts share the same deadline.
				</p>
				<CodeBlock
					code={`import { LocalAdapter } from '@turystack/nestjs-postal-address'

// knows 01310-100, 60165-121 and 69980-000 (a whole city)
PostalAddressModule.register({ adapter: 'local' })

// or the addresses of your test
PostalAddressModule.register({
  adapter: new LocalAdapter({
    addresses: [
      {
        address_line: 'Rua das Flores',
        city: 'Curitiba',
        country: 'br',
        district: 'Centro',
        postal_code: '80020-090',
        region: 'PR',
      },
    ],
  }),
})`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Another country</h2>
				<CodeBlock
					code={`import {
  type PostalAddressAdapter,
  PostalAddressUnavailableError,
} from '@turystack/nestjs-postal-address'

export class PortugalAdapter implements PostalAddressAdapter {
  readonly country = 'pt'

  // null when it is no code of the country: nobody is asked
  normalize(postalCode: string) {
    return /^\\d{4}-\\d{3}$/.test(postalCode) ? postalCode : null
  }

  // null when the code does not exist
  async find(postalCode: string) {
    const answer = await this.source.ask(postalCode).catch(() => {
      throw new PostalAddressUnavailableError(postalCode, 'network')
    })

    return answer && toPostalAddress(answer)
  }
}

PostalAddressModule.register({ adapter: ['viacep', new PortugalAdapter(source)] })`}
					filename="portugal.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Cache</h2>
				<CodeBlock
					code={`interface PostalAddressCache {
  get<T = PostalAddress>(key: string): Promise<T | null>
  set<T = PostalAddress>(
    key: string,
    value: T,
    options: { timeToLiveSeconds: number },
  ): Promise<unknown>
}`}
					filename="postal-address.cache.interface.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Only an address found is kept. A cache that fails never stops the
					lookup.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Tokens</h2>
				<PropsTable props={tokens} />
			</div>
		</div>
	)
}
