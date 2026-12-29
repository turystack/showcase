import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const a=["The API writes the job and publishes import_requested or export_requested, ids only","The handler gives the use-case a deadline and whether this is the last delivery","The use-case reads the position from the job and runs one invocation of the lib","It keeps the new position and publishes again, or closes the job with its counts","A terminal failure, or any on the last delivery, closes the job failed"],r=["Every 5 minutes, finds queued or running jobs not written for 20 minutes","Claims each by moving its updated_at, adds 1 to requeue_count, publishes again","Past 3 requeues in a row, fails the job with processing_error","Then aborts an export's open upload; any move by an invocation resets the count"];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Reference worker"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"example/ in the lib's repository: a Data Transfer worker on SQS → Lambda that compiles and is tested end to end. Not published."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Layout"}),e.jsx(t,{code:`apps/workers/src/data-transfer/
  import-requested.handler.ts       @Handler('eventbridge-sqs') + Serverless.create
  export-requested.handler.ts
  requeue-stalled-jobs.handler.ts   @Handler('schedule'), rate(5 minutes)
  data-transfer.delivery.ts         deadline from the budget, last delivery from SQS
domains/data-transfer/src/
  ports/                            trail (upsert per batch), upload port, resource port
  use-cases/                        run-import · run-export · requeue-stalled-jobs
domains/contact/src/                the resource: idempotent sink, ordered source
test/                               end to end, no AWS`,filename:"example/",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"How it runs"}),e.jsx("ol",{className:"list-decimal space-y-2 pl-6 text-muted-foreground",children:a.map(s=>e.jsx("li",{children:s},s))}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The deadline is DATA_TRANSFER_INVOCATION_BUDGET_MILLISECONDS, 13 of the 15 minutes. A queue message gets 3 deliveries before the DLQ."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"State lives on the job"}),e.jsx("p",{className:"text-muted-foreground",children:"Events carry ids only. Each write lands only if the job is still as the invocation found it, by updated_at."}),e.jsx(t,{code:`/**
 * Writes only over the job this invocation found. false: another
 * invocation moved it first — it carries the job, this one stops.
 */
private async moveOn(job: DataTransferJob, found: Date, data: JobWrite): Promise<boolean> {
  const moved = await this.data_transfer_job.updateMany({
    data,
    returning: { data_transfer_job_id: true },
    where: (fields, { and, eq }) =>
      and(
        eq(fields.data_transfer_job_id, job.data_transfer_job_id),
        eq(fields.updated_at, found),
      ),
  })

  return moved.length > 0
}`,filename:"run-import.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"updated_at moves when an invocation starts, stops and closes — never per batch. A late or duplicate delivery stops quietly."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Requeue sweep, capped at 3"}),e.jsx("p",{className:"text-muted-foreground",children:"The next invocation is asked for after the write, at most once. A lost publish or a killed invocation is what the sweep recovers."}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:r.map(s=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:s})]},s))}),e.jsx(t,{code:`@Handler('schedule', {}, { trigger: { schedule: 'rate(5 minutes)' } })
export class RequeueStalledJobsHandler {
  constructor(
    private readonly requeueStalledJobsUseCase: RequeueStalledJobsUseCase,
    private readonly delivery: DataTransferDelivery,
  ) {}

  async execute() {
    await this.requeueStalledJobsUseCase.execute({
      stalled_before: this.delivery.stalledBefore(),
    })
  }
}

// data-transfer-job.entity.ts
static readonly MAX_REQUEUES = 3`,filename:"requeue-stalled-jobs.handler.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The tests"}),e.jsx("p",{className:"text-muted-foreground",children:"Each handler boots through Serverless.create with tables in memory, a storage on node:http and EventBridge recorded."}),e.jsx("p",{className:"text-muted-foreground",children:"They cover a resumed import, a crash rerun, late and duplicate deliveries, a three-invocation export and the sweep."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"With DATA_TRANSFER_E2E_DATABASE_URL set, the same tests run on a real Postgres instead of the tables in memory."})]})]})}export{l as component};
