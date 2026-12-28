import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import{P as s}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const r=[{description:"Becomes the EventBridge DetailType. Not empty.",name:"name",required:!0,type:"string"},{description:"Validates on publish and again per record.",name:"schema",required:!0,type:"z.ZodType"},{description:"The parts that make the fact unique.",name:"options.identifier",required:!1,type:"(fact) => [id, ...parts]"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Event contracts"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"An event is declared once. The API publishes it and the workers consume it, from the same constant."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineEvent"}),e.jsx(t,{code:`import { defineEvent, type EventPayload, eventIdentifierSchema } from '@turystack/nestjs-events'
import { PrefixedIdSchema } from '@turystack/fields'
import { z } from 'zod'

export const OrderCreated = defineEvent(
  'order.created', // → EventBridge DetailType
  z.object({
    identifier: eventIdentifierSchema,
    order_id: PrefixedIdSchema('ord'),
    total: z.number(),
    currency: z.string().default('BRL'),
  }),
  { identifier: (fact) => [fact.order_id] }, // no publish repeats it
)

export type OrderCreated = EventPayload<typeof OrderCreated>`,filename:"packages/events/src/order-created.ts",language:"ts"}),e.jsx(s,{props:r}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Events live in a shared ",e.jsx("code",{children:"packages/events"})," module (",e.jsx("code",{children:"@repo/events"}),"), imported by the API and the workers app."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Types"}),e.jsx(t,{code:`// what defineEvent returns, frozen
type EventContract<N extends string, S extends ZodType> = Readonly<{
  name: N
  schema: S
  identifier?: (fact) => [EventIdentifierPart, ...EventIdentifierPart[]]
}>

// what publish takes: actor, occurred_at and a declared identifier may be left out
type PublishInput<E extends EventContract>

// what a handler receives: the schema's output
type EventPayload<E extends EventContract> = z.infer<E['schema']>`,filename:"event.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A renamed or reshaped event breaks the build of both sides instead of silently never firing."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What goes on the wire"}),e.jsx("p",{className:"text-muted-foreground",children:"One file encodes and decodes, so publisher and workers never drift. superjson first, then the envelope."}),e.jsx(t,{code:`{
  "turystack": { "version": 2, "correlation_id": "req-abc" },
  "data": { "identifier": "ord_00VdDB0dsNuiU88V9GujVcrb", "order_id": "ord_00VdDB0dsNuiU88V9GujVcrb", "total": 10 }
}`,filename:"message body",language:"json"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["superjson keeps ",e.jsx("code",{children:"Date"}),", ",e.jsx("code",{children:"Map"}),","," ",e.jsx("code",{children:"Set"})," and ",e.jsx("code",{children:"bigint"})," intact."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"The correlation id rides in the payload: EventBridge has no field that reaches every target."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["The workers unwrap both layers before ",e.jsx("code",{children:"execute"}),". A schedule's payload passes untouched."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["A worker reads only its own ",e.jsx("code",{children:"v"}),". A test builds a delivery with ",e.jsx("code",{children:"encodePayload"}),", never a literal."]})]})]})]})]})}export{c as component};
