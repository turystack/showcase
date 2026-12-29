import{j as e}from"./index-Bf8pBqTW.js";import{C as t}from"./CodeBlock-YmrWK1Ye.js";import{P as r}from"./PropsTable-FJozHD2d.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const s=[{description:"The provider's name in the report: stripe, storage, …",name:"provider",type:"string"},{description:"The run's objects; called after the database",name:"purge",type:"(runId) => Promise<{ purged }>"},{description:"Every marked object older than the cut",name:"sweep",type:"({ createdBefore }) => Promise<{ purged }>"}],n=["Stripe: metadata.e2e_run_id","S3: a key under e2e/<run_id>/","Anything else: a tag carrying the run id"];function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Providers"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Resource cleaners"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"What a run leaves outside the database, in Stripe or S3, is removed by the cleaner of the adapter that created it."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"TestResourceCleaner"}),e.jsx(r,{props:s}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Both are idempotent: removing what is already gone is not an error."}),e.jsx(t,{code:`@RegisterTestResourceCleaner()
@Injectable()
export class StripeTestResourceCleaner implements TestResourceCleaner {
  readonly provider = 'stripe'
  async purge(runId: string) { /* metadata['e2e_run_id'] = runId */ }
  async sweep({ createdBefore }: { createdBefore: Date }) { /* … */ }
}`,filename:"stripe.test-resource-cleaner.ts",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A cleaner is a provider of the domain module that owns the adapter. The audience finds it there; the API wires nothing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The mark"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A production adapter stamps what it creates for a test tenant with the run's mark, and the cleaner finds it by that mark."}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:n.map(a=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:a})]},a))}),e.jsx(t,{code:`const mark = await this.testRunMarker.markOf(organizationId)
// { e2e_run_id, tenant_id } for a test tenant, undefined for a real one`,filename:"TestRunMarker",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Inject TestRunMarker with @Optional() where the audience may not be registered, such as a worker."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Failures"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A failing provider is reported as failed and keeps the ledger, so the next cleanup or the Test Sweeper tries again."}),e.jsx(t,{code:`const first = await failingRun.cleanup()

expect(first).toMatchObject({
  ledger_removed: false,
  providers: [
    {
      error: 'fake-payments is unreachable',
      provider: 'fake-payments',
      status: 'failed',
    },
  ],
  tables: { organization: 1 },
})

fakePayments.failing = false

await expect(failingRun.cleanup()).resolves.toMatchObject({
  ledger_removed: true,
  providers: [{ purged: 1, status: 'purged' }],
  tables: {},
})`,filename:"test-audience.integration.test.ts",language:"ts"})]})]})}export{m as component};
