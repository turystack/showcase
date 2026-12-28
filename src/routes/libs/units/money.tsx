import { createFileRoute } from '@tanstack/react-router'
import {
	allocate,
	basisPointsOf,
	formatMoney,
	fromMinor,
	minorUnitDigits,
	percentOf,
	toMinor,
} from '@turystack/units'
import { useState } from 'react'

import {
	attempt,
	Controls,
	LiveBlock,
	ResultTable,
	SelectField,
	TextField,
} from './-demo'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/units/money')({
	component: Page,
})

const CURRENCIES = [
	'BRL',
	'USD',
	'EUR',
	'JPY',
	'KRW',
	'CLP',
	'KWD',
	'BHD',
	'CLF',
] as const

type Currency = (typeof CURRENCIES)[number]

const ROUNDING_MODES = [
	'half-up',
	'half-even',
	'down',
	'up',
] as const

const LOCALES = [
	'pt-BR',
	'en-US',
	'fr-FR',
	'de-DE',
] as const

const MODE_NOTES: Record<(typeof ROUNDING_MODES)[number], string> = {
	down: 'toward zero',
	'half-even': "ties to the even digit (banker's)",
	'half-up': 'ties away from zero',
	up: 'away from zero',
}

function MinorUnitsDemo() {
	const [currency, setCurrency] = useState<Currency>('BRL')
	const [amount, setAmount] = useState('10.005')
	const [minor, setMinor] = useState('1234')

	return (
		<LiveBlock title="toMinor · fromMinor">
			<Controls>
				<SelectField
					label="currency"
					onChange={setCurrency}
					options={CURRENCIES}
					value={currency}
				/>
				<TextField
					label="amount (major units)"
					onChange={setAmount}
					value={amount}
				/>
				<TextField
					label="amountMinor"
					onChange={setMinor}
					type="number"
					value={minor}
				/>
			</Controls>
			<ResultTable
				rows={[
					{
						call: `minorUnitDigits('${currency}')`,
						note: 'ISO 4217, not the CLDR display default',
						outcome: attempt(() => minorUnitDigits(currency)),
					},
					{
						call: `toMinor('${amount}', '${currency}')`,
						note: 'no rounding mode: excess decimals are refused',
						outcome: attempt(() => toMinor(amount, currency)),
					},
					...ROUNDING_MODES.map((mode) => ({
						call: `toMinor('${amount}', '${currency}', '${mode}')`,
						note: MODE_NOTES[mode],
						outcome: attempt(() => toMinor(amount, currency, mode)),
					})),
					{
						call: `fromMinor(${minor}, '${currency}')`,
						note: 'for a response or a chart — never stored back',
						outcome: attempt(() => fromMinor(Number(minor), currency)),
					},
				]}
			/>
		</LiveBlock>
	)
}

function RatesDemo() {
	const [amount, setAmount] = useState('10')
	const [percent, setPercent] = useState('12.5')
	const [bps, setBps] = useState('399')

	return (
		<LiveBlock title="percentOf · basisPointsOf">
			<Controls>
				<TextField
					label="amountMinor"
					onChange={setAmount}
					type="number"
					value={amount}
				/>
				<TextField
					label="percent"
					onChange={setPercent}
					value={percent}
				/>
				<TextField
					label="bps"
					onChange={setBps}
					value={bps}
				/>
			</Controls>
			<ResultTable
				rows={ROUNDING_MODES.flatMap((mode) => [
					{
						call: `percentOf(${amount}, '${percent}', '${mode}')`,
						note: MODE_NOTES[mode],
						outcome: attempt(() => percentOf(Number(amount), percent, mode)),
					},
					{
						call: `basisPointsOf(${amount}, '${bps}', '${mode}')`,
						outcome: attempt(() => basisPointsOf(Number(amount), bps, mode)),
					},
				])}
			/>
		</LiveBlock>
	)
}

function AllocateDemo() {
	const [amount, setAmount] = useState('100')
	const [ratios, setRatios] = useState('1, 1, 1')
	const list = ratios
		.split(',')
		.map((ratio) => ratio.trim())
		.filter((ratio) => ratio.length > 0)
	const parts = attempt(() => allocate(Number(amount), list))
	const sum = parts.ok
		? (JSON.parse(parts.value) as number[]).reduce(
				(total, part) => total + part,
				0,
			)
		: null

	return (
		<LiveBlock title="allocate">
			<Controls>
				<TextField
					label="amountMinor"
					onChange={setAmount}
					type="number"
					value={amount}
				/>
				<TextField
					label="ratios (comma-separated)"
					onChange={setRatios}
					value={ratios}
				/>
			</Controls>
			<ResultTable
				rows={[
					{
						call: `allocate(${amount}, [${list.join(', ')}])`,
						note: 'largest remainder; leftover cents to the largest remainders, ties to the earlier part',
						outcome: parts,
					},
					{
						call: 'sum of the parts',
						note: 'always the amount — no cent lost or invented',
						outcome:
							sum === null
								? {
										error: 'no parts',
										ok: false,
									}
								: {
										ok: true,
										value: `${sum} ${sum === Number(amount) ? '= amount' : '≠ amount'}`,
									},
					},
				]}
			/>
		</LiveBlock>
	)
}

function FormatDemo() {
	const [amount, setAmount] = useState('123456')
	const [currency, setCurrency] = useState<Currency>('BRL')

	return (
		<LiveBlock title="formatMoney">
			<Controls>
				<TextField
					label="amountMinor"
					onChange={setAmount}
					type="number"
					value={amount}
				/>
				<SelectField
					label="currency"
					onChange={setCurrency}
					options={CURRENCIES}
					value={currency}
				/>
			</Controls>
			<ResultTable
				rows={LOCALES.map((locale) => ({
					call: `formatMoney(${amount}, '${currency}', '${locale}')`,
					outcome: attempt(() => formatMoney(Number(amount), currency, locale)),
				}))}
			/>
		</LiveBlock>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Money
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Amounts are integers in minor units at the currency's ISO 4217 scale.
					Rounding is always a parameter, never a side effect.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Minor units per currency
				</h2>
				<p className="text-muted-foreground">
					Two decimals is a BRL fact, not a money fact: JPY has none, KWD has
					three. <code>toMinor</code> moves the digits instead of multiplying,
					so <code>4.35</code> BRL is <code>435</code>, not <code>434</code>.
				</p>
				<MinorUnitsDemo />
				<CodeBlock
					code={`import { fromMinor, minorUnitDigits, toMinor } from '@turystack/units'

minorUnitDigits('BRL')               // 2
minorUnitDigits('JPY')               // 0
minorUnitDigits('KWD')               // 3

toMinor(12.34, 'BRL')                // 1234
toMinor('1000', 'JPY')               // 1000
toMinor('1.005', 'KWD')              // 1005
toMinor(10.005, 'BRL')               // RangeError — 3 decimals, BRL has 2
toMinor(10.005, 'BRL', 'half-even')  // 1000
fromMinor(1234, 'KWD')               // 1.234`}
					filename="minor-units.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					ISO, not CLDR: where CLDR only displays fewer decimals (COP, IDR, IQD)
					the ISO value is pinned. Codes with no minor unit (XAU, XDR) are
					refused.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Percentages and basis points
				</h2>
				<p className="text-muted-foreground">
					The rate is read as an exact decimal and rounded once, in the mode you
					name. 12.5% of 10 cents is exactly 1.25 before the mode decides.
				</p>
				<RatesDemo />
				<CodeBlock
					code={`import { basisPointsOf, percentOf } from '@turystack/units'

percentOf(10_000, 2.5, 'half-up')      // 250 — 2.5% of R$ 100,00
percentOf(10, 12.5, 'half-even')       // 1   — 1.25 rounds to 1
percentOf(-999, 10, 'down')            // -99 — toward zero
basisPointsOf(10_000, 399, 'half-up')  // 399 — a 3.99% fee
basisPointsOf(1, 5_000, 'half-even')   // 0   — 0.5 rounds to even`}
					filename="rates.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					allocate never loses a cent
				</h2>
				<p className="text-muted-foreground">
					Each part gets its share rounded toward zero; the leftover cents go
					one each to the largest remainders. A ratio of 0 gets 0; a negative
					amount (a refund) comes back negative.
				</p>
				<AllocateDemo />
				<CodeBlock
					code={`import { allocate } from '@turystack/units'

allocate(100, [1, 1, 1])        // [34, 33, 33]
allocate(1_000, [70, 30])       // [700, 300]
allocate(5, [0.5, 0.25, 0.25])  // [3, 1, 1]
allocate(-100, [1, 1, 1])       // [-34, -33, -33]`}
					filename="allocate.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">formatMoney</h2>
				<p className="text-muted-foreground">
					The digits reach <code>Intl.NumberFormat</code> as an exact decimal
					string, at the currency's ISO scale — so KWD shows three decimals in
					every locale.
				</p>
				<FormatDemo />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">API</h2>
				<PropsTable
					props={[
						{
							description: 'ISO 4217 minor-unit digits; throws for unknown.',
							name: 'minorUnitDigits',
							type: '(currency: string) => number',
						},
						{
							description:
								'Major → minor; excess decimals need a rounding mode.',
							name: 'toMinor',
							type: '(amount: number | string, currency, rounding?) => number',
						},
						{
							description: 'Minor → major, the nearest number. Display only.',
							name: 'fromMinor',
							type: '(amountMinor: number, currency: string) => number',
						},
						{
							description: 'percent % of an amount, rounded once.',
							name: 'percentOf',
							type: '(amountMinor, percent: number | string, rounding) => number',
						},
						{
							description: 'bps (0.01%) of an amount, rounded once.',
							name: 'basisPointsOf',
							type: '(amountMinor, bps: number | string, rounding) => number',
						},
						{
							description: 'Proportional split whose parts sum to the amount.',
							name: 'allocate',
							type: '(amountMinor, ratios: (number | string)[]) => number[]',
						},
						{
							description: 'Locale formatting at the ISO scale.',
							name: 'formatMoney',
							type: '(amountMinor, currency, locale) => string',
						},
						{
							description: 'Every code Intl knows, with its ISO digits.',
							name: 'listCurrencyMinorUnits',
							type: '() => Readonly<Record<string, number>>',
						},
						{
							description: 'Type guard for a currency with a minor unit.',
							name: 'isKnownCurrency',
							type: '(currency: unknown) => currency is string',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					<code>RoundingMode</code> is{' '}
					<code>'half-up' | 'half-even' | 'down' | 'up'</code>. A result beyond{' '}
					<code>Number.MAX_SAFE_INTEGER</code> throws <code>RangeError</code>.
				</p>
			</div>
		</div>
	)
}
