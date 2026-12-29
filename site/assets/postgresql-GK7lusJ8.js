import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as s}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const a=[{description:"Connection URL; the pool opens lazily",name:"postgresql.url",required:!0,type:"string"},{description:"Receives the pg builder, returns the tables",name:"schemaResolver",required:!0,type:"(schema: PgSchemaBuilder) => Tables"},{description:"Drizzle relations; what `with` reads",name:"relationsResolver",required:!1,type:"(tables, helpers) => Relations"}],n=[{description:"By key, by Drizzle relational config, by many keys",name:"findById · findFirst · findMany · findManyByIds",type:"Entity | Entity[]"},{description:"Throw the error you pass when nothing matches",name:"findByIdOrThrow · findFirstOrThrow",type:"Entity"},{description:"Page or cursor, over query-dsl filters",name:"findPage",type:"PaginatedResponse"},{description:"Id made on insert; insertMany chunks, upsertMany never",name:"insert · insertMany · upsert · upsertMany",type:"Entity | Entity[]"},{description:"By key with optional lock, or by predicate",name:"updateById · updateMany",type:"Entity | Entity[]"},{description:"Tables without soft delete",name:"deleteById · deleteMany · deleteManyByIds",type:"Entity | Entity[] | number"},{description:"Tables with soft delete",name:"softDelete* · restoreById · purge*",type:"Entity | number"},{description:"Drizzle select and SQL on the current transaction",name:"query · raw · toEntity · table",type:"rows"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"PostgreSQL adapter"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Drizzle over node-postgres. You declare columns and the repository offers the whole relational surface."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Registration"}),e.jsx(t,{code:`DatabaseModule.register(
  (config) => ({
    adapter: 'postgresql',
    postgresql: { url: config.get('DATABASE_URL') },
    relationsResolver: databaseRelations,
    schemaResolver: databaseSchema,
  }),
  { tables: { ...orderTables } },
)`,filename:"app.module.ts",language:"ts"}),e.jsx(s,{props:a}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"drizzle-orm"})," and ",e.jsx("code",{children:"pg"})," are optional peers, loaded only when this adapter is registered."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"TableRepository"}),", from ",e.jsx("code",{children:"/postgresql"}),", is the runtime class, for instanceof checks."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The schema declares columns"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The builder is the whole ",e.jsx("code",{children:"pg-core"})," column set, plus"," ",e.jsx("code",{children:"schema.id"})," and ",e.jsx("code",{children:"schema.idRef"})," for keys. Relations sit beside the tables."]}),e.jsx(t,{code:`export const databaseSchema = defineDatabaseSchema((schema) => ({
  organization: schema.table({
    organization_id: schema.id('org'),
    name: schema.text().notNull(),
  }),
  order: schema.table({
    order_id: schema.id('ord'),
    organization_id: schema.idRef('org').notNull(),
    status: schema.text().notNull(),
    total_cents: schema.integer().notNull(),
    created_at: schema.timestamp().notNull().defaultNow(),
    deleted_at: schema.timestamp(),
  }),
  order_item: schema.table({
    order_item_id: schema.id('ori'),
    order_id: schema.idRef('ord').notNull(),
    sku: schema.text().notNull(),
  }),
}))

export const databaseRelations = defineDatabaseRelations(
  databaseSchema,
  (tables, { relations }) => ({
    orderRelations: relations(tables.order, ({ many }) => ({
      items: many(tables.order_item),
    })),
  }),
)

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDatabaseConfig<
      ReturnType<typeof databaseSchema>,
      ReturnType<typeof databaseRelations>
    > {}
}`,filename:"database.schema.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"drizzle-kit generates the migration from the same declaration. See Schema Definition."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Every id column is ",e.jsx("code",{children:'text COLLATE "C"'}),"; see Schema Definition › Ids."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The repository"}),e.jsx(s,{props:n}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Signatures and examples are on the Repositories and findPage pages."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Transactions are an open handle"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Every repository call in the tree writes through the transaction, and reads see its writes."}),e.jsx(t,{code:`@Transactional('serializable')
async execute(input: TransferInput) {
  const from = await this.accountRepository.findByIdOrThrow(input.from_id, notFound)
  const to = await this.accountRepository.findByIdOrThrow(input.to_id, notFound)

  from.checkIfBelongsToOrganization(input.organization_id)
  to.checkIfBelongsToOrganization(input.organization_id)

  await this.accountRepository.updateById(from.account_id, {
    balance_cents: from.balance_cents - input.amount_cents,
  })
  await this.accountRepository.updateById(to.account_id, {
    balance_cents: to.balance_cents + input.amount_cents,
  })
}`,filename:"transfer.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Isolation levels are honoured here only. DynamoDB has none and throws."})]})]})}export{c as component};
