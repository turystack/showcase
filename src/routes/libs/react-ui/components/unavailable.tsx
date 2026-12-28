import { createFileRoute } from '@tanstack/react-router'
import type { DataOutcome } from '@turystack/react-hooks'
import {
	Button,
	Card,
	Protected,
	ProtectedProvider,
	Table,
	Unavailable,
} from '@turystack/react-ui'
import { CalendarX, Sparkles } from 'lucide-react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/unavailable/unavailable.types.ts`.
 */
const unavailableProps = [
	{
		default: 'messages.unavailable.reason',
		description: 'Why, as translated text; blank reads the default.',
		name: 'reason',
		type: 'string',
	},
	{
		default: 'messages.unavailable.title',
		description: 'What is unavailable.',
		name: 'title',
		type: 'string',
	},
	{
		description: 'The path that unlocks it: request access, compare plans.',
		name: 'action',
		type: 'React.ReactNode',
	},
	{
		default: 'a lock',
		description: 'Node before the title, hidden from assistive tech.',
		name: 'icon',
		type: 'React.ReactNode',
	},
	{
		description: 'Renders the title as h1–h6; otherwise a paragraph.',
		name: 'headingLevel',
		type: '1 | 2 | 3 | 4 | 5 | 6',
	},
	{
		default: '"outlined"',
		description: 'outlined draws a dashed edge; plain none.',
		name: 'variant',
		type: '"outlined" | "plain"',
	},
	{
		default: '"md"',
		description: 'How much room it takes; sm fits a popup, lg a page.',
		name: 'size',
		type: '"sm" | "md" | "lg"',
	},
]

const verdictCode = `// The entity publishes the rule's verdict; the app owns the words.
// order.can.ship = { allowed: false, reason: 'sales.order_already_shipped' }
const { reasonOf } = useErrorText()

<Button disabledReason={reasonOf(order.can.ship)} onClick={ship}>
  Ship order
</Button>`

const usageCode = `import { Button, Protected, Table, Unavailable } from '@turystack/react-ui'

// A denied read: Table, List, Select and Loaded draw it on their own…
<Table columns={columns} itemKey="report_id" outcome={outcome} />

// …and take a card of your own when there is a way out
<Table
  deniedSection={
    outcome.status === 'denied' ? (
      <Unavailable
        action={<Button onClick={requestAccess}>Request access</Button>}
        reason={outcome.reason}
        size="sm"
        variant="plain"
      />
    ) : undefined
  }
  outcome={outcome}
  …
/>

// A whole region, known upfront: no request is made
<Protected
  fallback={<Unavailable reason={t('reports.denied')} title={t('reports.title')} />}
  permissionIds={['report:read']}
>
  <Reports />
</Protected>`

type Report = {
	name: string
	period: string
	report_id: string
}

const columns = [
	{
		key: 'name',
		label: 'Report',
	},
	{
		key: 'period',
		label: 'Period',
	},
]

const denied: DataOutcome<Report[]> = {
	reason: 'Usage reports start on the Business contract.',
	retry: () => undefined,
	status: 'denied',
}

export const Route = createFileRoute('/libs/react-ui/components/unavailable')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Guard
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Unavailable
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					The reason card of a surface the reader may not see.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={unavailableProps} />
			</section>

			<SlotsSection slug="unavailable" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A reason, not an absence
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					EmptyState’s shape with no retry: retrying a refusal changes nothing.
					The cause can be a permission, a plan or a closed period.
				</p>
				<ComponentPreview title="Three causes, one card">
					<div className="grid w-full max-w-4xl gap-4 md:grid-cols-3">
						<Unavailable
							action={<Button size="sm">Request access</Button>}
							reason="Only finance admins can see payouts."
							title="Payouts"
						/>
						<Unavailable
							action={
								<Button
									size="sm"
									variant="outline"
								>
									Compare contracts
								</Button>
							}
							icon={<Sparkles />}
							reason="Usage reports start on the Business contract."
							title="Usage reports"
						/>
						<Unavailable
							icon={<CalendarX />}
							reason="March is closed; its entries can no longer change."
							title="Entries"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Never reasonless</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A missing or blank reason reads the default label, so the card always
					says why.
				</p>
				<ComponentPreview title="reason left blank">
					<div className="w-full max-w-md">
						<Unavailable
							reason=""
							title="Payouts"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Inside a data surface
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A denied read draws it in the body, plain and small, so the header
					stays and the screen does not shrink.
				</p>
				<ComponentPreview title="Table on a denied read">
					<div className="w-full max-w-2xl">
						<Table<Report>
							columns={columns}
							itemKey="report_id"
							outcome={denied}
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Behind a guard</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					When the permission is known upfront, Protected renders it as the
					fallback and no request is made.
				</p>
				<ComponentPreview title="A card whose permission is missing">
					<ProtectedProvider permissions={[]}>
						<div className="w-full max-w-md">
							<Card>
								<Card.Header bordered>
									<Card.Title>Payouts</Card.Title>
								</Card.Header>
								<Card.Content>
									<Protected
										fallback={
											<Unavailable
												reason="Only finance admins can see payouts."
												size="sm"
											/>
										}
										permissionIds={[
											'payout:read',
										]}
									>
										<p>Payouts</p>
									</Protected>
								</Card.Content>
							</Card>
						</div>
					</ProtectedProvider>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">From a verdict</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A business rule arrives as entity.can.verb. reasonOf turns its code
					into the app’s words; the rule is never re-derived here.
				</p>
				<CodeBlock
					code={verdictCode}
					filename="order-actions.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="reports.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}
