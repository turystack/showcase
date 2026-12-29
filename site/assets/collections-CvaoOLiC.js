import{j as e}from"./index-BONnMOjz.js";import{C as s}from"./CodeBlock-Bfbn3ig9.js";import{P as t}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Collections and identifiers"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Lists and objects that are empty in every sense except the one Zod measures."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A list of blanks is an empty list"}),e.jsxs("p",{className:"text-muted-foreground",children:["A form that renders three inputs submits ",e.jsx("code",{children:"['a', '', '']"}),", and ",e.jsx("code",{children:"z.array(...).min(1)"})," counts three."]}),e.jsx(s,{code:`import {
  NonEmptyObjectSchema,
  RequiredArraySchema,
  UniqueArraySchema,
} from '@turystack/fields'

RequiredArraySchema(z.string()).parse(['a', '  ', ''])   // ['a']
RequiredArraySchema(z.string()).safeParse([])            // empty_list

// The duplicate is reported at its own index, so the form highlights that row
UniqueArraySchema(Guest, (guest) => guest.email).safeParse(guests)

// Guards a PATCH: a schema of optional fields accepts {} and the handler
// then issues an UPDATE with nothing to set
NonEmptyObjectSchema(UpdateUser).safeParse({})           // empty_object`,filename:"collection.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PrefixedIdSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The id of one table: ",e.jsx("code",{children:"<prefix>_<24 base62>"}),", as"," ",e.jsx("code",{children:"@turystack/nestjs-database"})," makes it on insert. Keys, foreign keys and path parameters all use it."]}),e.jsx(s,{code:`import { PrefixedIdSchema } from '@turystack/fields'

export const InvoiceSchema = z.object({
  invoice_id: PrefixedIdSchema('inv'),       // PrefixedId<'inv'>
  organization_id: PrefixedIdSchema('org'),  // PrefixedId<'org'>
})

PrefixedIdSchema('inv').parse('inv_00VcSw3dLl22WLbtStzBfjYI')     // ok
PrefixedIdSchema('inv').safeParse('usr_00VXBUclf5R2ady1T1eMQdJf') // wrong_id_prefix
PrefixedIdSchema('inv').safeParse('inv_123')                      // invalid_id
PrefixedIdSchema('inv').safeParse('   ')                          // required`,filename:"invoice.schema.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Another table's well-formed id is ",e.jsx("code",{children:"wrong_id_prefix"}),", with"," ",e.jsx("code",{children:"{ expected, received }"})," in params: a user id where an invoice id belongs is a different mistake from a garbled value."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The output type is ",e.jsx("code",{children:"PrefixedId<'inv'>"}),", so it only goes where an invoice id goes."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The JSON Schema is"," ",e.jsx("code",{children:"{ type: 'string', pattern: '^inv_[0-9A-Za-z]{24}$' }"}),", with no ",e.jsx("code",{children:"format: uuid"}),": a generated client checks the prefix too."]}),e.jsx(t,{props:[{description:"2 to 4 lowercase letters, the one its table owns; anything else throws.",name:"prefix",required:!0,type:"string"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"@turystack/fields/id"}),e.jsx("p",{className:"text-muted-foreground",children:"The format without Zod, for the database layer and the browser. Also exported from the package root."}),e.jsx(s,{code:`import { generateId, idTimestamp, isId } from '@turystack/fields/id'

// fixtures, mocks and tests only — the repository makes a row's id
const invoice_id = generateId('inv', { now: new Date('2026-11-30T14:12:05.123Z') })
// 'inv_00VcSw3dL…': the instant, then 15 random characters

isId(invoice_id)          // true
isId(invoice_id, 'usr')   // false
idTimestamp(invoice_id)   // 2026-11-30T14:12:05.123Z`,filename:"fixtures.ts",language:"ts"}),e.jsx(s,{code:`inv_00VcSw3dLl22WLbtStzBfjYI
│   │        └─ 15 random base62 (~89 bits)
│   └─ 9 base62: milliseconds since the epoch
└─ prefix: 2 to 4 lowercase letters`,filename:"anatomy",language:"text"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Time comes first, so ids sort by creation as plain strings, byte by byte. Two ids of the same millisecond order at random; both stay unique."}),e.jsx(t,{props:[{description:"A new id; now and randomBytes are injectable for tests.",name:"generateId(prefix, { now?, randomBytes? })",type:"PrefixedId<P>"},{description:"Well-formed, and of prefix when one is given.",name:"isId(value, prefix?)",type:"value is PrefixedId<P>"},{description:"The prefix of a well-formed id, else undefined.",name:"idPrefixOf(value)",type:"string | undefined"},{description:"The instant the id was made; throws on a non-id.",name:"idTimestamp(id)",type:"Date"},{description:"The JSON Schema pattern for a prefix.",name:"idPattern(prefix)",type:"string"},{description:"Throws unless the prefix is 2 to 4 lowercase letters.",name:"assertIdPrefix(prefix)",type:"void"},{description:"The base62 alphabet, the lengths (24 = 9 + 15) and /^[a-z]{2,4}$/.",name:"ID_ALPHABET · ID_BODY_LENGTH · ID_TIME_LENGTH · ID_RANDOM_LENGTH · ID_PREFIX_PATTERN",type:"constants"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"IdSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["For ids in a format someone else chose: a provider's UUID, a ULID, a numeric code. A table's own ids are ",e.jsx("code",{children:"PrefixedIdSchema"}),"."]}),e.jsxs("p",{className:"text-muted-foreground",children:["It also rejects ids a regex passes but that cannot exist: bad UUID nibbles, ULIDs past the ceiling, numbers past"," ",e.jsx("code",{children:"MAX_SAFE_INTEGER"}),"."]}),e.jsx(s,{code:`import { IdSchema } from '@turystack/fields'

IdSchema().safeParse('018f6d3c-9f7a-0c3a-8f1e-2b6d5a4c3b2a')  // invalid_id (version 0)
IdSchema({ formats: ['numeric'] }).safeParse('9007199254740993')  // invalid_id
IdSchema({ formats: ['ulid', 'uuid'] }).parse('01ARZ3NDEKTSV4RRFFQ69G5FAV')`,filename:"id.ts",language:"ts"}),e.jsx(t,{props:[{default:"['uuid']",description:"'uuid', 'ulid' or 'numeric'; the error names the expected.",name:"formats",type:"readonly ('numeric' | 'ulid' | 'uuid')[]"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ActionImpactSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The response of"," ",e.jsxs("code",{children:["GET /","{resources}","/","{id}","/impact"]}),". A sample holds at most 20 records; the count is the true total."]}),e.jsx(s,{code:`import { ActionImpactSchema } from '@turystack/fields'

ActionImpactSchema().parse({
  action: 'delete',
  reversible: false,
  notice: null,
  impacted: [{ kind: 'organization', count: 150, sample: first20 }],
  blocking: [{ code: 'billing.open_invoice', count: 1 }],
})

// count below the sample length → out_of_range at impacted[0].count
// 21 sampled records → out_of_range at impacted[0].sample`,filename:"impact.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"VerdictSchema · CanSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The ",e.jsx("code",{children:"can"})," of an item read: one verdict per action, the reason a catalogue code."]}),e.jsx(s,{code:`import { CanSchema } from '@turystack/fields'

const orderResponse = orderSchema
  .pick({ order_id: true, status: true })
  .extend({ can: CanSchema(['cancel', 'delete']) })

// { allowed: false, reason: null }    → required at can.cancel.reason
// { allowed: true, reason: 'x.y' }    → invalid_value at can.cancel.reason
// CanSchema(['mark-paid'])            → throws: key it 'mark_paid'`,filename:"order.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"CountsResponseSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The response of ",e.jsxs("code",{children:["GET /","{resources}","/counts?by="]}),": every value of the field is a required key, zero included. Slices that cross pass ",e.jsx("code",{children:"{ overlapping: true }"}),", which drops only the sum rule."]}),e.jsx(s,{code:`import { CountsResponseSchema } from '@turystack/fields'

export const orderCountsResponse = CountsResponseSchema(
  'status',
  orderStatusSchema, // z.enum(['pending', 'paid', 'cancelled'])
).meta({ id: 'OrderCounts' })

// { field: 'status', total: 42, by: { pending: 30, paid: 10, cancelled: 2 } }
// a value missing from by        → required at by.cancelled
// keys summing past total        → out_of_range at total
// several fields → z.discriminatedUnion('field', [...])

// An overdue invoice is also open: the keys may sum past total
export const invoiceCountsResponse = CountsResponseSchema(
  'status',
  z.enum(['open', 'overdue', 'paid']),
  { overlapping: true },
).meta({ id: 'InvoiceCounts' })

// { field: 'status', total: 12, by: { open: 8, overdue: 3, paid: 4 } }`,filename:"order.contract.ts",language:"ts"})]})]})}export{d as component};
