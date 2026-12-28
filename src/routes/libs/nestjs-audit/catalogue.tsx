import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-audit/catalogue')({
	component: Page,
})

const actionFields = [
	{
		description:
			'<subject>_<past participle> in snake_case: a regular verb in -ed, or one of IRREGULAR_PAST_PARTICIPLES.',
		name: 'action',
		required: true,
		type: 'string',
	},
	{
		description:
			'A zod object naming at least one id: what the action is about.',
		name: 'subject',
		required: true,
		type: 'z.ZodObject',
	},
	{
		default: '[]',
		description:
			'The snake_case fields whose before and after the action records, each once.',
		name: 'changes',
		type: 'readonly string[]',
	},
	{
		description:
			'The fact(s) the action is recorded from. An object-shaped event must declare identifier.',
		name: 'from',
		required: true,
		type: 'EventContract | readonly EventContract[]',
	},
	{
		description:
			'Builds the row from one fact, already parsed by its schema. Pure: no lookup, no clock. null when the fact is not this action’s.',
		name: 'map',
		required: true,
		type: '(fact, { name }) => AuditEntry | null',
	},
]

const entryFields = [
	{
		description:
			'The organization whose data changed, whoever acted; null only for a person’s own account. Stated, never defaulted.',
		name: 'organization_id',
		required: true,
		type: 'string | null',
	},
	{
		description: 'Narrows the organization to one workspace.',
		name: 'workspace_id',
		type: 'string | null',
	},
	{
		description: 'The ids the action is about, by the action’s subject schema.',
		name: 'subject',
		required: true,
		type: 'z.input<subject>',
	},
	{
		default: '{}',
		description: '{ field: { before, after } } of the declared fields.',
		name: 'changes',
		type: 'Partial<Record<field, AuditChange>>',
	},
	{
		default: 'published_at',
		description:
			'When it happened, by the producer’s clock. Else the envelope’s published_at, else the worker’s clock.',
		name: 'occurred_at',
		type: 'Date | string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Catalogue
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A closed set in code: each action the trail records, and the facts it
					comes from. A wrong declaration fails the boot, not a write.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineAuditAction
				</h2>
				<PropsTable props={actionFields} />
				<CodeBlock
					code={`export const memberRoleChanged = defineAuditAction({
  action: 'member_role_changed',
  subject: z.object({ membership_id: z.string(), user_id: z.string() }),
  changes: ['role_id', 'role_name'],
  from: MembershipRoleChanged,
  map: (fact) => ({
    organization_id: fact.organization_id,
    subject: { membership_id: fact.membership_id, user_id: fact.user_id },
    changes: {
      role_id: { before: fact.previous.role_id, after: fact.role_id },
      role_name: { before: fact.previous.role_name, after: fact.role_name },
    },
    occurred_at: fact.updated_at,
  }),
})`}
					filename="domains/audit/src/audit.catalogue.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Checked at definition: the name, a subject with at least one key,
					distinct snake_case changes, at least one defineEvent contract in
					from, each name once, and an identifier on every object-shaped event —
					the row is keyed by &lt;action&gt;:&lt;identifier&gt;.
				</p>
				<p className="text-muted-foreground text-sm">
					An identifier is unique only per event, so an action with more than
					one event in from keys its rows by &lt;action&gt;:&lt;event
					name&gt;:&lt;identifier&gt;.
				</p>
				<CodeBlock
					code={`defineAuditAction({ action: 'member_role_change', … })
// [defineAuditAction] member_role_change: "change" is no past participle —
// an action names what happened: <subject>_<past participle> (member_role_changed, invoice_voided, payment_refunded)`}
					filename="refused at boot"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What map returns</h2>
				<PropsTable props={entryFields} />
				<p className="text-muted-foreground text-sm">
					Return null when the fact is no occurrence of the action — an update
					that changed none of its fields.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineAuditCatalogue
				</h2>
				<CodeBlock
					code={`export const auditCatalogue = defineAuditCatalogue([
  memberRoleChanged,
  memberSuspended,
])

auditCatalogue.names                       // ['member_role_changed', 'member_suspended']
auditCatalogue.events                      // every event some action is recorded from, sorted
auditCatalogue.actionsOf(MembershipUpdated.name)  // the actions recorded from it; [] when none
auditCatalogue.has('member_role_changed')  // true
auditCatalogue.schema                      // z.enum of the names: the history filter, the OpenAPI union`}
					filename="audit.catalogue.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Each name once, at least one action. Retired actions stay while rows
					name them: the history reads them by name, and the filter refuses a
					name the catalogue no longer holds.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Several actions, one fact
				</h2>
				<p className="text-muted-foreground">
					A member update may be member_role_changed or member_suspended. Each
					action writes its own row (member_role_changed:&lt;id&gt;,
					member_suspended:&lt;id&gt;), and each map returns null for the facts
					that are not its own.
				</p>
				<p className="text-muted-foreground">
					The rows of one fact are all built before any is written: a fact that
					breaks one of its actions writes none, and its retry writes them all.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What the worker refuses
				</h2>
				<CodeBlock
					code={`audit.fact_invalid — retried, then the DLQ
  a payload that breaks its event's schema
  a payload without identifier
  a map that returns neither a row nor null
  no organization_id (null is stated, never defaulted)
  a blank workspace_id, or one without an organization
  a subject off the action's schema
  a change of an undeclared field, or one that is not { before, after }
  an occurred_at that is no instant`}
					filename="AuditFactInvalidError"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The reason names paths, never values: it goes to a log line.
				</p>
			</div>
		</div>
	)
}
