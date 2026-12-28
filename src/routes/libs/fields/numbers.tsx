import { createFileRoute } from '@tanstack/react-router'
import { MoneySchema } from '@turystack/fields'
import { minorUnitDigits } from '@turystack/units'
import { useState } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/numbers')({
	component: Page,
})

const CURRENCIES = [
	'BRL',
	'USD',
	'JPY',
	'KWD',
] as const

/**
 * Runs the MoneySchema the showcase loads (the package's dist), so each cell
 * is what the build on disk answers — not what this page claims it does.
 */
function parseMoney(input: string, currency: string): string {
	try {
		const result = MoneySchema({
			currency,
		}).safeParse(input)

		if (result.success) {
			return String(result.data)
		}

		const [first] = result.error.issues
		const params = (
			first as
				| {
						params?: {
							code?: string
						}
				  }
				| undefined
		)?.params

		return params?.code ?? first?.code ?? 'invalid'
	} catch (error) {
		return error instanceof Error ? `throws: ${error.message}` : 'throws'
	}
}

function MoneyByCurrency() {
	const [input, setInput] = useState('1.234,5')

	return (
		<div className="space-y-4 rounded-lg border border-border p-4">
			<p className="font-medium text-lib text-xs">
				Live · MoneySchema(&#123; currency &#125;)
			</p>
			<label className="block max-w-sm space-y-1.5">
				<span className="font-medium text-sm">input</span>
				<input
					className="h-10 w-full rounded-md border border-border bg-background px-3 font-mono text-sm outline-none transition-colors focus:border-lib"
					onChange={(event) => setInput(event.target.value)}
					spellCheck={false}
					type="text"
					value={input}
				/>
			</label>
			<div className="overflow-x-auto rounded-lg border border-border">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-border border-b bg-muted/50">
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								currency
							</th>
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								scale
							</th>
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								parse result
							</th>
						</tr>
					</thead>
					<tbody>
						{CURRENCIES.map((currency, index) => (
							<tr
								className={
									index < CURRENCIES.length - 1 ? 'border-border border-b' : ''
								}
								key={currency}
							>
								<td className="px-4 py-3">
									<code className="text-xs">{currency}</code>
								</td>
								<td className="px-4 py-3 text-muted-foreground">
									<code className="text-xs">{minorUnitDigits(currency)}</code>
								</td>
								<td className="px-4 py-3">
									<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-lib text-xs">
										{parseMoney(input, currency)}
									</code>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Numbers and money
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Numeric fields that read masked input, refuse to invent a zero, and
					never let a currency amount touch a float.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A blank field is not a zero
				</h2>
				<CodeBlock
					code={`import { NumberSchema } from '@turystack/fields'

z.coerce.number().parse('')     // 0
z.coerce.number().parse('  ')   // 0

NumberSchema().safeParse('')        // required
NumberSchema().safeParse('abc')     // not_a_number
NumberSchema().safeParse('1e5')     // not_a_number
NumberSchema().parse('1.234,56')    // 1234.56`}
					filename="number.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Money is an integer
				</h2>
				<p className="text-muted-foreground">
					<code>MoneySchema</code> builds minor units from the digits — no float
					rounding. Extra decimals are rejected, never silently rounded.
				</p>
				<p className="text-muted-foreground">
					The scale comes from the currency: <code>currency</code> (default{' '}
					<code>'BRL'</code>) reads its ISO 4217 minor units from{' '}
					<code>@turystack/units</code> — 2 for BRL, 0 for JPY, 3 for KWD. A yen
					amount with centavos is refused; an unknown code throws when the
					schema is built. <code>scale</code> stays as an override for an amount
					finer than the currency, such as fuel per litre.
				</p>
				<MoneyByCurrency />
				<CodeBlock
					code={`import { MoneySchema, DecimalSchema } from '@turystack/fields'

Math.round(1.005 * 100)                    // 100 — a cent gone

MoneySchema().parse('R$ 1.234,56')         // 123456 — BRL, 2 digits
MoneySchema().safeParse('10,999')          // too_many_decimals

MoneySchema({ currency: 'JPY' }).parse('1234')     // 1234 — 0 digits
MoneySchema({ currency: 'JPY' }).safeParse('10,5') // too_many_decimals
MoneySchema({ currency: 'KWD' }).parse('1.234')    // 1234 — 3 digits
MoneySchema({ currency: 'XYZ' })                   // throws: not an ISO 4217 code

// finer than the currency: the override
MoneySchema({ currency: 'BRL', scale: 3 }).parse('5,899')  // 5899

// Mirrors numeric(precision, scale): validated here, not at INSERT time
DecimalSchema({ precision: 6, scale: 2 }).parse('1.234,5')   // '1234.50'
DecimalSchema({ precision: 4, scale: 2 }).safeParse('12345') // precision_exceeded`}
					filename="money.ts"
					language="ts"
				/>
				<PropsTable
					props={[
						{
							default: "'BRL'",
							description:
								'ISO 4217 code. Sets the default scale and names the amount in the OpenAPI.',
							name: 'currency',
							type: 'string',
						},
						{
							default: "the currency's minor units",
							description: 'Override for an amount finer than the currency.',
							name: 'scale',
							type: 'number',
						},
						{
							default: '0',
							description: 'Smallest amount, in minor units.',
							name: 'minCents',
							type: 'number',
						},
						{
							description: 'Largest amount, in minor units.',
							name: 'maxCents',
							type: 'number',
						},
						{
							default: "'auto'",
							description: 'Which character is the decimal point.',
							name: 'separator',
							type: "'auto' | 'comma' | 'dot'",
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					The request side publishes the amount in major units with{' '}
					<code>multipleOf: 1 / 10^scale</code> (0.001 for KWD); the response
					side, the integer in minor units.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Schemas</h2>
				<PropsTable
					props={[
						{
							description:
								'Decimal; blank is required, NaN/Infinity/exponents refused.',
							name: 'NumberSchema',
							type: '(options?: NumberOptions) => ZodType<number>',
						},
						{
							description:
								'Integer; fractions rejected, not truncated; safe range.',
							name: 'IntSchema',
							type: '(options?) => ZodType<number>',
						},
						{
							description:
								'Positive integer in steps from min (sixes: 6, 12, not 8).',
							name: 'QuantitySchema',
							type: '(options?: QuantityOptions) => ZodType<number>',
						},
						{
							description:
								"Percentage with an explicit scale (0-1 or 0-100); '45%' ok.",
							name: 'PercentageSchema',
							type: '(options?: PercentageOptions) => ZodType<number>',
						},
						{
							description:
								"Integer minor units, built from digits; scale from the currency's ISO digits.",
							name: 'MoneySchema',
							type: '(options?: MoneyOptions) => ZodType<number>',
						},
						{
							description:
								'Fixed-precision decimal string, like numeric(p, s).',
							name: 'DecimalSchema',
							type: '(options: DecimalOptions) => ZodType<string>',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Which character is the decimal point
				</h2>
				<p className="text-muted-foreground">
					<code>'auto'</code> takes the last of <code>.</code> and{' '}
					<code>,</code> as decimal. For pt-BR masks sending{' '}
					<code>'1.234'</code>, use <code>separator: 'comma'</code>.
				</p>
				<CodeBlock
					code={`import { parseDecimal } from '@turystack/fields'

parseDecimal('R$ 1.234,56', 'auto')  // { sign: '', integer: '1234', fraction: '56' }
parseDecimal('1.234', 'comma')       // { sign: '', integer: '1234', fraction: '' }
parseDecimal('1.234', 'auto')        // { sign: '', integer: '1', fraction: '234' }`}
					filename="separator.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
