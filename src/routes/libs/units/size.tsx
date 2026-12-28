import { createFileRoute } from '@tanstack/react-router'
import {
	formatBytes,
	gibibytes,
	gigabytes,
	kibibytes,
	kilobytes,
	mebibytes,
	megabytes,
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

export const Route = createFileRoute('/libs/units/size')({
	component: Page,
})

const PAIRS = [
	{
		binary: kibibytes,
		binaryName: 'kibibytes',
		si: kilobytes,
		siName: 'kilobytes',
	},
	{
		binary: mebibytes,
		binaryName: 'mebibytes',
		si: megabytes,
		siName: 'megabytes',
	},
	{
		binary: gibibytes,
		binaryName: 'gibibytes',
		si: gigabytes,
		siName: 'gigabytes',
	},
] as const

const LOCALES = [
	'pt-BR',
	'en-US',
	'fr-FR',
	'de-DE',
] as const

function UnitsDemo() {
	const [amount, setAmount] = useState('5')
	const n = Number(amount)

	return (
		<LiveBlock title="SI vs binary">
			<Controls>
				<TextField
					label="n"
					onChange={setAmount}
					type="number"
					value={amount}
				/>
			</Controls>
			<ResultTable
				rows={PAIRS.flatMap((pair) => [
					{
						call: `${pair.siName}(${amount})`,
						note: 'SI, ×1000',
						outcome: attempt(() => pair.si(n).toLocaleString('en-US')),
					},
					{
						call: `${pair.binaryName}(${amount})`,
						note: 'binary, ×1024 — a fraction of a byte is refused',
						outcome: attempt(() => pair.binary(n).toLocaleString('en-US')),
					},
				])}
			/>
		</LiveBlock>
	)
}

function FormatDemo() {
	const [bytes, setBytes] = useState(String(mebibytes(5)))
	const [locale, setLocale] = useState<(typeof LOCALES)[number]>('pt-BR')
	const [digits, setDigits] = useState('1')
	const count = Number(bytes)
	const maximumFractionDigits = Number(digits)

	return (
		<LiveBlock title="formatBytes">
			<Controls>
				<TextField
					label="bytes"
					onChange={setBytes}
					type="number"
					value={bytes}
				/>
				<SelectField
					label="locale"
					onChange={setLocale}
					options={LOCALES}
					value={locale}
				/>
				<TextField
					label="maximumFractionDigits"
					onChange={setDigits}
					type="number"
					value={digits}
				/>
			</Controls>
			<ResultTable
				rows={[
					{
						call: `formatBytes(${bytes}, '${locale}')`,
						note: "system: 'si' (default)",
						outcome: attempt(() =>
							formatBytes(count, locale, {
								maximumFractionDigits,
							}),
						),
					},
					{
						call: `formatBytes(${bytes}, '${locale}', { system: 'binary' })`,
						outcome: attempt(() =>
							formatBytes(count, locale, {
								maximumFractionDigits,
								system: 'binary',
							}),
						),
					},
				]}
			/>
		</LiveBlock>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">Size</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					SI and binary byte units as separate functions, so every limit says
					which one it is.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					5 MB is not 5 MiB
				</h2>
				<p className="text-muted-foreground">
					<code>kilobytes</code>, <code>megabytes</code>, <code>gigabytes</code>{' '}
					step by 1000; <code>kibibytes</code>, <code>mebibytes</code>,{' '}
					<code>gibibytes</code> by 1024. Computed on the exact decimal:{' '}
					<code>0.1</code> MB is <code>100_000</code>, and <code>1.1</code> MiB
					— not a whole byte — throws.
				</p>
				<UnitsDemo />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">formatBytes</h2>
				<p className="text-muted-foreground">
					The largest unit that keeps the number at or above 1, in the locale's
					digits. Show a limit in the system it was written in:{' '}
					<code>mebibytes(5)</code> in SI is <code>5.2 MB</code>.
				</p>
				<FormatDemo />
				<CodeBlock
					code={`import { formatBytes, mebibytes, megabytes } from '@turystack/units'

megabytes(5)                                             // 5_000_000
mebibytes(5)                                             // 5_242_880
formatBytes(1_500_000, 'pt-BR')                          // '1,5 MB'
formatBytes(mebibytes(5), 'en-US', { system: 'binary' }) // '5 MiB'
formatBytes(mebibytes(5), 'en-US')                       // '5.2 MB'
formatBytes(999_999, 'en-US')                            // '1 MB', never '1,000 kB'`}
					filename="size.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">API</h2>
				<PropsTable
					props={[
						{
							description: 'n × 1000ᵏ bytes (k = 1, 2, 3).',
							name: 'kilobytes · megabytes · gigabytes',
							type: '(n: number) => number',
						},
						{
							description: 'n × 1024ᵏ bytes (k = 1, 2, 3).',
							name: 'kibibytes · mebibytes · gibibytes',
							type: '(n: number) => number',
						},
						{
							default: "{ maximumFractionDigits: 1, system: 'si' }",
							description: 'A byte count for a person.',
							name: 'formatBytes',
							type: '(bytes, locale, options?: FormatBytesOptions) => string',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					<code>BYTES_PER_KILOBYTE</code> … <code>BYTES_PER_GIBIBYTE</code> are
					exported. A negative or non-finite count throws{' '}
					<code>RangeError</code>.
				</p>
			</div>
		</div>
	)
}
