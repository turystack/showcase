import { createFileRoute } from '@tanstack/react-router'
import { Chart } from '@turystack/react-charts'
import { Button } from '@turystack/react-ui'
import { useState } from 'react'

import {
	ChartSlotsTable,
	CodeBlock,
	ComponentPreview,
	PropsTable,
} from '@/components/docs'
import {
	bookingsByProperty,
	bookingsByWeek,
	brl,
	brlCompact,
	fiveSeriesByMonth,
	grossVolumeByDay,
	revenueByPlan,
	revenueTotal,
} from '@/data/react-charts-samples'
import { chartSlots } from '@/data/react-charts-slots'

export const Route = createFileRoute('/libs/react-charts/chart')({
	component: Page,
})

/**
 * Read from `react-charts/src/core/chart.types.ts`. Every key of
 * `ChartProps`, `ChartSeries` and `ChartCompare`, nothing more; the defaults
 * are the ones `web/chart.tsx` applies, not ones this page invents.
 */
const chartProps = [
	{
		description: 'Names the figure for assistive tech.',
		name: 'title',
		required: true,
		type: 'string',
	},
	{
		description: 'How the series are drawn.',
		name: 'type',
		required: true,
		type: '"line" | "area" | "bar" | "donut"',
	},
	{
		description: 'One row per point on the X axis.',
		name: 'data',
		required: true,
		type: 'Record<string, unknown>[]',
	},
	{
		description: 'The field naming each row: X axis, rank or slice.',
		name: 'xKey',
		required: true,
		type: 'string',
	},
	{
		description: 'What is drawn, in order. A donut reads the first.',
		name: 'series',
		required: true,
		type: 'ChartSeries[]',
	},
	{
		description: 'The previous period, drawn muted underneath.',
		name: 'compare',
		type: 'ChartCompare',
	},
	{
		description: 'Stacks the series. Area and bar only.',
		name: 'stacked',
		type: 'boolean',
	},
	{
		default: '"vertical"',
		description: 'Bar only: horizontal ranks the rows down the Y axis.',
		name: 'orientation',
		type: '"vertical" | "horizontal"',
	},
	{
		description: 'Donut only: shown in the hole, e.g. the total.',
		name: 'centerLabel',
		type: 'ReactNode',
	},
	{
		description: 'Formats value ticks and tooltip values.',
		name: 'valueFormat',
		type: '(value: number) => string',
	},
	{
		default: '<html lang> · device',
		description: 'Locale for grouping when valueFormat is unset.',
		name: 'locale',
		type: 'string',
	},
	{
		default: 'donut: true',
		description: 'Shows a legend under the plot.',
		name: 'legend',
		type: 'boolean',
	},
	{
		default: '"md"',
		description: 'Plot height: 160, 256 or 320 px / pt.',
		name: 'height',
		type: '"sm" | "md" | "lg"',
	},
	{
		description: 'Shows a placeholder the size of the plot.',
		name: 'loading',
		type: 'boolean',
	},
	{
		description: 'Announced while loading. Required.',
		name: 'loadingText',
		required: true,
		type: 'string',
	},
	{
		description: 'Shown when data is empty. Required.',
		name: 'emptyText',
		required: true,
		type: 'string',
	},
	{
		description: 'Longer text alternative for the figure.',
		name: 'description',
		type: 'string',
	},
]

const seriesProps = [
	{
		description: 'The field of each data row this series reads.',
		name: 'key',
		required: true,
		type: 'string',
	},
	{
		description: 'Name in the tooltip and legend.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'Token: paints with --chart-N. Donut slices ignore it.',
		name: 'color',
		type: '1 | 2 | 3 | 4 | 5',
	},
]

const compareProps = [
	{
		description: "The field holding the previous period's value.",
		name: 'key',
		required: true,
		type: 'string',
	},
	{
		description: 'Name in the tooltip and legend.',
		name: 'label',
		required: true,
		type: 'string',
	},
]

const setupCode = `// main.tsx — after react-ui's stylesheet, which defines the tokens
import '@turystack/react-ui/styles.css'
import '@turystack/react-charts/styles.css'

import { Chart } from '@turystack/react-charts' // or '@turystack/react-charts/web'`

const themeCode = `/* Your theme stylesheet — or paste into the Theme lab in the header */
:root {
  --chart-1: oklch(55% 0.2 280);
  --chart-2: oklch(70% 0.15 160);
}

.chart-legend-item { font-weight: 500; }
.chart-tooltip { border-width: 2px; box-shadow: none; }
.chart[data-height="lg"] :is(.chart-frame, .chart-skeleton, .chart-empty) {
  height: 28rem; /* all three, so loading and empty keep the plot size */
}`

const usageCode = `import { Chart } from '@turystack/react-charts'

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

// This period over the previous one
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

// Stacked bars, explicit colours
<Chart
  title="Reservas por canal"
  type="bar"
  stacked
  legend
  data={weeks}
  xKey="week"
  series={[
    { key: 'web', label: 'Web', color: 1 },
    { key: 'app', label: 'App', color: 2 },
    { key: 'agency', label: 'Agência', color: 3 },
  ]}
  locale="pt-BR"
  emptyText="Nenhuma reserva no período"
  loadingText="Carregando reservas por canal"
/>

// A ranking: rows down the Y axis, best first
<Chart
  title="Reservas por propriedade"
  type="bar"
  orientation="horizontal"
  data={properties}
  xKey="property"
  series={[{ key: 'confirmed', label: 'Confirmadas' }]}
  emptyText="Nenhuma reserva no período"
  loadingText="Carregando o ranking de propriedades"
/>

// A donut: how the whole splits, the total in the hole
<Chart
  title="Receita por plano"
  type="donut"
  data={plans}
  xKey="plan"
  series={[{ key: 'revenue', label: 'Receita' }]}
  valueFormat={(value) => money.format(value)}
  centerLabel={money.format(total)}
  emptyText="Sem receita no período"
  loadingText="Carregando a receita por plano"
/>

// While the query runs, and when it returns nothing
<Chart title="Volume bruto" type="line" data={[]} xKey="day" series={series} loading={isLoading} emptyText="Sem vendas no período" loadingText="Carregando o volume bruto" />`

const channelSeries = [
	{
		key: 'web',
		label: 'Web',
	},
	{
		key: 'app',
		label: 'App',
	},
	{
		key: 'agency',
		label: 'Agência',
	},
]

const currentSeries = [
	{
		key: 'current',
		label: 'Este mês',
	},
]

const previousPeriod = {
	key: 'previous',
	label: 'Mês passado',
}

const rankingSeries = [
	{
		key: 'confirmed',
		label: 'Confirmadas',
	},
]

const rankingStackedSeries = [
	{
		key: 'confirmed',
		label: 'Confirmadas',
	},
	{
		key: 'cancelled',
		label: 'Canceladas',
	},
]

const revenueSeries = [
	{
		key: 'revenue',
		label: 'Receita',
	},
]

function RevenueTotal() {
	return (
		<>
			<span>{brlCompact.format(revenueTotal)}</span>
			<span className="font-normal text-muted-foreground text-xs">por mês</span>
		</>
	)
}

const types = [
	'line',
	'area',
	'bar',
] as const

const heights = [
	'sm',
	'md',
	'lg',
] as const

const colours = [
	1,
	2,
	3,
	4,
	5,
] as const

function Code({ children }: { children: string }) {
	return (
		<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
			{children}
		</code>
	)
}

function Page() {
	const [loading, setLoading] = useState(true)

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Components
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Chart
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Line, area or bar over time, a ranking or a donut, drawn by ECharts.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Setup</h2>
				<CodeBlock
					code={setupCode}
					filename="main.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={chartProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>ChartSeries</Code> — one entry of <Code>series</Code>.
				</p>
				<PropsTable props={seriesProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>ChartCompare</Code> — the <Code>compare</Code> prop.
				</p>
				<PropsTable props={compareProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Line, area, bar</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The same data, three ways.
				</p>
				<div className="space-y-4">
					{types.map((type) => (
						<ComponentPreview
							key={type}
							title={`type="${type}"`}
						>
							<div className="w-full max-w-3xl">
								<Chart
									data={bookingsByWeek}
									emptyText="Nenhuma reserva no período"
									loadingText="Carregando reservas por canal"
									series={channelSeries}
									title={`Reservas por canal — ${type}`}
									type={type}
									xKey="week"
								/>
							</div>
						</ComponentPreview>
					))}
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Stacked</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Area and bar only; a line chart ignores it.
				</p>
				<ComponentPreview title="Stacked bar">
					<div className="w-full max-w-3xl">
						<Chart
							data={bookingsByWeek}
							emptyText="Nenhuma reserva no período"
							legend
							loadingText="Carregando reservas por canal"
							series={channelSeries}
							stacked
							title="Reservas por canal, empilhadas"
							type="bar"
							xKey="week"
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="Stacked area">
					<div className="w-full max-w-3xl">
						<Chart
							data={bookingsByWeek}
							emptyText="Nenhuma reserva no período"
							legend
							loadingText="Carregando reservas por canal"
							series={channelSeries}
							stacked
							title="Reservas por canal, área empilhada"
							type="area"
							xKey="week"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Ranking</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>orientation="horizontal"</Code> lays the bars down, best first.
					Long names are cut; the tooltip keeps them whole.
				</p>
				<ComponentPreview title='orientation="horizontal"'>
					<div className="w-full max-w-3xl">
						<Chart
							data={bookingsByProperty}
							emptyText="Nenhuma reserva no período"
							loadingText="Carregando o ranking de propriedades"
							orientation="horizontal"
							series={rankingSeries}
							title="Reservas confirmadas por propriedade"
							type="bar"
							xKey="property"
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="Stacked">
					<div className="w-full max-w-3xl">
						<Chart
							data={bookingsByProperty}
							emptyText="Nenhuma reserva no período"
							legend
							loadingText="Carregando o ranking de propriedades"
							orientation="horizontal"
							series={rankingStackedSeries}
							stacked
							title="Reservas por propriedade, confirmadas e canceladas"
							type="bar"
							xKey="property"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Donut</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					One slice per row, tokens 1–5 in order. The tooltip adds the share;{' '}
					<Code>centerLabel</Code> fills the hole.
				</p>
				<div className="grid items-start gap-4 lg:grid-cols-2">
					<ComponentPreview title="Revenue by plan">
						<div className="w-full">
							<Chart
								centerLabel={<RevenueTotal />}
								data={revenueByPlan}
								emptyText="Sem receita no período"
								loadingText="Carregando a receita por plano"
								series={revenueSeries}
								title="Receita mensal por plano"
								type="donut"
								valueFormat={(value) => brl.format(value)}
								xKey="plan"
							/>
						</div>
					</ComponentPreview>
					<ComponentPreview title="Empty">
						<div className="w-full">
							<Chart
								centerLabel={brl.format(0)}
								data={[]}
								emptyText="Sem receita no período"
								loadingText="Carregando a receita por plano"
								series={revenueSeries}
								title="Receita mensal por plano, vazia"
								type="donut"
								xKey="plan"
							/>
						</div>
					</ComponentPreview>
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Compare</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>compare</Code> adds the previous period, dashed or faint.
				</p>
				<ComponentPreview title="Line">
					<div className="w-full max-w-3xl">
						<Chart
							compare={previousPeriod}
							data={grossVolumeByDay}
							emptyText="Nenhuma venda no período"
							legend
							loadingText="Carregando o volume bruto"
							series={currentSeries}
							title="Volume bruto por dia, linha"
							type="line"
							valueFormat={(value) => brl.format(value)}
							xKey="day"
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="Bar">
					<div className="w-full max-w-3xl">
						<Chart
							compare={previousPeriod}
							data={grossVolumeByDay.slice(0, 10)}
							emptyText="Nenhuma venda no período"
							legend
							loadingText="Carregando o volume bruto"
							series={currentSeries}
							title="Volume bruto, primeiros dez dias"
							type="bar"
							valueFormat={(value) => brl.format(value)}
							xKey="day"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Formatting values
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>valueFormat</Code> formats ticks and tooltips. Without it,
					numbers follow <Code>locale</Code>, which defaults to{' '}
					<Code>&lt;html lang&gt;</Code>.
				</p>
				<div className="grid gap-4 lg:grid-cols-2">
					<ComponentPreview title="BRL">
						<div className="w-full">
							<Chart
								data={grossVolumeByDay}
								emptyText="Nenhuma venda no período"
								height="sm"
								loadingText="Carregando o volume bruto"
								series={currentSeries}
								title="Volume bruto em reais"
								type="area"
								valueFormat={(value) => brl.format(value)}
								xKey="day"
							/>
						</div>
					</ComponentPreview>
					<ComponentPreview title="Compact">
						<div className="w-full">
							<Chart
								data={grossVolumeByDay}
								emptyText="Nenhuma venda no período"
								height="sm"
								loadingText="Carregando o volume bruto"
								series={currentSeries}
								title="Volume bruto em reais, compacto"
								type="area"
								valueFormat={(value) => brlCompact.format(value)}
								xKey="day"
							/>
						</div>
					</ComponentPreview>
					<ComponentPreview title='locale="pt-BR"'>
						<div className="w-full">
							<Chart
								data={grossVolumeByDay}
								emptyText="Nenhuma venda no período"
								height="sm"
								loadingText="Carregando o volume bruto"
								locale="pt-BR"
								series={currentSeries}
								title="Volume bruto, agrupado em pt-BR"
								type="area"
								xKey="day"
							/>
						</div>
					</ComponentPreview>
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Loading and empty
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Both keep the plot size. <Code>loadingText</Code> and{' '}
					<Code>emptyText</Code> are required.
				</p>
				<ComponentPreview title="Loading">
					<div className="w-full max-w-3xl space-y-4">
						<Button onClick={() => setLoading((value) => !value)}>
							{loading ? 'Carregar dados' : 'Voltar a carregar'}
						</Button>
						<Chart
							data={bookingsByWeek}
							emptyText="Nenhuma reserva no período"
							legend
							loading={loading}
							loadingText="Carregando reservas por canal"
							series={channelSeries}
							title="Reservas por canal"
							type="line"
							xKey="week"
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="Empty">
					<div className="w-full max-w-3xl">
						<Chart
							data={[]}
							emptyText="Nenhuma venda no período selecionado"
							legend
							loadingText="Carregando o volume bruto"
							series={currentSeries}
							title="Volume bruto"
							type="area"
							xKey="day"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Heights</h2>
				<div className="space-y-4">
					{heights.map((height) => (
						<ComponentPreview
							key={height}
							title={`height="${height}"`}
						>
							<div className="w-full max-w-3xl">
								<Chart
									data={grossVolumeByDay}
									emptyText="Nenhuma venda no período"
									height={height}
									loadingText="Carregando o volume bruto"
									series={currentSeries}
									title={`Volume bruto, altura ${height}`}
									type="line"
									valueFormat={(value) => brlCompact.format(value)}
									xKey="day"
								/>
							</div>
						</ComponentPreview>
					))}
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Colours 1–5</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>color: 3</Code> paints with <Code>var(--chart-3)</Code>. Unset,
					series take 1, 2, 3… in order.
				</p>
				<ComponentPreview title="Colours 1–5">
					<div className="w-full max-w-3xl">
						<Chart
							data={fiveSeriesByMonth}
							emptyText="Sem dados para mostrar"
							legend
							loadingText="Carregando as cores de gráfico"
							series={colours.map((color) => ({
								color,
								key: `s${color}`,
								label: `--chart-${color}`,
							}))}
							title="As cinco cores de gráfico"
							type="bar"
							xKey="month"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Accessibility</h2>
				<ul className="max-w-prose list-disc space-y-2 pl-5 text-muted-foreground text-sm">
					<li>
						A <Code>figure</Code> named by <Code>title</Code>, described by{' '}
						<Code>description</Code>.
					</li>
					<li>Tab into the plot: the tooltip opens on the first point.</li>
					<li>Left and right walk the points and stop at the ends.</li>
					<li>A ranking also walks with up and down; a donut, its slices.</li>
					<li>
						<Code>Enter</Code> hides and shows the tooltip; leaving hides it.
					</li>
					<li>
						<Code>loadingText</Code> is a status, read while loading.
					</li>
				</ul>
				<p className="max-w-prose text-muted-foreground text-sm">
					The previous period is dashed or faint, not only recoloured.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Slots</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Every painted element carries a class. Try them live in the{' '}
					<strong className="text-foreground">Theme lab</strong> in the header.
				</p>
				<ChartSlotsTable slots={chartSlots} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Theming</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Tokens first, slots for what a token cannot say. The marks follow the
					tokens only: ECharts draws them.
				</p>
				<CodeBlock
					code={themeCode}
					filename="theme.css"
					language="css"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="chart.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}
