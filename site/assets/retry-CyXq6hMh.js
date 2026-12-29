import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as a}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const s=[{default:"['GET', 'HEAD', 'PUT', 'DELETE']",description:"Methods that are retried.",name:"methods",required:!1,type:"HttpMethod[]"},{default:"false",description:"Allows POST/PATCH retry without idempotency.",name:"unsafe",required:!1,type:"boolean"},{default:"3",description:"Total attempts, first one included.",name:"attempts",required:!1,type:"number"},{default:"'exponential'",description:"Delay growth between attempts.",name:"backoff",required:!1,type:"'exponential' | 'fixed'"},{default:"100",description:"Delay before the second attempt, in ms.",name:"baseDelay",required:!1,type:"number"},{default:"5000",description:"Ceiling for a single delay, in ms.",name:"maxDelay",required:!1,type:"number"},{default:"true",description:"Randomises the delay to avoid a retry storm.",name:"jitter",required:!1,type:"boolean"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Retry and idempotency"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Retry is safe by default: only idempotent methods, unless a key makes a mutation safe."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"HttpRetryOptions"}),e.jsx(a,{props:s})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What is retried"}),e.jsx(t,{code:`5xx, 408, 429          → retried
timeout, network error → retried
429/503 + Retry-After  → waits that long; over maxDelay, thrown at once
other 4xx              → thrown at once
schema mismatch        → thrown at once
http.invalid_request   → thrown at once
http.url_not_allowed   → thrown at once
stream body            → never: retried only until the headers`,filename:"transient",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Idempotency keys"}),e.jsx("p",{className:"text-muted-foreground",children:"With auto, each call gets one key, sent unchanged on every attempt. A call key overrides it; retry: false turns retry off."}),e.jsx(t,{code:`HttpModule.forFeature('stripe', {
  baseUrl: 'https://api.stripe.com/v1',
  idempotency: { header: 'Idempotency-Key', auto: true },
  retry: { methods: ['GET', 'POST'] },
})

await stripe.post('/payment_intents', { body })                      // auto key
await stripe.post('/payment_intents', { body, idempotencyKey: payment.payment_id })
await stripe.post('/refunds', { body, retry: false })`,filename:"stripe",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Unsafe config fails the boot"}),e.jsx("p",{className:"text-muted-foreground",children:"POST or PATCH in methods without idempotency stops the app at boot, unless unsafe: true accepts the risk in plain sight."}),e.jsx(t,{code:`[HttpModule] client 'carrier' retries POST without idempotency —
set idempotency ({ header, auto }) or retry.unsafe: true in its forFeature options

HttpModule.forFeature('carrier_api', {
  baseUrl: '…',
  retry: { methods: ['GET', 'POST'], unsafe: true }, // provider takes no key
})`,filename:"boot",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A POST on a client with idempotency but no auto is retried only when the call passes idempotencyKey."})]})]})}export{l as component};
