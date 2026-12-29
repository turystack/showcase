import{j as e,al as r,ai as i,am as c,an as l,ao as d,ap as u,aq as m,ar as p}from"./index-Bf8pBqTW.js";import{n,a as h}from"./database-icon-CK3aCDIj.js";import{n as o,a}from"./file-code-icon-BftcKSS4.js";import{P as x,C as y}from"./PipelineFlow-CGkb6H_E.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const t=18,f=[{detail:"useListInvoices(params, options), typed end to end",icon:e.jsx(o,{size:t}),title:"A hook per operation",to:"/libs/react-query-sdk/operations"},{detail:".query, .infinite, .key and .fetch, for any TanStack API",icon:e.jsx(n,{size:t}),title:"The options too",to:"/libs/react-query-sdk/operations"},{detail:"error.code completes with the codes the route declares",icon:e.jsx(c,{size:t}),title:"Errors by code",to:"/libs/react-query-sdk/operations"},{detail:"A zod schema for each body, in a file of its own",icon:e.jsx(l,{size:t}),title:"Form schemas",to:"/libs/react-query-sdk/operations"},{detail:"invoiceStatusValues: the values of every closed set",icon:e.jsx(d,{size:t}),title:"Enum values",to:"/libs/react-query-sdk/operations"},{detail:"Content types, size and image bounds per upload context",icon:e.jsx(h,{size:t}),title:"Upload limits",to:"/libs/react-query-sdk/operations"},{detail:"Renewed once for every call that found it over",icon:e.jsx(u,{size:t}),title:"Session",to:"/libs/react-query-sdk/runtime"},{detail:"Five minutes fresh; nothing is read again by itself",icon:e.jsx(m,{size:t}),title:"Cache defaults",to:"/libs/react-query-sdk/runtime"},{detail:"An accepted write marks its tag stale; the config says the rest",icon:e.jsx(p,{size:t}),title:"Invalidation",to:"/libs/react-query-sdk/invalidation"}];function w(){return e.jsxs("div",{className:"space-y-12",children:[e.jsxs("header",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/react-query-sdk"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"An OpenAPI document in, typed React hooks over TanStack Query out — with the HTTP client, the cache defaults and the invalidation they need."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"How it works"}),e.jsx(x,{engine:{detail:"Reads the document, then writes only what changed",icon:e.jsx(r,{size:t}),items:["operations","entities","schemas"],title:"react-query-sdk generate"},inputs:[{detail:"JSON or YAML, a file or a URL",icon:e.jsx(a,{size:t}),items:["openapi/console.json"],title:"The document"},{detail:"Input, output and what a write makes stale",icon:e.jsx(a,{size:t}),items:["react-query-sdk.config.ts"],title:"The config"}],outputs:[{detail:"One file per operation, one per entity",icon:e.jsx(o,{size:t}),items:["invoice/list-invoices","types/invoice"],title:"src/~sdk"},{detail:"What the generated files import",icon:e.jsx(n,{size:t}),items:["configureClient","createQueryClient"],title:"The runtime"}]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"npm install @turystack/react-query-sdk @tanstack/react-query",label:"npm"},{code:"pnpm add @turystack/react-query-sdk @tanstack/react-query",label:"pnpm"},{code:"yarn add @turystack/react-query-sdk @tanstack/react-query",label:"yarn"},{code:"bun add @turystack/react-query-sdk @tanstack/react-query",label:"bun"}]}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["A dependency, not a dev one: the generated code imports its runtime. Add ",e.jsx("code",{children:"zod"})," only if the app imports the generated schemas."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick start"}),e.jsx(s,{code:`import { defineConfig } from '@turystack/react-query-sdk'

export default defineConfig({
  input: '../api/openapi/console.json',
})`,filename:"react-query-sdk.config.ts",language:"ts"}),e.jsx(s,{code:`"scripts": {
  "api:generate": "react-query-sdk generate",
  "api:check": "react-query-sdk generate --check"
}`,filename:"package.json",language:"json"}),e.jsx(s,{code:`import { configureClient, createQueryClient } from '@turystack/react-query-sdk/runtime'

configureClient({ baseURL: 'https://api.acme.com' })

const queryClient = createQueryClient()

createRoot(root).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
)`,filename:"main.tsx",language:"tsx"}),e.jsx(s,{code:`import { useListInvoices } from '@/~sdk/invoice/list-invoices'
import { useVoidInvoice } from '@/~sdk/invoice/void-invoice'

export function OpenInvoices() {
  const { data } = useListInvoices({ status: 'open' })
  const { mutate } = useVoidInvoice()

  return data?.data.map((invoice) => (
    <InvoiceRow
      invoice={invoice}
      key={invoice.invoice_id}
      onVoid={(reason) =>
        mutate({
          invoice_id: invoice.invoice_id,
          body: { void_reason: reason },
        })
      }
    />
  ))
}`,filename:"open-invoices.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"No invalidation in sight: the accepted write marks the list stale, and it is read again because it is on the screen."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it gives"}),e.jsx(y,{capabilities:f})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it writes"}),e.jsx(s,{code:`src/~sdk/
├── invoice/                    one folder per tag
│   ├── list-invoices.ts        params, data, listInvoices, useListInvoices
│   ├── void-invoice.ts
│   └── void-invoice.schema.ts  voidInvoiceSchema, the only file that loads zod
└── types/                      one file per entity
    ├── invoice.ts
    ├── invoice-status.ts       InvoiceStatus and invoiceStatusValues
    └── error-code.ts           every code the document declares`,filename:"output",language:"bash"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"There is no index: a screen imports the operation it uses, and loads nothing else."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Where it stops"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["It is for React screens. E2E tests and tools call the API with"," ",e.jsx(i,{className:"text-lib hover:underline",to:"/libs/openapi-sdk",children:"@turystack/openapi-sdk"}),"; Swift and Kotlin apps with"," ",e.jsx(i,{className:"text-lib hover:underline",to:"/libs/native-molda",children:"@turystack/native-molda"}),"."]})]})]})}export{w as component};
