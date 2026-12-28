import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-audit/table')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Table
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One append-only table, audit_event, owned by the project: auditTables
					declares it, the project's migrations create it. This lib ships no
					migration.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">auditTables</h2>
				<CodeBlock
					code={`import { auditTables } from '@turystack/nestjs-audit'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...eventOutboxTables(schema),
  ...auditTables(schema),
}))`}
					filename="the schema"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					AuditTrailModule refuses to boot when the schema has no audit_event.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Columns</h2>
				<CodeBlock
					code={`column               type          null  meaning
audit_event_id       text (aud_…)  no    prefixed, time-ordered id; the cursor's tie-breaker
organization_id      text          yes   whose data changed; null = a person's own account
workspace_id         text          yes   narrows the organization; only with one
actor_user_id        text          yes   who acted; set exactly for user and operator
session_id           text          yes   the sign-in; only with a person
actor_kind           text          no    user · operator · system · provider
client               text          yes   the OAuth client of the session
ip_address           text          yes   only for user and operator
user_agent           text          yes   only for user and operator
correlation_id       text          yes   the operation that published
action               text          no    one of the catalogue
subject              jsonb         no    the ids the action is about — no foreign key
changes              jsonb         no    { field: { before, after } }, {} by default
fact_reference      text          no    <action>:<fact identifier>, unique
occurred_at          timestamptz   no    when it happened, by the producer's clock
created_at           timestamptz   no    when the trail wrote it (the database's clock)
is_test              boolean       no    added by the schema builder; true inside runInTestContext`}
					filename="audit_event"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					subject has no foreign key: the trail outlives the rows it names.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Checks</h2>
				<CodeBlock
					code={`audit_event_actor_kind_check   actor_kind in ('user', 'operator', 'system', 'provider')
audit_event_actor_check        (actor_user_id is not null) = (actor_kind in ('user', 'operator'))
audit_event_session_check      session_id is null or actor_user_id is not null
audit_event_origin_check       actor_kind in ('user', 'operator') or num_nonnulls(ip_address, user_agent) = 0
audit_event_workspace_check    workspace_id is null or organization_id is not null`}
					filename="checks"
					language="bash"
				/>
				<p className="text-muted-foreground">
					The database holds the actor block consistent too: a person exactly
					for user and operator, a session only with a person, an address and an
					agent only for a person, a workspace only inside an organization.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Indexes</h2>
				<CodeBlock
					code={`audit_event_fact_reference_key                 unique (fact_reference)
audit_event_organization_id_occurred_at_index   (organization_id, occurred_at desc, audit_event_id desc)
audit_event_actor_user_id_occurred_at_index     (actor_user_id, occurred_at desc)
audit_event_correlation_id_index                (correlation_id)`}
					filename="indexes"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The first makes the write idempotent; the others serve the history by
					organization, by actor and by operation.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Append-only</h2>
				<p className="text-muted-foreground">
					The lib has no statement that updates or deletes a row, and the
					store's only write is the insert. Nothing else writes the table: the
					worker inserts from the facts the domains publish after commit.
				</p>
				<p className="text-muted-foreground text-sm">
					No erasure: the trail is never redacted nor anonymized.
				</p>
			</div>
		</div>
	)
}
