import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-audit/')({
	component: Page,
})

const features = [
	'One append-only table, audit_event, declared by auditTables(schema)',
	'A closed catalogue: defineAuditAction names each action, defineAuditCatalogue closes the set',
	'One generic worker: every event of the project reaches its queue; the catalogue’s facts are written, the rest skipped',
	'Written once per <action>:<fact id>, ON CONFLICT DO NOTHING',
	'A failed write goes back to the queue, then the DLQ; it never touches the action it records',
	'Who acted comes from the envelope, never from the payload',
	'A history: list by organization, workspace, actor, action, period and correlation, cursor-paged',
	'No erasure: the trail is never redacted nor anonymized',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-audit
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The audit trail for NestJS: who changed what, when and from where, for
					every action the product declares worth remembering.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'pnpm add @turystack/nestjs-audit',
							label: 'pnpm',
						},
						{
							code: 'npm install @turystack/nestjs-audit',
							label: 'npm',
						},
						{
							code: 'yarn add @turystack/nestjs-audit',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-audit',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Version 0.1.0, not published yet.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The flow</h2>
				<CodeBlock
					code={`API request ── commits ──> publisher.publish(Fact, data)
                              envelope: { correlation_id, actor, published_at } ← the context (nestjs-context)
   bus ── rule { source: [<project>] } ──> <stage>-<project>-adt-record-audit-event-q ──> AuditTrailHandler
                                                                    catalogue.actionsOf(name)
                                                                    ├─ none → skipped (no row, no failure)
                                                                    └─ map(fact) → row → insert … on conflict (fact_reference) do nothing
                                                                       failure → thrown → SQS redelivers → DLQ
API history ──> AuditTrailService.list({ organization_id, … }) ──> audit_event`}
					filename="flow"
					language="bash"
				/>
				<p className="text-muted-foreground">
					The trail is never written in the producer's request. The worker
					writes after the fact is on the bus, so a failed write is retried from
					its queue and never undoes the action it records.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Quick usage</h2>
				<p className="text-muted-foreground">
					An action of the catalogue: its name, what it is about, the fields it
					records the change of, the fact it comes from and how that fact
					becomes its row.
				</p>
				<CodeBlock
					code={`export const memberRoleChanged = defineAuditAction({
  action: 'member_role_changed',
  subject: z.object({ membership_id: z.string(), user_id: z.string() }),
  changes: ['role_id'],
  from: MembershipUpdated,                       // a defineEvent contract, or a list of them
  map: (fact) =>
    fact.role_id === fact.previous.role_id
      ? null                                      // not this action's fact
      : {
          organization_id: fact.organization_id,  // whose data changed; null = a person's own account
          workspace_id: fact.workspace_id,
          subject: { membership_id: fact.membership_id, user_id: fact.user_id },
          changes: { role_id: { before: fact.previous.role_id, after: fact.role_id } },
          occurred_at: fact.updated_at,
        },
})

export const auditCatalogue = defineAuditCatalogue([memberRoleChanged /* , … */])`}
					filename="domains/audit/src/audit.catalogue.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The table joins the project's schema, like the outbox; its migrations
					create it.
				</p>
				<CodeBlock
					code={`export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...eventOutboxTables(schema),
  ...auditTables(schema),
}))`}
					filename="the schema"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The workers app declares the trail's handler in one line, in the audit
					domain's folder.
				</p>
				<CodeBlock
					code={`// <stage>-<project>-adt-record-audit-event-fn: one rule (every event of the project) → its queue → this function
@Handler('eventbridge-sqs', AUDIT_TRAIL_HANDLER_OPTIONS, { queue: { maxReceive: 5 } })
export class RecordAuditEventHandler extends AuditTrailHandler {}

@Module({
  imports: [
    WorkersModule.register({ project: 'acme' }),
    DatabaseModule.register({ … }),
    AuditTrailModule.register({ catalogue: auditCatalogue }),
  ],
  providers: [RecordAuditEventHandler],
})
export class RecordAuditEventModule {}`}
					filename="apps/workers/src/domains/audit/record-audit-event.handler.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The API reads the history, stating the scope the session allows: the
					console its organization, the backoffice all_organizations: true. A
					session value that came back undefined throws audit.scope_required; it
					never reads every tenant.
				</p>
				<CodeBlock
					code={`const page = await this.auditTrailService.list({
  organization_id: session.organization_id,
  workspace_id: session.workspace_id, include_organization_wide: true,
  actor_user_id: query.actor_user_id, action: query.action,
  from: query.from, to: query.to, cursor: query.cursor, limit: 50,
})
// { items: AuditEvent[], next_cursor: string | null }

// the backoffice
await this.auditTrailService.list({ all_organizations: true, action: query.action })`}
					filename="list-audit-events.use-case.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Peers</h2>
				<CodeBlock
					code="pnpm add @nestjs/common @nestjs/core @turystack/exceptions @turystack/nestjs-database @turystack/nestjs-events @turystack/nestjs-logger drizzle-orm reflect-metadata zod"
					language="bash"
				/>
				<p className="text-muted-foreground">
					@turystack/nestjs-context in the API, with nestjs-server and
					nestjs-access, is what fills the actor block of every event; without
					it every event is system.
				</p>
				<p className="text-muted-foreground text-sm">
					Released alongside: nestjs-events carries the actor block and
					published_at in its envelope and takes @Handler('eventbridge-sqs',
					&#123; allEvents: true &#125;); nestjs-access marks an audience
					operator: true; nestjs-context gives the actor kind, sessionId and
					client, and the context ipAddress, userAgent and provider.
				</p>
			</div>
		</div>
	)
}
