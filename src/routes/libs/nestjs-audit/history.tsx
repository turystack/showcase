import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-audit/history')({
	component: Page,
})

const filters = [
	{
		description:
			'An organization’s rows, or null for the account-level rows (a person’s own account). Exactly one of this and all_organizations (audit.scope_required).',
		name: 'organization_id',
		type: 'string | null',
	},
	{
		description:
			'Every organization’s rows and the account-level ones: the platform operator’s scope, stated on purpose.',
		name: 'all_organizations',
		type: 'true',
	},
	{
		description: 'One workspace’s rows.',
		name: 'workspace_id',
		type: 'string',
	},
	{
		default: 'false',
		description:
			'With workspace_id, also the organization’s rows that are no workspace’s — what a session on a workspace reads.',
		name: 'include_organization_wide',
		type: 'boolean',
	},
	{
		description: 'The person who acted.',
		name: 'actor_user_id',
		type: 'string',
	},
	{
		description:
			'One action or several, each one of the catalogue (audit.action_invalid).',
		name: 'action',
		type: 'string | readonly string[]',
	},
	{
		description: 'occurred_at on or after this instant.',
		name: 'from',
		type: 'Date | string',
	},
	{
		description:
			'occurred_at on or before this instant; never before from (audit.period_invalid).',
		name: 'to',
		type: 'Date | string',
	},
	{
		description:
			'The operation that published: a person’s action and every write derived from it.',
		name: 'correlation_id',
		type: 'string',
	},
	{
		description:
			'The next_cursor of the previous page (audit.cursor_invalid otherwise).',
		name: 'cursor',
		type: 'string',
	},
	{
		default: '50',
		description: 'Rows per page, 1 to 100.',
		name: 'limit',
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					History
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					AuditTrailService reads the trail back: a list, newest first, and one
					row by id. The caller states the scope the session allows; the service
					reads no session and never implies one.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">list(query)</h2>
				<CodeBlock
					code={`const page = await this.auditTrailService.list({
  organization_id: session.organization_id,
  workspace_id: session.workspace_id, include_organization_wide: true,
  actor_user_id: query.actor_user_id, action: query.action,
  from: query.from, to: query.to, cursor: query.cursor, limit: 50,
})
// { items: AuditEvent[], next_cursor: string | null }`}
					filename="list-audit-events.use-case.ts"
					language="ts"
				/>
				<PropsTable props={filters} />
				<p className="text-muted-foreground text-sm">
					Each filter narrows; together they are all true of every row returned.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The scope</h2>
				<p className="text-muted-foreground">
					Every read states exactly one scope: organization_id (an id, or null
					for the account-level rows) or all_organizations: true. No scope, a
					blank id, or both throws audit.scope_required — a 500, because it is
					the use-case's mistake, not the client's.
				</p>
				<CodeBlock
					code={`// console: the session's organization
await auditTrailService.list({ organization_id: session.organization_id })

// backoffice: every tenant, said out loud
await auditTrailService.list({ all_organizations: true })

// a session value that came back undefined never reads every tenant
await auditTrailService.list({ organization_id: undefined })   // audit.scope_required`}
					filename="scope"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The cursor</h2>
				<p className="text-muted-foreground">
					Pages are ordered by (occurred_at, audit_event_id), newest first. The
					cursor is opaque: the last row's instant and id, base64url. The next
					page starts strictly after it.
				</p>
				<CodeBlock
					code={`let cursor: string | undefined
do {
  const page = await auditTrailService.list({ organization_id, cursor })   // the same scope on every page
  // page.items …
  cursor = page.next_cursor ?? undefined
} while (cursor)`}
					filename="paging"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The service reads one row more than the page to know whether a next
					one exists — no count. next_cursor is null on the last page. An
					edited, truncated or foreign cursor is audit.cursor_invalid.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">get(id, scope)</h2>
				<CodeBlock
					code={`await auditTrailService.get('aud_…', { organization_id: session.organization_id })
// another organization's row — or an account-level one — is audit.audit_event_not_found

await auditTrailService.get('aud_…', { all_organizations: true })
// the platform operator: any row
// no scope, a blank organization_id, or both: audit.scope_required`}
					filename="get-audit-event.use-case.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">AuditEvent</h2>
				<CodeBlock
					code={`type AuditEvent = {
  audit_event_id: string
  organization_id: string | null
  workspace_id: string | null
  actor_kind: 'user' | 'operator' | 'system' | 'provider'
  actor_user_id: string | null
  session_id: string | null
  client: string | null
  ip_address: string | null
  user_agent: string | null
  correlation_id: string | null
  action: string
  subject: Record<string, unknown>
  changes: Record<string, { before: unknown; after: unknown }>
  fact_reference: string
  occurred_at: Date
  created_at: Date
}`}
					filename="audit.types.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<CodeBlock
					code={`code                            status  when
audit.period_invalid            400     from after to, or an unreadable instant
audit.action_invalid            400     a filter by an action the catalogue does not hold
audit.cursor_invalid            400     a cursor this history did not hand out
audit.audit_event_not_found     404     no such row, or another organization's
audit.scope_required            500     list or get without its scope, with a blank one, or with both
audit.fact_invalid              500     worker only: a catalogue fact that cannot become its row
                                        — retried, then the DLQ`}
					filename="codes"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					AuditPeriodInvalidError, AuditActionInvalidError,
					AuditCursorInvalidError, AuditEventNotFoundError,
					AuditScopeRequiredError and AuditFactInvalidError carry the code and a
					human message — no row content, no actor, no payload.
				</p>
			</div>
		</div>
	)
}
