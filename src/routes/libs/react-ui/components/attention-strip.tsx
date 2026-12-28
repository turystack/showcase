import { createFileRoute, Link } from '@tanstack/react-router'
import {
	AttentionStrip,
	type AttentionStripItem,
	Button,
	Switch,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/** Props read from `react-ui/src/components/attention-strip/attention-strip.types.ts`. */
const attentionStripProps = [
	{
		description: 'The pending facts. Empty renders nothing.',
		name: 'items',
		required: true,
		type: 'AttentionStripItem[]',
	},
	{
		description: 'Heads and names the strip. Defaults to a label.',
		name: 'title',
		type: 'string',
	},
]

const itemProps = [
	{
		description: 'Stable key of the fact.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'The figure: "3", "R$ 120".',
		name: 'value',
		required: true,
		type: 'React.ReactNode',
	},
	{
		description: 'What the figure counts.',
		name: 'label',
		required: true,
		type: 'React.ReactNode',
	},
	{
		description: 'How to act on it: a link or a small button.',
		name: 'action',
		type: 'React.ReactNode',
	},
	{
		default: '"warning"',
		description: 'Colour of the value.',
		name: 'tone',
		type: '"warning" | "danger" | "info"',
	},
]

const usageCode = `import { AttentionStrip, Button } from '@turystack/react-ui'

// The product decides what is pending; an empty list hides the strip
<AttentionStrip
  items={[
    {
      id: 'unpaid',
      value: 3,
      label: 'pedidos aguardando pagamento',
      action: <Button href="/orders?status=unpaid" size="sm" variant="link">Ver pedidos</Button>,
    },
    { id: 'stock', tone: 'danger', value: 2, label: 'produtos sem estoque' },
    { id: 'payout', tone: 'info', value: 1, label: 'conta de repasse por conectar' },
  ]}
/>`

function review(label: string) {
	return (
		<Button
			href="#"
			size="sm"
			variant="link"
		>
			{label}
		</Button>
	)
}

const items: AttentionStripItem[] = [
	{
		action: review('Ver pedidos'),
		id: 'unpaid',
		label: 'pedidos aguardando pagamento',
		value: 3,
	},
	{
		action: review('Repor'),
		id: 'stock',
		label: 'produtos sem estoque',
		tone: 'danger',
		value: 2,
	},
	{
		action: review('Conectar'),
		id: 'payout',
		label: 'conta de repasse por conectar',
		tone: 'info',
		value: 1,
	},
]

function EmptyDemo() {
	const [pending, setPending] = useState(true)

	return (
		<div className="w-full max-w-xl space-y-4">
			<Switch
				checked={pending}
				label="Há pendências"
				onCheckedChange={setPending}
			/>
			<AttentionStrip items={pending ? items.slice(0, 1) : []} />
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Feedback
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					AttentionStrip
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					What a screen is waiting on its reader for, one fact per line.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={attentionStripProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AttentionStripItem
				</h2>
				<PropsTable props={itemProps} />
			</section>

			<SlotsSection slug="attention-strip" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Tones</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					warning for what waits, danger for what is wrong, info for what is
					worth knowing.
				</p>
				<ComponentPreview title="Three facts on a dashboard">
					<div className="w-full max-w-xl">
						<AttentionStrip
							items={items}
							title="Precisa de você"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Nothing pending</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					An empty list renders nothing: no "all clear" line to read.
				</p>
				<ComponentPreview title="Toggle the pending fact">
					<EmptyDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Labels</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Without a title it reads{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						attentionStrip.title
					</code>{' '}
					from{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/react-ui/components/tury-messages-provider"
					>
						TuryMessagesProvider
					</Link>
					.
				</p>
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

export const Route = createFileRoute(
	'/libs/react-ui/components/attention-strip',
)({
	component: Page,
})
