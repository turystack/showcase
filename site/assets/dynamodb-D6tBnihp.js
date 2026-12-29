import{j as e}from"./index-Bf8pBqTW.js";import{C as t}from"./CodeBlock-YmrWK1Ye.js";import{P as a}from"./PropsTable-FJozHD2d.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const s=[{description:"The AWS region the tables live in",name:"dynamodb.region",required:!0,type:"string"},{description:"Prepended to every table name, one per environment",name:"dynamodb.tablePrefix",required:!1,type:"string"},{description:"DynamoDB Local in tests; omit in production",name:"dynamodb.endpoint",required:!1,type:"string"},{description:"Omit when the runtime provides a credential chain",name:"dynamodb.credentials",required:!1,type:"{ accessKeyId; secretAccessKey }"},{description:"Receives the DynamoDB builder, returns the tables",name:"schemaResolver",required:!0,type:"(t: DynamoSchemaBuilder) => Tables"}],n=[{description:"One item by its declared partition (and sort) key",name:"findById(key) · exists(key)",type:"Promise<Entity | undefined> · Promise<boolean>"},{description:"The item that must exist; throws the error you pass",name:"findByIdOrThrow(key, error)",type:"Promise<Entity>"},{description:"BatchGetItem, 100 per call; order not guaranteed",name:"findManyByKeys(keys)",type:"Promise<Entity[]>"},{description:"Cursor mode only; query-dsl envelope",name:"findPage({ partition, index?, direction?, filter?, … })",type:"Promise<PaginatedResponse>"},{description:"The native Query; declared indexes only",name:"query({ index?, partition, sort?, direction?, limit?, cursor? })",type:"Promise<DynamoPage>"},{description:"One Query in one partition; undercounts past 1 MB",name:"count({ index?, partition, sort? })",type:"Promise<number>"},{description:"ConflictError on an existing key; in a transaction, at flush",name:"insert(data)",type:"Promise<Entity>"},{description:"BatchWriteItem, 25 per call; overwrites",name:"insertMany(data[])",type:"Promise<Entity[]>"},{description:"One UpdateItem; keeps created_by, stamps updated_by",name:"upsert(data)",type:"Promise<Entity>"},{description:"Plain SET; a missing key is created",name:"updateById(key, data)",type:"Promise<Entity>"},{description:"Removed item; RecordNotFoundError when absent",name:"deleteById(key)",type:"Promise<Entity>"},{description:"BatchWriteItem, 25 per call; returns nothing",name:"deleteManyByKeys(keys)",type:"Promise<void>"},{description:"Hydrates an item read some other way",name:"toEntity(item)",type:"Entity"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"DynamoDB adapter"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A smaller repository, on purpose. You declare access paths and can only query those."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Registration"}),e.jsx(t,{code:`DatabaseModule.register(
  (config) => ({
    adapter: 'dynamodb',
    dynamodb: {
      region: config.get('AWS_REGION'),
      tablePrefix: config.get('DYNAMODB_TABLE_PREFIX'),
      endpoint: config.get('DYNAMODB_ENDPOINT'), // DynamoDB Local, in tests
    },
    schemaResolver: databaseSchema,
  }),
  { tables: { ...auditTables } },
)`,filename:"app.module.ts",language:"ts"}),e.jsx(a,{props:s}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"@aws-sdk/client-dynamodb"})," and"," ",e.jsx("code",{children:"@aws-sdk/lib-dynamodb"})," are optional peers, loaded lazily."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The schema declares the read paths"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"No query planner to fall back on: a read walks a declared path, or it is not in the type."}),e.jsx(t,{code:`export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  audit_event: t.table({
    attributes: {
      actor_id: t.string(),
      audit_event_id: t.string(),
      occurred_at: t.string(),
      organization_id: t.string(),
      metadata: t.map().optional(),
    },
    // the pair that addresses an item
    key: { partition: 'organization_id', sort: 'occurred_at' },
    // every other read path, declared
    indexes: {
      by_actor: { partition: 'organization_id', sort: 'actor_id' },
    },
  }),
}))

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDynamoDatabaseConfig<ReturnType<typeof databaseSchema>> {}
}`,filename:"database.schema.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A key naming an undeclared attribute throws at boot. Entities register with ",e.jsx("code",{children:"defineDynamoDatabaseTables"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The repository"}),e.jsx(a,{props:n}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Absent: ",e.jsx("code",{children:"findMany"}),", ",e.jsx("code",{children:"findFirst"}),", writes by predicate, a table-wide ",e.jsx("code",{children:"count"}),", soft delete."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["No ",e.jsx("code",{children:"upsertMany"}),": UpdateItem has no batch form. The bulk path is ",e.jsx("code",{children:"insertMany"}),", which overwrites."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Pagination is cursor-only"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["No page, offset or total: each would cost a walk of the partition. Pair with ",e.jsx("code",{children:"CursorPaginationSchema"}),"."]}),e.jsx(t,{filename:"list-audit-events.ts",language:"ts",tabs:[{code:`const page = await this.auditEventRepository.findPage({
  partition: organization_id,
  direction: 'desc',
  filter: { occurred_at: query.occurred_at }, // DateRange on the sort key
  pagination: query.pagination,
})

page.data                // AuditEventEntity[]
page.meta.next_cursor    // string | undefined
page.meta.has_more       // boolean`,label:"findPage"},{code:`const page = await this.auditEventRepository.query({
  index: 'by_actor',          // declared indexes only
  partition: organization_id,
  sort: { eq: actor_id },
  direction: 'desc',
  limit: 20,
  cursor,
})

page.items        // AuditEventEntity[]
page.next_cursor  // opaque, path-bound; safe to put in a URL
page.has_more     // boolean`,label:"query"}]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"findPage"})," reads on past the 1 MB stop. ",e.jsx("code",{children:"query"})," ","returns one native page."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A number range on the key must be inclusive on both ends:"," ",e.jsx("code",{children:">=10;<=20"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Batches"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"findManyByKeys"}),", ",e.jsx("code",{children:"insertMany"})," and"," ",e.jsx("code",{children:"deleteManyByKeys"})," resend unprocessed items with backoff."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"They give up after 30 s per batch call and say how much is left. A repeated key is sent once."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Transactions are a batch"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"@Transactional collects the writes and sends one TransactWriteItems before returning."}),e.jsx(t,{code:`// 1. Reads do not see buffered writes, so these throw inside a transaction.
await this.auditEventRepository.updateById(key, data)
// Error: updateById cannot run inside @Transactional …

// 2. Over 100 buffered writes fails: splitting would not be atomic.

// 3. There are no isolation levels here.
@Transactional('serializable')
// Error: adapter "dynamodb" has no isolation levels …`,filename:"refusals.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Materializing the schema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The factories live behind ",e.jsx("code",{className:"text-lib",children:"/dynamodb"}),", mirroring ",e.jsx("code",{className:"text-lib",children:"/postgresql"}),"."]}),e.jsx(t,{code:`import {
  createDynamoSchemaBuilder,
  materializeDynamoSchema,
} from '@turystack/nestjs-database/dynamodb'

import { databaseSchema } from './database.schema'

export const tables = materializeDynamoSchema(
  databaseSchema(createDynamoSchemaBuilder()),
)`,filename:"database.migration.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"DynamoRepository"}),", from ",e.jsx("code",{children:"/dynamodb"}),", is the runtime class, for instanceof checks."]})]})]})}export{l as component};
