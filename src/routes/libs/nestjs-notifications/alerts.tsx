import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/alerts')({
	component: Page,
})

const alertFields = [
	{
		description: "domain.name; the rows' alert_id. Unique per app.",
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'Groups the alert like a topic’s category.',
		name: 'category',
		required: true,
		type: 'string',
	},
	{
		description:
			'The apps that show it, the same id answered to each. For one app, audience: string instead; never both.',
		name: 'audiences',
		required: true,
		type: 'string[]',
	},
	{
		description:
			'The default level, for a row whose level is null or absent. Unset, every row must carry its own.',
		name: 'level',
		required: false,
		type: "'critical' | 'warning' | 'info'",
	},
	{
		description: 'Validates each row’s variables.',
		name: 'variables',
		required: true,
		type: 'z.ZodType',
	},
	{
		description: 'subject:action, checked per person.',
		name: 'permission',
		required: false,
		type: 'string',
	},
	{
		description: 'The app’s vocabulary: { kind, to(alert) }.',
		name: 'action',
		required: false,
		type: 'NotificationAlertAction',
	},
]

const rowColumns = [
	{
		description: 'One of the source’s alerts.',
		name: 'alert_id',
		required: true,
		type: 'text',
	},
	{
		description: 'What the alert is about.',
		name: 'subject_id',
		required: true,
		type: 'text',
	},
	{
		description: 'Since when it holds; null sorts last.',
		name: 'since',
		required: true,
		type: 'timestamptz | null',
	},
	{
		description: 'Must pass the alert’s schema.',
		name: 'variables',
		required: true,
		type: 'jsonb',
	},
	{
		default: 'the alert’s level',
		description:
			'critical, warning or info; it wins over the alert’s. One kind escalates as its condition worsens.',
		name: 'level',
		required: false,
		type: 'text | null',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Alerts
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What is open for someone to do right now: an invoice past due, a
					document about to expire. Always calculated, never stored. A fact that
					happened once is a topic; a condition that holds while it lasts is an
					alert.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineNotificationAlert
				</h2>
				<p className="text-muted-foreground">The kind. It holds no query.</p>
				<CodeBlock
					code={`export const invoicePastDueAlert = defineNotificationAlert({
  id: 'billing.invoice_past_due',
  category: 'billing',
  audiences: ['console', 'management'], // or audience: 'console'
  level: 'warning', // the default; a row's level wins
  permission: 'console:invoice.read',
  variables: z.object({ invoice_number: z.string(), amount: z.number() }),
  action: { kind: 'open', to: (alert) => \`/billing/invoices/\${alert.subject_id}\` },
})

// the person's side of the same id: other variables, so another definition
export const invoicePastDueCustomerAlert = defineNotificationAlert({
  id: 'billing.invoice_past_due',
  category: 'billing',
  audience: 'customer',
  level: 'warning',
  variables: z.object({ organization_name: z.string() }),
})`}
					filename="domains/billing/src/notifications/alerts/invoice-past-due.alert.ts"
					language="ts"
				/>
				<PropsTable props={alertFields} />
				<p className="text-muted-foreground text-sm">
					Two definitions may share an id when they serve different apps, in one
					source or two. The boot fails when both serve it to the same app.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineNotificationAlertSource
				</h2>
				<p className="text-muted-foreground">
					The domain’s one SQL statement for all its alerts, with drizzle’s sql
					tag: the scope’s values are bound parameters, never concatenated.
				</p>
				<CodeBlock
					code={`export const billingAlertSource = defineNotificationAlertSource({
  alerts: [invoicePastDueAlert, paymentMethodExpiringAlert],
  query: (scope) => sql\`
    select 'billing.invoice_past_due' as alert_id, invoice_id as subject_id, due_at as since,
           case when due_at < now() - interval '7 days' then 'critical' end as level,
           jsonb_build_object('invoice_number', number, 'amount', amount_due) as variables
      from invoice
     where organization_id = \${scope.organization_id} and status = 'open' and due_at < now()
    union all
    select 'billing.payment_method_expiring', payment_method_id, null, null,
           jsonb_build_object('last4', last4)
      from payment_method
     where organization_id = \${scope.organization_id} and expires_at < now() + interval '30 days'
  \`,
})`}
					filename="domains/billing/src/notifications/billing.alerts.ts"
					language="ts"
				/>
				<PropsTable props={rowColumns} />
				<p className="text-muted-foreground text-sm">
					The scope is {'{ audience, organization_id, user_id, workspace_id }'}.
					An alert of several apps runs the statement for the app asking: filter
					by scope.audience when one sees fewer rows. Joins with other domains’
					tables are fine. Each source deserves a test on a real database.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The list</h2>
				<CodeBlock
					code={`notificationAlertService.list({ user_id, organization_id, workspace_id, audience, can })
// [{ alert_id: 'billing.invoice_past_due:inv_1', id, category, level, since, variables, action }]`}
					filename="NotificationAlertService"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							One Promise.all runs the statement of every source that has an
							alert of the audience, on the project’s PostgreSQL.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The audience and the permission (can) filter; items come critical
							→ warning → info by the row’s final level, oldest since first.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							No cache, no timeout. A failing statement fails the whole list; a
							row naming an unknown alert, carrying another level (or none,
							without a default) or failing its checks fails it with
							notifications.alert_invalid (500). A row of an id the source
							serves only to other apps is skipped.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The boot fails on two sources with one id, two alerts serving one
							id to the same app, an alert in two sources, a source with no
							alert, and sources without a query runner.
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
