import{j as e}from"./index-F7w5fGnK.js";import{C as t}from"./CodeBlock-D9zHDkNF.js";import{P as r}from"./PropsTable-bDDYiRSb.js";import{S as s,a as o}from"./StorageSection-D1W8RHpf.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const i=[{description:"The stored key, prefix included.",name:"key",required:!0,type:"string"},{description:"Fingerprint of the payload the claim is taken with.",name:"fingerprint",required:!0,type:"string"},{description:"How long the claim blocks other callers before it can be retaken.",name:"leaseMilliseconds",required:!0,type:"number"},{description:"How long the completed record is remembered.",name:"timeToLiveSeconds",required:!0,type:"number"},{description:"How long to wait for another caller's live claim; 0 does not wait.",name:"waitTimeoutMilliseconds",required:!0,type:"number"}];function h(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Stores"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Where keys live. One port, three adapters: DynamoDB, the default, Redis and memory."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The port — IdempotencyStore"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"IdempotencyService"})," talks to one method: an atomic claim per key. Every adapter implements it, so the service answers the same on all of them."]}),e.jsx(t,{code:`interface IdempotencyStore {
  claim(input: IdempotencyClaimInput): Promise<IdempotencyClaim>
}

type IdempotencyClaim =
  | { status: 'done'; record: IdempotencyRecord }
  | { status: 'in_flight' }
  | {
      status: 'claimed'
      complete(record: IdempotencyRecord): Promise<void>
      release(): Promise<void>
    }`,filename:"idempotency.types.ts",language:"ts"}),e.jsx(s,{items:[e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"done"})," — the key already completed; ",e.jsx("code",{children:"record"})," ","is what it stored"]}),e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"in_flight"})," — another caller holds a live claim and did not finish within the wait"]}),e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"claimed"})," — this caller holds the key until it calls exactly one of ",e.jsx("code",{children:"complete"})," (the effect happened) or"," ",e.jsx("code",{children:"release"})," (it did not, retry allowed)"]})]}),e.jsx(r,{props:i})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Choosing the adapter"}),e.jsx(t,{code:`IdempotencyModule.register({
  dynamodb: { tablePrefix: 'dev-acme-' }, // the default: dev-acme-idempotent-requests
})
IdempotencyModule.register({
  adapter: 'redis',
  redis: { url: 'redis://localhost:6379' },
})
IdempotencyModule.register({ adapter: 'memory' }) // this process only, for tests`,filename:"app.module.ts",language:"ts"}),e.jsx(s,{items:["Every store keeps one entry per key, first the claim and then the record",e.jsxs(e.Fragment,{children:["Results are kept as JSON, so a ",e.jsx("code",{children:"Date"})," replays as a string"]}),e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"complete"})," overwrites: the effect already happened."," ",e.jsx("code",{children:"release"})," removes only the caller's own claim"]}),"A caller waiting on a live claim looks again at most every 250 ms",e.jsxs(e.Fragment,{children:["A result whose JSON exceeds 350 000 bytes is not stored, and its replay throws ",e.jsx("code",{children:"IdempotencyResultUnavailableError"})]})]})]}),e.jsx(o,{definition:{constant:"IDEMPOTENCY_TABLE",resolver:"idempotencyTableName",resource:"RequestIdempotency"},item:`Item            pk (the key), status (in_flight | done), token,
                lease_until (N, epoch ms), expires_at, fingerprint,
                result (S, JSON) or result_omitted (BOOL)`,library:"nestjs-idempotency",permissions:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"GetItem"}),", ",e.jsx("code",{children:"PutItem"})," and"," ",e.jsx("code",{children:"DeleteItem"})]}),redisPrefix:"idempotency:",table:"idempotent-requests",children:e.jsx(s,{items:[e.jsxs(e.Fragment,{children:["A claim is one conditional ",e.jsx("code",{children:"PutItem"}),": it wins when the key is absent, expired, or held by a lease that ran out"]}),"An in-flight item never expires before its lease ends",e.jsxs(e.Fragment,{children:["DynamoDB deletes expired items up to 48 h late, so an item past"," ",e.jsx("code",{children:"expires_at"})," counts as absent"]}),e.jsxs(e.Fragment,{children:["A key over 1024 bytes is stored as"," ",e.jsx("code",{children:"<text before the first ':'>:sha256:<hex>"})]})]})}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Not the table of nestjs-events"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"@turystack/nestjs-events"})," creates"," ",e.jsx("code",{children:"<stage>-<project>-idempotency-table"}),", for the messages its consumers already ran. The two are never the same one: do not hand its name to ",e.jsx("code",{children:"IdempotencyModule"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Outside Nest"}),e.jsxs("p",{className:"text-muted-foreground",children:["The module provides its store under ",e.jsx("code",{children:"IDEMPOTENCY_STORE"}),". A Lambda or a script imports ",e.jsx("code",{children:"/runner"})," instead, with no Nest module and no Redis client in its bundle."]}),e.jsx(t,{code:`import {
  createIdempotencyStore,
  IdempotencyService,
} from '@turystack/nestjs-idempotency/runner'

const store = await createIdempotencyStore({
  adapter: 'dynamodb', // or 'memory'
  dynamodb: { tablePrefix: 'dev-acme-' },
})

const idempotency = new IdempotencyService(store, { timeToLiveSeconds: 86_400 })`,filename:"worker.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"createIdempotencyStore"})," does not look for the table first: a function that starts for every message would pay for it each time."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Errors"}),e.jsxs("p",{className:"text-muted-foreground",children:["Each error is a ",e.jsx("code",{children:"ConflictError"})," of"," ",e.jsx("code",{children:"@turystack/exceptions"})," with a catalogue code. It keeps the resolved key in full on ",e.jsx("code",{children:"key"}),", logged, never in the body."]}),e.jsx(t,{code:`IdempotencyInFlightError            409  idempotency.in_flight
  Another caller holds a live claim and did not finish within the wait.
  The operation was not run, so a retry later is safe.

IdempotencyResultUnavailableError   409  idempotency.result_unavailable
  The key completed, but its result was too large to store: a replay has
  nothing to answer with. The operation is not run again.

IdempotencyKeyReusedError           409  idempotency.key_reused
  The key was reused with a different payload — a bug, not a retry.`,filename:"errors",language:"text"})]})]})}export{h as component};
