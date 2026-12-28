import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-audit/worker')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Worker
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One generic worker: an EventBridge rule takes every event of the
					project into the trail's own queue; the worker writes the catalogue's
					facts and skips the rest.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AuditTrailHandler
				</h2>
				<CodeBlock
					code={`// apps/workers/src/domains/audit/record-audit-event.handler.ts — <stage>-<project>-adt-record-audit-event-fn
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
					filename="apps/workers/src/domains/audit"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The folder is the domain code: domains/audit/ is adt. The lib ships
					the body undecorated — a @Handler inside it would register a lambda in
					every process that imports the lib.
				</p>
				<p className="text-muted-foreground text-sm">
					execute(event: DeliveredEvent) calls AuditTrailService.record(event).
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AUDIT_TRAIL_HANDLER_OPTIONS
				</h2>
				<CodeBlock
					code={`export const AUDIT_TRAIL_HANDLER_OPTIONS: AllEventsHandlerOptions = {
  allEvents: true,
  deduplication: {
    disabled: 'the trail writes once per <action>:<fact id> — ON CONFLICT (fact_reference) DO NOTHING',
  },
}`}
					filename="audit.handler.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					allEvents is the @Handler option of @turystack/nestjs-events: one rule
					matching the bus by source alone — the project, or trigger.sources
					when the API publishes with another source — so every event reaches
					one queue and one function.
				</p>
				<p className="text-muted-foreground">
					execute receives a DeliveredEvent: name, data exactly as published (no
					schema is known, nothing is checked), and what the envelope carried —
					correlation_id, actor, published_at — and actor_rejected: true when
					nestjs-events dropped a malformed actor block.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">record(event)</h2>
				<CodeBlock
					code={`DeliveredEvent { name, data, correlation_id?, actor?, published_at?, actor_rejected? }
  → catalogue.actionsOf(name)
      none     → skipped: no row, no failure
      some     → each action: schema.parse(data) · identifier · map(fact, { name })
                   null → skipped for that action
                   row  → built (every row before any is written)
  → insert … on conflict (fact_reference) do nothing
  → { recorded, duplicates, skipped }   // by action name`}
					filename="flow"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The row's actor block is the envelope's; correlation_id is the
					envelope's. occurred_at is map's, else the envelope's published_at,
					else the worker's clock.
				</p>
				<p className="text-muted-foreground text-sm">
					No block, or a refused one (actor_rejected), is written as system; a
					refused one also logs a warn naming the action and the event.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Idempotency</h2>
				<p className="text-muted-foreground">
					Each row is keyed by its fact_reference, unique in the table. A
					redelivered fact finds its key written and lands in duplicates, not in
					a second row.
				</p>
				<CodeBlock
					code={`from: A        → <action>:<identifier>
from: [A, B]   → <action>:<event name>:<identifier>`}
					filename="fact_reference"
					language="bash"
				/>
				<p className="text-muted-foreground">
					An identifier is unique only per event. An action recorded from more
					than one event names the event in its key too, so one event's fact
					never swallows another's.
				</p>
				<p className="text-muted-foreground text-sm">
					That is why the handler turns the delivery deduplication of
					nestjs-events off, with its reason: the insert is idempotent by
					itself, and no idempotency store is needed.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Retry and DLQ</h2>
				<p className="text-muted-foreground">
					A fact the catalogue declares but that cannot become its row throws
					audit.fact_invalid; a failed write throws as it is. Either way SQS
					returns the record to the queue and, after maxReceive deliveries,
					parks it in the DLQ — never silently dropped.
				</p>
				<p className="text-muted-foreground text-sm">
					The action it records was committed long before: nothing here can undo
					it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">AuditTrailModule</h2>
				<CodeBlock
					code={`AuditTrailModule.register({ catalogue: auditCatalogue })
// global; provides AuditTrailService and AUDIT_CATALOGUE
// refuses to boot without DatabaseModule on PostgreSQL, or without audit_event in the schema`}
					filename="audit.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The workers app registers it for the handler; the API registers it for
					the history.
				</p>
			</div>
		</div>
	)
}
