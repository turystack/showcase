import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-postal-address/postal-address-service',
)({
	component: Page,
})

const input = [
	{
		description: 'With or without its separator.',
		name: 'postal_code',
		required: true,
		type: 'string',
	},
	{
		description: 'ISO 3166-1 alpha-2, in either case.',
		name: 'country',
		required: true,
		type: 'string',
	},
]

const output = [
	{
		description: 'As the country writes it: 60165-121.',
		name: 'postal_code',
		required: true,
		type: 'string',
	},
	{
		description: 'Street, with no number. null when the code covers a city.',
		name: 'address_line',
		required: true,
		type: 'string | null',
	},
	{
		description: 'Neighbourhood. null when the code covers a city.',
		name: 'district',
		required: true,
		type: 'string | null',
	},
	{
		description: 'City.',
		name: 'city',
		required: true,
		type: 'string',
	},
	{
		description: 'State or province, by its short name: CE.',
		name: 'region',
		required: true,
		type: 'string',
	},
	{
		description: 'ISO 3166-1 alpha-2, lower-cased.',
		name: 'country',
		required: true,
		type: 'string',
	},
]

const errors = [
	{
		description: 'The format is wrong. Nobody was asked.',
		name: 'PostalAddressInvalidCodeError',
		required: false,
		type: '400',
	},
	{
		description: 'No address has this code.',
		name: 'PostalAddressNotFoundError',
		required: false,
		type: '404',
	},
	{
		description: 'No adapter answers for the country.',
		name: 'PostalAddressCountryNotSupportedError',
		required: false,
		type: '422',
	},
	{
		description: 'reason: timeout, network, status or invalid_answer.',
		name: 'PostalAddressUnavailableError',
		required: false,
		type: '503',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					PostalAddressService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					For a use-case that needs the address itself. A form reads the route.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">find</h2>
				<CodeBlock
					code={`import { PostalAddressService } from '@turystack/nestjs-postal-address'

@Injectable()
export class QuoteDeliveryUseCase {
  constructor(private readonly postalAddressService: PostalAddressService) {}

  async execute(input: QuoteDeliveryInput) {
    const { city, region } = await this.postalAddressService.find({
      country: 'br',
      postal_code: input.postal_code,
    })

    return this.deliveryRates.quote({ city, region })
  }
}`}
					filename="quote-delivery.use-case.ts"
					language="ts"
				/>
				<PropsTable props={input} />
				<h3 className="font-display font-semibold">PostalAddress</h3>
				<PropsTable props={output} />
				<h3 className="font-display font-semibold">Errors</h3>
				<PropsTable props={errors} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What leaves the process
				</h2>
				<p className="text-muted-foreground">
					Only the postal code, to the source and to the log. The log line holds
					the code and the result: found, not_found or the reason it was
					unavailable.
				</p>
			</div>
		</div>
	)
}
