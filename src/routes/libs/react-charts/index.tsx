import { createFileRoute, Link } from '@tanstack/react-router'
import { Chart } from '@turystack/react-charts'

import { CodeBlock, ComponentPreview } from '@/components/docs'
import { brl, grossVolumeByDay } from '@/data/react-charts-samples'

export const Route = createFileRoute('/libs/react-charts/')({
	component: Page,
})

const usageCode = `import { Chart, Sparkline } from '@turystack/react-charts'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function GrossVolume({ days }: { days: { day: string; current: number; previous: number }[] }) {
  return (
    <Chart
      title="Volume bruto"
      type="area"
      data={days}
      xKey="day"
      series={[{ key: 'current', label: 'Este mês' }]}
      compare={{ key: 'previous', label: 'Mês passado' }}
      valueFormat={(value) => money.format(value)}
      legend
      emptyText="Sem vendas no período"
      loadingText="Carregando o volume bruto"
    />
  )
}

export function BookingsTrend({ weekly }: { weekly: number[] }) {
  return <Sparkline data={weekly} trend="up" />
}`

const stylesCode = `// main.tsx — the order matters
import '@turystack/react-ui/styles.css'
import '@turystack/react-charts/styles.css'`

/** Every specifier package.json exports, and what it resolves to. */
const entryPoints = [
	[
		'@turystack/react-charts',
		'Chart, Sparkline and the slot lists',
	],
	[
		'@turystack/react-charts/web',
		'The same build, under an explicit name',
	],
	[
		'@turystack/react-charts/styles.css',
		'The utilities. Import after react-ui’s stylesheet',
	],
] as const

/** react-ui's custom properties a chart reads, and what each paints. */
const tokens = [
	[
		'--chart-1 … --chart-5',
		'Series or donut slices, in order or by color',
	],
	[
		'--muted-foreground',
		'Axis text, previous period, neutral trend',
	],
	[
		'--border',
		'Grid lines, the empty frame',
	],
	[
		'--muted',
		'Loading placeholder; bar hover band',
	],
	[
		'--background',
		'Ring on the active point; gaps between slices',
	],
	[
		'--popover, --popover-foreground',
		'The tooltip',
	],
	[
		'--radius',
		'Corners of the tooltip, frames, swatches',
	],
	[
		'--success',
		'A rising sparkline',
	],
	[
		'--destructive',
		'A falling sparkline',
	],
] as const

const slotListsCode = `import { CHART_SLOTS, SPARKLINE_SLOTS, slotClass } from '@turystack/react-charts'

CHART_SLOTS      // root, plot, frame, centerLabel, skeleton, empty, legend, tooltip…
SPARKLINE_SLOTS  // root
slotClass('chart', 'legendItem') // → 'chart-legend-item'`

function TextTable({
	head,
	rows,
}: {
	head: readonly string[]
	rows: readonly (readonly string[])[]
}) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-border border-b bg-muted/50">
						{head.map((cell) => (
							<th
								className="px-4 py-3 text-left font-medium text-muted-foreground"
								key={cell}
							>
								{cell}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr
							className={
								index < rows.length - 1 ? 'border-border border-b' : ''
							}
							key={row[0]}
						>
							{row.map((cell, column) => (
								<td
									className={
										column === 0
											? 'px-4 py-3 align-top'
											: 'px-4 py-3 align-top text-muted-foreground'
									}
									key={cell}
								>
									{column < row.length - 1 ? (
										<code className="whitespace-nowrap rounded-lg bg-muted px-1.5 py-0.5 text-xs">
											{cell}
										</code>
									) : (
										cell
									)}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

const features = [
	'Chart: line, area, bar, ranking or donut',
	'Sparkline: an axis-free trend for a KPI tile',
	"Painted only with react-ui's tokens; follows light and dark",
	'Accessible: titled, keyboard-walkable charts',
	'Loading and empty states keep the plot size',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/react-charts
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						Charts and sparklines on ECharts, painted with react-ui tokens, for
						the web.
					</p>
				</div>
			</div>

			<ComponentPreview title="Gross volume">
				<div className="w-full max-w-3xl">
					<Chart
						compare={{
							key: 'previous',
							label: 'Mês passado',
						}}
						data={grossVolumeByDay}
						emptyText="Nenhuma venda no período"
						legend
						loadingText="Carregando o volume bruto"
						series={[
							{
								key: 'current',
								label: 'Este mês',
							},
						]}
						title="Volume bruto por dia"
						type="area"
						valueFormat={(value) => brl.format(value)}
						xKey="day"
					/>
				</div>
			</ComponentPreview>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/react-charts',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/react-charts',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/react-charts',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/react-charts',
							label: 'bun',
						},
					]}
				/>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						echarts
					</code>{' '}
					is installed with it;{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						react
					</code>{' '}
					and{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						react-dom
					</code>{' '}
					19+ are peers.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Styles</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Import it after react-ui&apos;s; it reads react-ui&apos;s tokens.
				</p>
				<CodeBlock
					code={stylesCode}
					filename="main.tsx"
					language="tsx"
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Entry points</h2>
				<TextTable
					head={[
						'Import',
						'What it is',
					]}
					rows={entryPoints}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Tokens</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Every colour is react-ui’s custom property, so the host theme decides
					it.
				</p>
				<TextTable
					head={[
						'Property',
						'Paints',
					]}
					rows={tokens}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Slot lists</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Exported for tooling — the Theme lab is built from them. Each
					component page has the full table.
				</p>
				<CodeBlock
					code={slotListsCode}
					language="ts"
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
				<h2 className="font-display font-semibold text-xl">Components</h2>
				<div className="grid gap-4 sm:grid-cols-2">
					<Link
						className="rounded-lg border border-border p-4 transition-colors hover:border-lib/50"
						to="/libs/react-charts/chart"
					>
						<p className="font-display font-semibold">Chart</p>
						<p className="mt-1 text-muted-foreground text-sm">
							Line, area or bar over time, a ranking or a donut.
						</p>
					</Link>
					<Link
						className="rounded-lg border border-border p-4 transition-colors hover:border-lib/50"
						to="/libs/react-charts/sparkline"
					>
						<p className="font-display font-semibold">Sparkline</p>
						<p className="mt-1 text-muted-foreground text-sm">
							An axis-free trend for a KPI tile.
						</p>
					</Link>
				</div>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="gross-volume.tsx"
					language="tsx"
				/>
			</div>
		</div>
	)
}
