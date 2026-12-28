import { createFileRoute } from '@tanstack/react-router'
import type { DataOutcome } from '@turystack/react-hooks'
import type { ActionImpactData } from '@turystack/react-ui'
import { ActionImpact, Button } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/action-impact/action-impact.types.ts`.
 */
const actionImpactProps = [
	{
		description: 'Controlled visibility; renders nothing while false.',
		name: 'open',
		type: 'boolean',
	},
	{
		description: 'The question. Names the dialog.',
		name: 'title',
		required: true,
		type: 'string',
	},
	{
		description: 'One line on what confirming does.',
		name: 'description',
		required: true,
		type: 'string',
	},
	{
		description: 'The impact read, from useDataOutcome.',
		name: 'impact',
		required: true,
		type: 'DataOutcome<ActionImpactData>',
	},
	{
		description: 'The verb asked; a read for another verb blocks.',
		name: 'action',
		type: 'string',
	},
	{
		default: 'the raw kind',
		description: 'Noun for a kind at that count; blank reads the kind.',
		name: 'kindLabel',
		type: '(kind: string, count: number) => string | undefined',
	},
	{
		default: 'messages.actionImpact.blockerFallback',
		description: 'Sentence for a blocker code; blank reads the default.',
		name: 'blockingLabel',
		type: '(code: string, count: number) => string | undefined',
	},
	{
		default: 'messages.confirm.confirm',
		description: 'Confirm button label.',
		name: 'confirmText',
		type: 'string',
	},
	{
		default: 'messages.confirm.cancel',
		description: 'Cancel button label.',
		name: 'cancelText',
		type: 'string',
	},
	{
		description: 'Confirm Button style; the reason is the impact’s.',
		name: 'confirmProps',
		type: "Omit<ButtonProps, 'disabledReason' | 'loading' | 'onClick'>",
	},
	{
		description: 'Runs on confirm; a rejection keeps the dialog open.',
		name: 'onConfirm',
		type: '() => void',
	},
	{
		description: 'Runs on cancel.',
		name: 'onCancel',
		type: '() => void',
	},
	{
		description: 'Fires on every close; set open to false here.',
		name: 'onClose',
		type: '() => void',
	},
]

const shapeCode = `// GET /{resources}/{id}/impact?action=<verb>
// zod: ActionImpactSchema() from @turystack/fields
type ActionImpactData = {
  action: string            // 'delete', 'cancel'…
  reversible: boolean       // false → acknowledge mode
  notice: string | null     // one line when nothing else is reached
  impacted: {
    kind: string            // 'organization'
    count: number           // the true total, e.g. 150
    sample: { id: string; label: string }[]  // at most 20
  }[]
  blocking: { code: string; count: number }[]  // 'billing.open_invoice'
}`

const usageCode = `import { useDataOutcome, useDisclosure } from '@turystack/react-hooks'
import { ActionImpact, Button } from '@turystack/react-ui'

const confirm = useDisclosure()
const errorText = useErrorText() // src/i18n/use-error-text
// a read of the authority, fired when the dialog opens — never counted here
const impact = useDataOutcome({
  query: useGetUserImpact(
    { action: 'delete', user_id: user.user_id },
    { query: { enabled: confirm.value } },
  ),
})

<ActionImpact
  action="delete"
  blockingLabel={(code) => errorText.reasonOf({ allowed: false, reason: code })}
  confirmProps={{ variant: 'destructive' }}
  confirmText="Delete user"
  description="Their access ends now."
  impact={impact}
  kindLabel={kindLabel} // switch over the kinds this screen knows
  onClose={confirm.off}
  onConfirm={() => remove({ user_id: user.user_id })}
  open={confirm.value}
  title={\`Delete \${user.name}?\`}
/>`

type Scenario =
	| 'pending'
	| 'error'
	| 'denied'
	| 'not_found'
	| 'blocked'
	| 'refreshing'
	| 'radius'
	| 'notice'
	| 'irreversible'

const SCENARIOS: Scenario[] = [
	'pending',
	'error',
	'denied',
	'not_found',
	'blocked',
	'refreshing',
	'radius',
	'notice',
	'irreversible',
]

const ORGANIZATIONS = [
	'Atlas Group',
	'Beacon Labs',
	'Cinder & Co',
	'Delta Freight',
	'Ember Studio',
	'Fjord Travel',
	'Granite Bank',
	'Harbor Health',
	'Iris Media',
	'Juniper Retail',
	'Kestrel Air',
	'Lumen Energy',
	'Maple Foods',
	'Nimbus Cloud',
	'Orchid Hotels',
	'Pioneer Rail',
	'Quartz Legal',
	'Raven Games',
	'Summit Tours',
	'Tidal Water',
].map((label, index) => ({
	id: `org_${index}`,
	label,
}))

const base: ActionImpactData = {
	action: 'delete',
	blocking: [],
	impacted: [],
	notice: null,
	reversible: true,
}

function success(
	data: Partial<ActionImpactData>,
): DataOutcome<ActionImpactData> {
	return {
		data: {
			...base,
			...data,
		},
		refreshing: false,
		retry: () => undefined,
		status: 'success',
	}
}

function outcomeOf(scenario: Scenario): DataOutcome<ActionImpactData> {
	switch (scenario) {
		case 'pending':
			return {
				retry: () => undefined,
				status: 'pending',
			}
		case 'error':
			return {
				error: new Error('the network went away'),
				retry: () => undefined,
				status: 'error',
			}
		case 'denied':
			return {
				reason: 'Only owners can see what this reaches',
				retry: () => undefined,
				status: 'denied',
			}
		case 'not_found':
			return {
				reason: 'This user no longer exists',
				retry: () => undefined,
				status: 'not_found',
			}
		case 'blocked':
			return success({
				blocking: [
					{
						code: 'billing.open_invoice',
						count: 1,
					},
				],
				impacted: [
					{
						count: 3,
						kind: 'project',
						sample: [],
					},
				],
			})
		case 'refreshing':
			return {
				data: {
					...base,
					impacted: [
						{
							count: 3,
							kind: 'project',
							sample: ORGANIZATIONS.slice(0, 3),
						},
					],
				},
				refreshing: true,
				retry: () => undefined,
				status: 'success',
			}
		case 'radius':
			return success({
				impacted: [
					{
						count: 150,
						kind: 'organization',
						sample: ORGANIZATIONS,
					},
					{
						count: 12,
						kind: 'invite',
						sample: [],
					},
				],
			})
		case 'notice':
			return success({
				notice: 'Invoices already issued stay in the billing history.',
			})
		case 'irreversible':
			return success({
				impacted: [
					{
						count: 2,
						kind: 'project',
						sample: ORGANIZATIONS.slice(0, 2),
					},
				],
				reversible: false,
			})
	}
}

const NOUNS: Record<
	string,
	[
		string,
		string,
	]
> = {
	invite: [
		'pending invite',
		'pending invites',
	],
	organization: [
		'organization',
		'organizations',
	],
	project: [
		'project',
		'projects',
	],
}

function kindLabel(kind: string, count: number) {
	const noun = NOUNS[kind]

	return noun ? noun[count === 1 ? 0 : 1] : kind
}

function blockingLabel(code: string, count: number) {
	return code === 'billing.open_invoice'
		? `${count} open invoice must be settled first`
		: `${count} ${code}`
}

function ScenarioDemo() {
	const [scenario, setScenario] = useState<Scenario>('radius')
	const [open, setOpen] = useState(false)

	return (
		<div className="flex flex-col items-center gap-3">
			<div className="flex flex-wrap justify-center gap-2">
				{SCENARIOS.map((name) => (
					<Button
						key={name}
						onClick={() => setScenario(name)}
						size="sm"
						variant={name === scenario ? 'default' : 'outline'}
					>
						{name}
					</Button>
				))}
			</div>
			<Button
				onClick={() => setOpen(true)}
				variant="destructive"
			>
				Delete Atlas Group
			</Button>
			<ActionImpact
				action="delete"
				blockingLabel={blockingLabel}
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Delete"
				description="Everything below goes with it."
				impact={outcomeOf(scenario)}
				kindLabel={kindLabel}
				onClose={() => setOpen(false)}
				onConfirm={() => undefined}
				open={open}
				title="Delete Atlas Group?"
			/>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/action-impact')(
	{
		component: Page,
	},
)

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Feedback
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					ActionImpact
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A Confirm that reads what an action reaches before it can be
					confirmed.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={actionImpactProps} />
			</section>

			<SlotsSection slug="action-impact" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The impact read</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Each product counts its own radius in its use-case. The shape is
					shared, so every confirmation reads it the same way.
				</p>
				<CodeBlock
					code={shapeCode}
					filename="action-impact.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Every state</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Confirm stays visible in every state. While the read is pending,
					failed, refreshing or blocked, it is inert and says why.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Twenty sampled names scroll in a fixed height; the true total heads
					them and a line counts the rest.
				</p>
				<ComponentPreview title="Pick a state, then open the dialog">
					<ScenarioDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					An action that never reaches other records uses plain Confirm instead.
				</p>
				<CodeBlock
					code={usageCode}
					filename="user-delete.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}
