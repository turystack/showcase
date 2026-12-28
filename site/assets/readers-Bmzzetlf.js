import{j as e}from"./index-BGY4iCel.js";import{C as s}from"./CodeBlock-CHiW7IQ8.js";import{P as t}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const r=[{description:"The platform’s own team, in the backoffice.",name:"operator",type:"{ kind }"},{description:"One user, over what is theirs.",name:"person",type:"{ kind, user_id }"},{description:"A surface with no session.",name:"public",type:"{ kind }"},{description:"A consumer, a schedule or a seed.",name:"system",type:"{ kind }"},{description:"A member, over their organization.",name:"team",type:"{ kind, organization_id }"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Repositories"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Readers"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A table says once which rows each kind of reader sees. The repository applies it to every read and write."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Declare"}),e.jsx("p",{className:"text-muted-foreground",children:"Undefined means no filter. A kind the table does not declare is refused."}),e.jsx(s,{code:`import type { PrefixedId } from '@turystack/nestjs-database'
import { defineReaders } from '@turystack/nestjs-database'
import { tables } from '@acme/database'

export const billingInvoiceReaders = defineReaders(tables.billing_invoice, {
  operator: () => undefined,
  system: () => undefined,
  team: (fields, reader, { eq }) =>
    eq(fields.organization_id, reader.organization_id as PrefixedId<'org'>),
  person: (fields, reader, { eq }) =>
    eq(fields.user_id, reader.user_id as PrefixedId<'usr'>),
})`,filename:"domains/billing/src/database.readers.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The five kinds"}),e.jsx(t,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Use"}),e.jsx("p",{className:"text-muted-foreground",children:"The controller builds the reader from the session; the use-case passes it on."}),e.jsx(s,{code:`// the controller
const reader = readerFromContext(this.context.get(), 'team')

return this.getInvoice.execute({ invoice_id }, { reader })

// the use-case: another organization's invoice is simply not found
return this.billingInvoiceRepository.findByIdOrThrow(
  input.invoice_id,
  InvoiceNotFound,
  { reader: options.reader },
)`,filename:"get-invoice.use-case.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["A consumer or a schedule says it out loud: ",e.jsx("code",{children:"systemReader()"}),". It never goes in a controller."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it guarantees"}),e.jsx("p",{className:"text-muted-foreground",children:"Reads, counts, pages, locks and relations are filtered before the row leaves the database."}),e.jsx("p",{className:"text-muted-foreground",children:"A write the reader could not read back is undone. A call with no reader is refused, never run unfiltered."})]})]})}export{l as component};
