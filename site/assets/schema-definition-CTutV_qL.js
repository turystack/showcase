import{j as e}from"./index-CTlDq7Xf.js";import{C as a}from"./CodeBlock-Bf8lfgvL.js";import{P as t}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const s=[{description:"Identity helper that keeps the inferred tables",name:"defineDatabaseSchema(resolver)",type:"(schema: PgSchemaBuilder) => Tables"},{description:"The same helper for DynamoDB",name:"defineDynamoDatabaseSchema(resolver)",type:"(t: DynamoSchemaBuilder) => Tables"},{description:"Relations typed by the schema; PostgreSQL only",name:"defineDatabaseRelations(schema, resolver)",type:"(tables, helpers) => Relations"},{description:"Payload that augments DatabaseServiceRegistry",name:"InferDatabaseConfig<Schema, Relations?>",type:"type"},{description:"DynamoDB payload; carries only the schema",name:"InferDynamoDatabaseConfig<Schema>",type:"type"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Schema Definition"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Tables, relations and typing in one file, owned by the database package."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"database.schema.ts"}),e.jsx("p",{className:"text-muted-foreground",children:"The schema resolver, the relations and the registry augmentation that types every repository."}),e.jsx(a,{filename:"database.schema.ts",language:"ts",tabs:[{code:`import {
  defineDatabaseRelations,
  defineDatabaseSchema,
  type InferDatabaseConfig,
} from '@turystack/nestjs-database'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  user: schema.table({
    user_id: schema.id('usr'),
    name: schema.text('name').notNull(),
    email: schema.text('email').notNull(),
  }),
  product: schema.table({
    product_id: schema.id('prd'),
    user_id: schema.idRef('usr').notNull(),
    name: schema.text('name').notNull(),
    price: schema.integer('price').notNull(),
  }),
}))

export const databaseRelations = defineDatabaseRelations(
  databaseSchema,
  (tables, { relations }) => ({
    userRelations: relations(tables.user, ({ many }) => ({
      products: many(tables.product),
    })),
    productRelations: relations(tables.product, ({ one }) => ({
      user: one(tables.user, {
        fields: [tables.product.user_id],
        references: [tables.user.user_id],
      }),
    })),
  }),
)

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDatabaseConfig<
      ReturnType<typeof databaseSchema>,
      ReturnType<typeof databaseRelations>
    > {}
}`,label:"PostgreSQL"},{code:`import {
  defineDynamoDatabaseSchema,
  type InferDynamoDatabaseConfig,
} from '@turystack/nestjs-database'

// You declare attributes AND the paths a read may take. There is no query
// planner to fall back on: only declared key paths are in the type.
export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  product: t.table({
    attributes: {
      user_id: t.string(),
      product_id: t.id('prd'),
      name: t.string(),
      price: t.number(),
      specs: t.map().optional(),
    },
    // the pair that addresses an item
    key: { partition: 'user_id', sort: 'product_id' },
    // every other read path, declared
    indexes: {
      byName: { partition: 'user_id', sort: 'name' },
    },
  }),
}))

// No relations resolver: relations have no counterpart here. A product that
// belongs to a user is a partition, not a foreign key.
declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDynamoDatabaseConfig<ReturnType<typeof databaseSchema>> {}
}`,label:"DynamoDB"}]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The object key names the table, snake_cased on PostgreSQL. Entities and soft delete are registered per domain, in"," ",e.jsx("code",{className:"text-lib",children:"defineDatabaseTables"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Every table also gets ",e.jsx("code",{className:"text-lib",children:"is_test"})," from the builder. Declaring it by hand is refused — see Audit stamping."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Ids"}),e.jsxs("p",{className:"text-muted-foreground",children:["Every table keys on its own id, ",e.jsx("code",{children:"<prefix>_<24 base62>"}),". The prefix names the table; the repository makes the id on insert."]}),e.jsx(a,{filename:"database.schema.ts",language:"ts",tabs:[{code:`export const databaseSchema = defineDatabaseSchema((schema) => ({
  iam_organization: schema.table({
    organization_id: schema.id('org'),
    name: schema.text().notNull(),
  }),
  billing_invoice: schema.table(
    {
      invoice_id: schema.id('inv'),                    // the key: inv_…
      organization_id: schema.idRef('org').notNull(),  // another table's id
      total_cents: schema.integer().notNull(),
    },
    (table, tables) => [
      schema.foreignKey({
        columns: [table.organization_id],
        foreignColumns: [tables.iam_organization.organization_id],
        name: 'billing_invoice_organization_fk',
      }),
    ],
  ),
}))`,label:"PostgreSQL"},{code:`export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  iam_organization: t.table({
    attributes: { organization_id: t.id('org'), name: t.string() },
    key: { partition: 'organization_id' },
  }),
  billing_invoice: t.table({
    attributes: {
      organization_id: t.idRef('org'),
      invoice_id: t.id('inv'),
      total_cents: t.number(),
    },
    key: { partition: 'organization_id', sort: 'invoice_id' },
  }),
}))`,label:"DynamoDB"}]}),e.jsx(a,{code:`inv_00VcSw3dLl22WLbtStzBfjYI
│   │        └─ 15 random base62 (~89 bits)
│   └─ 9 base62: milliseconds since the epoch
└─ prefix: 2 to 4 lowercase letters, one table`,filename:"anatomy",language:"text"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Time comes first, so ids sort by creation as plain strings, byte by byte. Two ids of the same millisecond order at random; both stay unique."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["That is why the column is ",e.jsx("code",{children:'text COLLATE "C"'}),": a default collation folds case and would scramble the order."]}),e.jsx(a,{code:`"invoice_id" text COLLATE "C" PRIMARY KEY NOT NULL,
"organization_id" text COLLATE "C" NOT NULL`,filename:"drizzle/0001_billing.sql",language:"text"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"schema.id"})," is primary key and not null by itself."," ",e.jsx("code",{children:"schema.idRef"})," is nullable until ",e.jsx("code",{children:".notNull()"}),", and the constraint stays in ",e.jsx("code",{children:"schema.foreignKey"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Both are typed ",e.jsx("code",{children:"PrefixedId<'inv'>"}),", so another table's id does not compile in their place."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["On DynamoDB, ",e.jsx("code",{children:"t.id"})," is the partition or the sort key, one per table. ",e.jsx("code",{children:"t.idRef"})," takes ",e.jsx("code",{children:".optional()"}),"."]}),e.jsx(a,{code:`missing or invalid prefix   not 2 to 4 lowercase letters: schema.id('Inv')
duplicate prefix            two tables declare 'inv'; the error names both
reserved prefix             obx, tre, idk belong to a library's own table
idRef to an unknown prefix  schema.idRef('xyz') and no table owns xyz
uuid key with no default    a lone uuid primary key: declare schema.id('<prefix>')
two own ids (DynamoDB)      a table has one t.id; the others are t.idRef
id off the key (DynamoDB)   t.id is the partition or the sort key`,filename:"refused at boot",language:"bash"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The reserved prefixes are exported as"," ",e.jsx("code",{className:"text-lib",children:"RESERVED_ID_PREFIXES"}),": an"," ",e.jsx("code",{children:"obx_…"})," is an outbox row in every project."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A text key the caller writes (a natural key), a key with a database default and a composite key are left as they are."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The entity validates the same id with"," ",e.jsx("code",{className:"text-lib",children:"PrefixedIdSchema('inv')"}),", from"," ",e.jsx("a",{className:"text-lib underline",href:"/libs/fields/collections",children:"@turystack/fields"}),". ",e.jsx("code",{children:"generateId"})," is for fixtures and tests; the project never makes an id by hand."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"One file per domain"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Each domain defines its tables beside its enums. schema/database.ts joins them all, relations included."}),e.jsx(a,{code:`import { billingTables } from './billing.js'
import { iamTables } from './iam.js'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...iamTables(schema),
  ...billingTables(schema),
}))`,filename:"schema/database.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["database.migration.ts",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsxs("p",{className:"text-muted-foreground",children:["Materializes the schema into Drizzle tables for"," ",e.jsx("code",{className:"text-lib",children:"drizzle-kit"})," and Drizzle Studio."]}),e.jsx(a,{code:`import {
  createSchemaBuilder,
  materializeSchema,
} from '@turystack/nestjs-database/postgresql'

import { databaseSchema } from './database.schema'

const resolved = databaseSchema(createSchemaBuilder())

export const tables = materializeSchema(resolved)
export const { user, product } = tables`,filename:"database.migration.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["drizzle.config.ts",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsxs("p",{className:"text-muted-foreground",children:["Point ",e.jsx("code",{className:"text-lib",children:"drizzle-kit"})," at the migration file:"]}),e.jsx(a,{code:`import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  casing: 'snake_case', // the same casing the runtime client uses
  schema: './src/database.migration.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})`,filename:"drizzle.config.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Migrations, on the other engine"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"DynamoDB has no DDL to migrate. Tables and indexes are infrastructure (CDK, Terraform)."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The schema still types the repositories; it just does not create the table."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["Available Column Types",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsx("p",{className:"text-muted-foreground",children:"Every Drizzle PostgreSQL column type. Common ones:"}),e.jsx(a,{code:`schema.id('prefix')     // the table's own key
schema.idRef('prefix')  // another table's id
schema.text('column_name')
schema.varchar('column_name', { length: 255 })
schema.integer('column_name')
schema.bigint('column_name', { mode: 'number' })
schema.serial('column_name')
schema.boolean('column_name')
schema.timestamp('column_name')
schema.date('column_name')
schema.json('column_name')
schema.jsonb('column_name')
schema.numeric('column_name', { precision: 10, scale: 2 })`,filename:"column-types.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["DynamoDB attributes: ",e.jsx("code",{children:"t.string()"}),", ",e.jsx("code",{children:"number"}),","," ",e.jsx("code",{children:"boolean"}),", ",e.jsx("code",{children:"binary"}),", ",e.jsx("code",{children:"list"}),","," ",e.jsx("code",{children:"map"}),", each with ",e.jsx("code",{children:".optional()"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["There is no ",e.jsx("code",{children:".primaryKey()"})," there: the key is the table's"," ",e.jsx("code",{children:"key"})," block, other paths go in ",e.jsx("code",{children:"indexes"}),"."]}),e.jsx(t,{props:s})]})]})}export{d as component};
