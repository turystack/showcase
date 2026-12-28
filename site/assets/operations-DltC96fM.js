import{j as e}from"./index-BGY4iCel.js";import{C as s}from"./CodeBlock-CHiW7IQ8.js";import{P as t}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const i=[{description:"Options for useQuery, prefetchQuery, a route loader…",name:"query(params)",type:"queryOptions"},{description:"Page by page; only where the document has x-pagination",name:"infinite(params)",type:"infiniteQueryOptions"},{description:"With no params, or some, matches every read that has them",name:"key(params?)",type:"QueryKey"},{description:"Asks the API now, outside the cache",name:"fetch(params, options?)",type:"Promise<Data>"}],a=[{description:"Options for useMutation",name:"mutation()",type:"mutationOptions"},{description:"Sends it now; what it makes stale is marked all the same",name:"fetch(params, options?)",type:"Promise<Data>"},{description:"What the resource calls this action in its can",name:"can",type:"string"},{description:"Options of the read that says what the action reaches",name:"impact(params)",type:"queryOptions"},{description:"Content types, size and image bounds of each context",name:"limits",type:"per context"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Use"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Hooks and operations"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"Each operation is two exports: the hook a screen calls, and the operation itself, for everything else."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Params"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["One object: path and query side by side, the body in ",e.jsx("code",{children:"body"}),", a header of the route in ",e.jsx("code",{children:"headers"}),"."]}),e.jsx(s,{code:`const { data } = useListInvoices({ status: 'open' })
const { mutate } = useVoidInvoice()

mutate({ invoice_id, body: { void_reason: 'Duplicate' } })

// waits while a required param is undefined
const { data: invoice } = useGetInvoice({ invoice_id: selected?.id })`,filename:"example.tsx",language:"tsx"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["The second argument is TanStack's own options, ",e.jsx("code",{children:"select"})," ","included. A write takes them as its only argument."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A read"}),e.jsx(t,{props:i}),e.jsx(s,{code:`import { listInvoices } from '@/~sdk/invoice/list-invoices'

const list = useInfiniteQuery(listInvoices.infinite({ status: 'open' }))

await queryClient.ensureQueryData(listInvoices.query({ status: 'open' }))
await queryClient.invalidateQueries({ queryKey: listInvoices.key() })`,filename:"example.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A write"}),e.jsx(t,{props:a}),e.jsx(s,{code:`import { useVoidInvoice, voidInvoice } from '@/~sdk/invoice/void-invoice'

const isAllowed = invoice.can[voidInvoice.can]
const impact = useQuery({
  ...voidInvoice.impact({ invoice_id }),
  enabled: isConfirming,
})`,filename:"void-invoice.tsx",language:"tsx"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["The impact is asked again each time it opens. ",e.jsx("code",{children:"can"})," and"," ",e.jsx("code",{children:"impact"})," exist only where the document declares them."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Errors"}),e.jsx(s,{code:`const { mutate, error } = useVoidInvoice()

error?.code     // completes with 'invoice.already_paid' | …, and accepts any other
error?.status   // 409
error?.metadata // the rest of the error body`,filename:"example.tsx",language:"tsx"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["Every failure is an ",e.jsx("code",{children:"ApiError"}),". ",e.jsx("code",{children:"code"})," is"," ",e.jsx("code",{children:"undefined"})," when the failure is not the API's: no answer, the deadline, a proxy's page. ",e.jsx("code",{children:"types/error-code"})," joins every declared code, to check the app has words for each."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Schemas, values and limits"}),e.jsx(s,{code:`import { voidInvoiceSchema } from '@/~sdk/invoice/void-invoice.schema'
import { signUploadUrl } from '@/~sdk/storage/sign-upload-url'
import { invoiceStatusValues } from '@/~sdk/types/invoice-status'

const form = useForm({ resolver: zodResolver(voidInvoiceSchema) })

const options = invoiceStatusValues.map((value) => ({ label: t(value), value }))

signUploadUrl.limits.avatar.maxSize      // bytes
signUploadUrl.limits.avatar.contentTypes // ['image/png', 'image/webp']`,filename:"example.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"A schema has a file of its own, so a screen that only reads never loads zod."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"In a test"}),e.jsx(s,{code:`import { getInvoice } from '@/~sdk/invoice/get-invoice'

vi.spyOn(getInvoice, 'fetch').mockResolvedValue(invoice)`,filename:"invoice-page.test.tsx",language:"ts"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["Hooks and options call the operation's ",e.jsx("code",{children:"fetch"}),", so a test replaces one function."]})]})]})}export{l as component};
