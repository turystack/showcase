import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Audit stamping"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Records who performed a write, without passing the principal down."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Opting in is declaring the column"}),e.jsxs("p",{className:"text-muted-foreground",children:["No configuration. A table that declares ",e.jsx("code",{children:"created_by"})," or"," ",e.jsx("code",{children:"updated_by"})," gets them stamped."]}),e.jsx(t,{filename:"database.schema.ts",language:"ts",tabs:[{code:`import { defineDatabaseSchema } from '@turystack/nestjs-database'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  // stamped
  order: schema.table({
    order_id: schema.id('ord'),
    status: schema.text('status').notNull(),
    created_by: schema.text('created_by'),  // insert, insertMany, upsert, upsertMany
    updated_by: schema.text('updated_by'),  // updateById, updateMany, upsert, upsertMany
  }),

  // not stamped — nothing changes
  country: schema.table({
    country_id: schema.id('cty'),
    name: schema.text('name').notNull(),
  }),
}))`,label:"PostgreSQL"},{code:`import { defineDynamoDatabaseSchema } from '@turystack/nestjs-database'

export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  // stamped
  order: t.table({
    attributes: {
      user_id: t.string(),
      order_id: t.id('ord'),
      status: t.string(),
      created_by: t.string().optional(),  // insert, insertMany, upsert
      updated_by: t.string().optional(),  // updateById, upsert
    },
    key: { partition: 'user_id', sort: 'order_id' },
  }),

  // not stamped — nothing changes
  country: t.table({
    attributes: { code: t.string(), name: t.string() },
    key: { partition: 'code' },
  }),
}))`,label:"DynamoDB"}]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["On DynamoDB, upsert keeps the first created_by and stamps updated_by. Soft delete and restore stamp ",e.jsx("code",{children:"updated_by"})," too."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Only these two columns. A ",e.jsx("code",{children:"deleted_by"})," or a reason is domain data, passed explicitly."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Where the value comes from"}),e.jsx(t,{code:`AuthGuard verifies the JWT
      ↓
publishes the profile into the operation's context   (@turystack/nestjs-access)
      ↓
created_by / updated_by = context.actor.id             (this package)`,filename:"chain",language:"bash"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["@turystack/nestjs-context pushes the reader in through"," ",e.jsx("code",{children:"registerAuditActor"}),". This package never imports it."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Overriding a single write"}),e.jsx("p",{className:"text-muted-foreground",children:"An explicit value always wins."}),e.jsx(t,{code:`// stamped with the authenticated actor
await this.orderRepository.insert({ status: 'new' })

// stamped with what you passed
await this.orderRepository.insert({ status: 'new', created_by: 'system' })`,filename:"create-order.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"When nothing is stamped"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"The table does not declare the column"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"The operation is unauthenticated — a scheduled job, a migration, a public endpoint"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"@turystack/nestjs-context is not registered in the application"})]})]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The write proceeds; the column is left alone."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"registerAuditActor"}),e.jsx("p",{className:"text-muted-foreground",children:"The seam, for an app that resolves the principal another way."}),e.jsx(t,{code:`import {
  type AuditActorReader,
  currentAuditActor,
  registerAuditActor,
} from '@turystack/nestjs-database'

const reader: AuditActorReader = () => myOwnRequestScope()?.userId
registerAuditActor(reader) // undefined unregisters it

currentAuditActor() // the id stamped right now, or undefined`,filename:"bootstrap.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Test rows: is_test"}),e.jsxs("p",{className:"text-muted-foreground",children:["Every table gets an ",e.jsx("code",{children:"is_test"})," column from the schema builder. Nobody declares it."]}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["PostgreSQL: ",e.jsx("code",{children:"boolean not null default false"}),", last column."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"DynamoDB: a required boolean attribute. An item without it reads as false."})]})]}),e.jsx(t,{code:`import { runInTest } from '@turystack/nestjs-context'

await orderRepository.insert({ status: 'new' })  // is_test = false

await runInTest({ runId }, () =>
  orderRepository.insert({ status: 'new' }),     // is_test = true
)

await orderRepository.insert({ status: 'new', is_test: true })
// throws: "order" was given is_test, which no caller writes`,filename:"create-order.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Stamped on insert, insertMany, upsert and upsertMany."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Never changed after. An upsert conflict keeps the first mark."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"A caller value in data or set throws, before any query."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Declaring ",e.jsx("code",{children:"is_test"})," by hand fails to compile and to boot."]})]})]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"DynamoDB insertMany is a batch put. It overwrites the item, the mark included."}),e.jsx("p",{className:"text-muted-foreground",children:"Outside a test, a test row does not exist: no read answers it, no write lands on it, on every environment."}),e.jsx(t,{code:`// a provider's webhook arrives with no mark: ask the row it names
const isTest = await orderRepository.isTestRow({
  where: (order, { eq }) => eq(order.payment_id, paymentId),
})

// only SQL written by hand filters by itself
sql\`select count(*) from "order" where not is_test\``,filename:"settle-payment.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The database reads the mark from ContextModule of @turystack/nestjs-context: the API and the workers import it."})]})]})}export{i as component};
