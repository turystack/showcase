import { createFileRoute } from '@tanstack/react-router'
import {
	Button,
	Card,
	DurationText,
	MoneyText,
	NumberText,
	Separator,
	Stat,
} from '@turystack/react-ui'
import {
	BedDouble,
	CalendarCheck,
	CircleAlert,
	Clock,
	MoreHorizontal,
	TrendingUp,
	Users,
} from 'lucide-react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

const statProps = [
	{
		description: 'What the number counts.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'The figure, already formatted (a node).',
		name: 'value',
		required: true,
		type: 'React.ReactNode',
	},
	{
		description: 'The change as a ratio: 0.12 renders +12%.',
		name: 'delta',
		type: 'number',
	},
	{
		default: 'true',
		description: 'False when up is bad (a cost): flips the colour only.',
		name: 'deltaGoodWhenUp',
		type: 'boolean',
	},
	{
		description: 'Replaces the default signed percent text.',
		name: 'deltaFormat',
		type: '(value: number) => string',
	},
	{
		description: 'Change already formatted. Never with delta.',
		name: 'trend',
		type: 'React.ReactNode',
	},
	{
		default: '"inline"',
		description: 'Trend position: inline (wraps if narrow) or below.',
		name: 'trendPlacement',
		type: '"inline" | "below"',
	},
	{
		description: 'Small print under the figure: period, source, caveat.',
		name: 'hint',
		type: 'string',
	},
	{
		default: '"default"',
		description: 'The hint colour; the figure stays the text colour.',
		name: 'tone',
		type: '"default" | "positive" | "warning" | "danger"',
	},
	{
		default: '"md"',
		description: 'Figure size.',
		name: 'size',
		type: '"md" | "lg" | "xl"',
	},
	{
		description: 'Top-right corner, beside the label.',
		name: 'action',
		type: 'React.ReactNode',
	},
	{
		description: 'Slot right of the figure, e.g. a sparkline.',
		name: 'chart',
		type: 'React.ReactNode',
	},
	{
		description: 'Bordered area under the figure.',
		name: 'footer',
		type: 'React.ReactNode',
	},
	{
		description: 'A node beside the label.',
		name: 'icon',
		type: 'React.ReactNode',
	},
	{
		description: 'Shows size-matched placeholders while loading.',
		name: 'loading',
		type: 'boolean',
	},
	{
		default: '"start"',
		description: 'Where the content sits.',
		name: 'align',
		type: '"start" | "center"',
	},
]

const usageCode = `import { MoneyText, NumberText, Stat } from '@turystack/react-ui'

// The structured delta: arrow by sign, colour by whether it is good
<Stat delta={0.12} hint="Last 30 days" label="Revenue" value={<MoneyText value={cents} />} />
<Stat delta={0.08} deltaGoodWhenUp={false} label="Costs" value={…} />

// A KPI tile with every slot
<Stat
  action={<Button size="icon-sm" variant="ghost" ariaLabel="More">…</Button>}
  chart={<Sparkline points={week} />}
  delta={-0.04}
  footer={<Button size="sm" variant="outline">View details</Button>}
  hint="3 past due"
  label="Overdue"
  size="lg"
  tone="danger"
  value={<MoneyText value={420000} />}
/>

// Already formatted, the other way
<Stat
  hint="Last 30 days"
  label="Revenue"
  trend={<NumberText colored signDisplay="always" value={0.12} variant="percent" />}
  value={<MoneyText value={cents} />}
/>

// While the query runs
<Stat label="Revenue" loading value="—" />

// A tile too narrow for the figure and the delta side by side
<Stat label="Revenue" trend={…} trendPlacement="below" value={…} />`

const REVENUE_WEEK = [
	8,
	9,
	7,
	11,
	12,
	11,
	14,
]

/** A caller-drawn sparkline: Stat only gives it a place. */
function Sparkline({ points }: { points: number[] }) {
	const maximum = Math.max(...points)
	const minimum = Math.min(...points)
	const range = maximum - minimum || 1
	const path = points
		.map(
			(point, index) =>
				`${(index / (points.length - 1)) * 96},${30 - ((point - minimum) / range) * 28}`,
		)
		.join(' ')

	return (
		<svg
			aria-hidden="true"
			className="h-8 w-24 text-primary"
			viewBox="0 0 96 32"
		>
			<polyline
				fill="none"
				points={path}
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="2"
			/>
		</svg>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Display
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Stat
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					One number a dashboard is built around.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={statProps} />
			</section>

			<SlotsSection slug="stat" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A row of them</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A pre-formatted{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						trend
					</code>{' '}
					is coloured by its own formatter: one colour vocabulary per screen.
				</p>
				<ComponentPreview title="Revenue, occupancy, and one still loading">
					<div className="grid w-full max-w-2xl gap-6 sm:grid-cols-3">
						<Stat
							hint="Last 30 days"
							label="Revenue"
							trend={
								<NumberText
									colored
									signDisplay="always"
									value={0.12}
									variant="percent"
								/>
							}
							value={<MoneyText value={12845000} />}
						/>
						<Stat
							hint="Rooms sold vs available"
							label="Occupancy"
							trend={
								<NumberText
									colored
									signDisplay="always"
									value={-0.04}
									variant="percent"
								/>
							}
							value={
								<NumberText
									value={0.87}
									variant="percent"
								/>
							}
						/>
						<Stat
							label="Cancellations"
							loading
							value="—"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A KPI row</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						delta
					</code>{' '}
					points by its sign and colours by whether it is good news. A rising
					cost is red.
				</p>
				<ComponentPreview title="Deltas, tones, a chart and a footer">
					<div className="grid w-full max-w-4xl gap-4 md:grid-cols-2 lg:grid-cols-4">
						<Card>
							<Card.Content>
								<Stat
									chart={<Sparkline points={REVENUE_WEEK} />}
									delta={0.12}
									hint="Últimos 30 dias"
									label="Receita"
									tone="positive"
									value={<MoneyText value={12_845_000} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									delta={0.08}
									deltaGoodWhenUp={false}
									hint="Acima do previsto"
									label="Custos"
									tone="warning"
									value={<MoneyText value={4_120_000} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									action={
										<Button
											ariaLabel="Mais opções"
											size="icon-sm"
											variant="ghost"
										>
											<MoreHorizontal />
										</Button>
									}
									delta={-0.04}
									footer={
										<Button
											block
											size="sm"
											variant="outline"
										>
											Ver detalhes
										</Button>
									}
									hint="3 vencidas"
									label="Em atraso"
									tone="danger"
									value={<MoneyText value={420_000} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									delta={0}
									hint="Mesmo que no mês passado"
									label="Ocupação"
									value={
										<NumberText
											value={0.87}
											variant="percent"
										/>
									}
								/>
							</Card.Content>
						</Card>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Figure sizes</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						size
					</code>{' '}
					sets the figure. Digits are tabular, so a row of tiles lines up.
				</p>
				<ComponentPreview title="md, lg and xl side by side">
					<div className="grid w-full max-w-2xl gap-6 sm:grid-cols-3">
						<Stat
							delta={0.12}
							label="md"
							value={<NumberText value={1284} />}
						/>
						<Stat
							delta={0.12}
							label="lg"
							size="lg"
							value={<NumberText value={1284} />}
						/>
						<Stat
							delta={0.12}
							label="xl"
							size="xl"
							value={<NumberText value={1284} />}
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">With an icon</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The icon sits beside the label, not the figure, so the number reads
					alone.
				</p>
				<ComponentPreview title="Four counts, each with its mark">
					<div className="grid w-full max-w-3xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
						<Stat
							icon={<CalendarCheck className="size-4" />}
							label="Reservas"
							value={<NumberText value={1284} />}
						/>
						<Stat
							icon={<Users className="size-4" />}
							label="Hóspedes"
							value={<NumberText value={3910} />}
						/>
						<Stat
							icon={<BedDouble className="size-4" />}
							label="Ocupação"
							value={
								<NumberText
									value={0.87}
									variant="percent"
								/>
							}
						/>
						<Stat
							icon={<Clock className="size-4" />}
							label="Estadia média"
							value={<DurationText value={309_600} />}
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">One per card</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Stat draws no box; a dashboard tile is a Stat inside a{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						Card
					</code>
					.
				</p>
				<ComponentPreview title="A row of tiles">
					<div className="grid w-full max-w-3xl gap-4 md:grid-cols-3">
						<Card>
							<Card.Content>
								<Stat
									hint="Últimos 30 dias"
									icon={<TrendingUp className="size-4" />}
									label="Receita"
									trend={
										<NumberText
											colored
											signDisplay="always"
											value={0.12}
											variant="percent"
										/>
									}
									value={<MoneyText value={12_845_000} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									hint="Quartos vendidos vs disponíveis"
									icon={<BedDouble className="size-4" />}
									label="Ocupação"
									trend={
										<NumberText
											colored
											signDisplay="always"
											value={-0.04}
											variant="percent"
										/>
									}
									value={
										<NumberText
											value={0.87}
											variant="percent"
										/>
									}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									hint="Não reembolsáveis"
									icon={<CircleAlert className="size-4" />}
									label="Cancelamentos"
									trend={
										<NumberText
											colored
											signDisplay="always"
											value={0.03}
											variant="percent"
										/>
									}
									value={<NumberText value={38} />}
								/>
							</Card.Content>
						</Card>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In a narrow tile</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Inline, the trend wraps under a long figure.{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						trendPlacement="below"
					</code>{' '}
					always gives it its own line.
				</p>
				<ComponentPreview title="Inline wrapping, and below, in two narrow tiles">
					<div className="grid w-full max-w-md grid-cols-2 gap-4">
						<Card>
							<Card.Content>
								<Stat
									hint="trendPlacement inline"
									label="Receita anual"
									trend={
										<NumberText
											colored
											signDisplay="always"
											value={0.128}
											variant="percent"
										/>
									}
									value={<MoneyText value={1_284_500_000} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									hint="trendPlacement below"
									label="Receita anual"
									trend={
										<NumberText
											colored
											signDisplay="always"
											value={0.128}
											variant="percent"
										/>
									}
									trendPlacement="below"
									value={<MoneyText value={1_284_500_000} />}
								/>
							</Card.Content>
						</Card>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Centred</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						align="center"
					</code>{' '}
					suits a card holding one figure only.
				</p>
				<ComponentPreview title="Three figures sharing one card">
					<div className="w-full max-w-2xl">
						<Card>
							<Card.Content>
								<div className="flex items-stretch justify-around gap-4">
									<Stat
										align="center"
										label="Diárias"
										value={<NumberText value={412} />}
									/>
									<Separator
										decorative
										orientation="vertical"
									/>
									<Stat
										align="center"
										label="Ticket médio"
										value={<MoneyText value={31_200} />}
									/>
									<Separator
										decorative
										orientation="vertical"
									/>
									<Stat
										align="center"
										label="Avaliação"
										value="4,8"
									/>
								</div>
							</Card.Content>
						</Card>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">While it loads</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Placeholders match the coming content, so the card does not resize.
					Hint and trend wait too.
				</p>
				<ComponentPreview title="Loaded, and loading, side by side">
					<div className="grid w-full max-w-2xl gap-4 md:grid-cols-2">
						<Card>
							<Card.Content>
								<Stat
									hint="Últimos 30 dias"
									icon={<TrendingUp className="size-4" />}
									label="Receita"
									trend={
										<NumberText
											colored
											signDisplay="always"
											value={0.12}
											variant="percent"
										/>
									}
									value={<MoneyText value={12_845_000} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Content>
								<Stat
									hint="Últimos 30 dias"
									icon={<CircleAlert className="size-4" />}
									label="Cancelamentos"
									loading
									value="—"
								/>
							</Card.Content>
						</Card>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/stat')({
	component: Page,
})
