import { createFileRoute } from '@tanstack/react-router'
import { NotificationAlertCard } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/notification-alert-card/notification-alert-card.types.ts`
 * and the destructuring default in `notification-alert-card.tsx`.
 */
const notificationAlertCardProps = [
	{
		description: 'What is waiting.',
		name: 'title',
		required: true,
		type: 'React.ReactNode',
	},
	{
		description: 'What it means and what resolves it.',
		name: 'description',
		required: true,
		type: 'React.ReactNode',
	},
	{
		description: 'Where it is resolved; every alert has one.',
		name: 'action',
		required: true,
		type: '{ label: string; href?: string; onClick?: () => void }',
	},
	{
		default: '"warning"',
		description: 'Tone and icon of the tile.',
		name: 'level',
		type: '"info" | "warning" | "critical"',
	},
	{
		description: 'Where it came from, before the time.',
		name: 'source',
		type: 'string',
	},
	{
		description: 'Since when it is open; the relative time stays live.',
		name: 'at',
		type: 'Date',
	},
	{
		description: 'Replaces the level’s icon.',
		name: 'icon',
		type: 'React.ReactNode',
	},
	{
		description: 'Shows the close button; what closing means is yours.',
		name: 'onClose',
		type: '() => void',
	},
]

const THREE_DAYS_AGO = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)

const usageCode = `import { NotificationAlertCard } from '@turystack/react-ui'

<NotificationAlertCard
  action={{ href: '/shipments', label: 'See shipment' }}
  at={alert.since}
  description="Call the customer or send it back to the warehouse."
  level="warning"
  onClose={() => hide(alert.id)}
  source="Shipping"
  title="Shipment waiting for pickup"
/>`

function ClosablePreview() {
	const [open, setOpen] = useState(true)

	return (
		<div className="w-full max-w-md">
			{open ? (
				<NotificationAlertCard
					action={{
						label: 'See shipment',
						onClick: () => undefined,
					}}
					at={THREE_DAYS_AGO}
					description="Call the customer or send it back to the warehouse."
					onClose={() => setOpen(false)}
					source="Shipping"
					title="Shipment waiting for pickup"
				/>
			) : (
				<p className="text-muted-foreground text-sm">Closed on this device.</p>
			)}
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Notifications
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					NotificationAlertCard
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					An open alert: what is waiting, since when, and where to resolve it.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={notificationAlertCardProps} />
			</section>

			<SlotsSection slug="notification-alert-card" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Levels</h2>
				<ComponentPreview title="info, warning and critical">
					<div className="flex w-full max-w-md flex-col gap-3">
						<NotificationAlertCard
							action={{
								label: 'Read it',
								onClick: () => undefined,
							}}
							description="The new terms start next month."
							level="info"
							title="Terms updated"
						/>
						<NotificationAlertCard
							action={{
								label: 'Renew',
								onClick: () => undefined,
							}}
							description="Two contracts end this week."
							level="warning"
							title="Contracts about to end"
						/>
						<NotificationAlertCard
							action={{
								label: 'Update the card',
								onClick: () => undefined,
							}}
							description="The last charge was refused."
							level="critical"
							title="Payment failed"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Closing</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Closing hides the alert; it never resolves it.
				</p>
				<ComponentPreview title="With a source, a time and a close button">
					<ClosablePreview />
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

export const Route = createFileRoute(
	'/libs/react-ui/components/notification-alert-card',
)({
	component: Page,
})
