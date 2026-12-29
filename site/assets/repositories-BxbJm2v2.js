import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as s}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const r=[{description:"The record that must exist; throws the error you pass",name:"findByIdOrThrow(id, error, options?)",type:"Promise<Entity>"},{description:"By primary key, when undefined is an answer",name:"findById(id, options?)",type:"Promise<Entity | undefined>"},{description:"Many by primary key; order not guaranteed",name:"findManyByIds(ids, options?)",type:"Promise<Entity[]>"},{description:"Drizzle relational config: where, with, orderBy",name:"findFirst(config?)",type:"Promise<Entity | undefined>"},{description:"findFirst that throws the error you pass",name:"findFirstOrThrow(config, error)",type:"Promise<Entity>"},{description:"Plus limit and offset; never a paginated list",name:"findMany(config?)",type:"Promise<Entity[]>"},{description:"query-dsl in, PaginatedResponse out",name:"findPage(options)",type:"Promise<PaginatedResponse<Entity>>"},{description:"Slice counts of a list; every value keyed, zero too",name:"countBy({ by, where?, filter?, search?, timeZone? })",type:"Promise<{ total, by: Record<value, number> }>"},{description:"Aggregates over a predicate",name:"count({ where? }) · exists({ where })",type:"Promise<number> · Promise<boolean>"}],a=[{description:"Makes the schema.id key when data leaves it out",name:"insert(data, { returning?, with? })",type:"Promise<Entity>"},{description:"Chunked under the 65 535 bind-parameter limit",name:"insertMany(data[], { chunkSize?, returning? })",type:"Promise<Entity[]>"},{description:"By key; RecordNotFoundError when no row",name:"updateById(id, data, { returning?, with? })",type:"Promise<Entity>"},{description:"By predicate; where is required",name:"updateMany({ where, data, returning? })",type:"Promise<Entity[]>"},{description:"INSERT … ON CONFLICT DO UPDATE",name:"upsert({ data, target, set?, targetWhere?, where?, … })",type:"Promise<Entity>"},{description:"Many rows in one statement: all land or none",name:"upsertMany({ data[], target, set?, targetWhere?, where?, returning? })",type:"Promise<Entity[]>"}],n=[{description:"Returns the removed row; tables without soft delete",name:"deleteById(id)",type:"Promise<Entity>"},{description:"By predicate; tables without soft delete",name:"deleteMany({ where, returning? })",type:"Promise<Entity[]>"},{description:"Returns the count; tables without soft delete",name:"deleteManyByIds(ids)",type:"Promise<number>"}],o=[{description:"Drizzle select, already from(<table>), in the transaction",name:"query() · query((columns) => fields)",type:"PgSelect"},{description:"A sql template on the transaction in flight",name:"raw(sql`…`)",type:"Promise<Row[]>"},{description:"Hydrates a row from query or raw",name:"toEntity(row)",type:"Entity"},{description:"The Drizzle table, for joins and conditions",name:"table",type:"Table"}];function p(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Repositories"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"One typed repository per table, injected by name. Its type comes from the schema and the table's registration."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Injection"}),e.jsx("p",{className:"text-muted-foreground",children:"A use-case names each table it touches. No module imports: the module is global."}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
    @InjectRepository('order_item')
    private readonly orderItemRepository: Repository<'order_item'>,
  ) {}
}`,filename:"create-order.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The name is checked against the schema. ",e.jsx("code",{children:"Repository"})," is derived, never written by hand."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A use-case injects only its own domain's tables; another domain's data comes through an orchestrator calling that domain's use-case."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"In a unit test"}),e.jsx(t,{code:`import { getRepositoryToken } from '@turystack/nestjs-database'

const module = await Test.createTestingModule({
  providers: [
    CreateOrderUseCase,
    { provide: getRepositoryToken('order'), useValue: fakeOrders },
    { provide: getRepositoryToken('order_item'), useValue: fakeOrderItems },
  ],
}).compile()`,filename:"create-order.test.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Two engines, two surfaces"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"What DynamoDB could only fake with a scan is absent from its type."}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-border border-b text-left text-muted-foreground text-xs uppercase",children:[e.jsx("th",{className:"py-2 pr-4 font-medium",children:"Method"}),e.jsx("th",{className:"py-2 pr-4 font-medium",children:"PostgreSQL"}),e.jsx("th",{className:"py-2 font-medium",children:"DynamoDB"})]})}),e.jsxs("tbody",{className:"divide-y divide-border",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"findById"}),e.jsx("td",{className:"py-2 pr-4",children:"primary key"}),e.jsx("td",{className:"py-2",children:"partition (and sort) attributes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"findManyByIds · findManyByKeys"}),e.jsx("td",{className:"py-2 pr-4",children:"findManyByIds"}),e.jsx("td",{className:"py-2",children:"findManyByKeys, 100 per batch"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"findMany · findFirst"}),e.jsx("td",{className:"py-2 pr-4",children:"Drizzle relational API"}),e.jsx("td",{className:"py-2 text-muted-foreground",children:"absent"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"findPage"}),e.jsx("td",{className:"py-2 pr-4",children:"page or cursor"}),e.jsx("td",{className:"py-2",children:"cursor only"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"query"}),e.jsx("td",{className:"py-2 pr-4",children:"Drizzle select builder"}),e.jsx("td",{className:"py-2",children:"the native Query"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"insert · insertMany · upsert"}),e.jsx("td",{className:"py-2 pr-4",children:"yes"}),e.jsx("td",{className:"py-2",children:"insert throws ConflictError on a dup"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"upsertMany"}),e.jsx("td",{className:"py-2 pr-4",children:"one statement"}),e.jsx("td",{className:"py-2 text-muted-foreground",children:"absent"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"updateById"}),e.jsx("td",{className:"py-2 pr-4",children:"plain SET"}),e.jsx("td",{className:"py-2",children:"a missing key is created"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"updateMany · deleteMany"}),e.jsx("td",{className:"py-2 pr-4",children:"by predicate"}),e.jsx("td",{className:"py-2 text-muted-foreground",children:"absent"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"deleteManyByIds · deleteManyByKeys"}),e.jsx("td",{className:"py-2 pr-4",children:"deleteManyByIds"}),e.jsx("td",{className:"py-2",children:"deleteManyByKeys, 25 per batch"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 pr-4 font-mono text-xs",children:"count"}),e.jsx("td",{className:"py-2 pr-4",children:"any predicate"}),e.jsx("td",{className:"py-2",children:"one partition"})]})]})]})})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Reads"}),e.jsx(s,{props:r}),e.jsx(t,{code:`const order = await this.orderRepository.findByIdOrThrow(
  order_id,
  () => new OrderNotFoundError(order_id),
)
order.checkIfBelongsToOrganization(organization_id)

const withItems = await this.orderRepository.findById(order_id, {
  with: { items: true },
})

const open = await this.orderRepository.findMany({
  where: (fields, { eq }) => eq(fields.status, 'open'),
  orderBy: (fields, { desc }) => desc(fields.created_at),
  limit: 50,
})

const picked = await this.orderRepository.findManyByIds(order_ids)`,filename:"orders.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Pass a factory as ",e.jsx("code",{children:"error"}),": nothing is built when the row exists."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Both by-id reads take ",e.jsx("code",{children:"columns"}),", ",e.jsx("code",{children:"with"}),","," ",e.jsx("code",{children:"reader"}),", ",e.jsx("code",{children:"withDeleted"})," and ",e.jsx("code",{children:"lock"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Writes"}),e.jsx(s,{props:a}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["With ",e.jsx("code",{children:"returning"})," (or ",e.jsx("code",{children:"columns"})," on a read), the result is the partial row, not the entity."]}),e.jsx(t,{code:`const order = await this.orderRepository.insert({ organization_id, status: 'open' })
// order.order_id === 'ord_00VcSw3dLl22WLbtStzBfjYI' — never written by hand

await this.orderItemRepository.insertMany(rows, { chunkSize: 500 })

await this.orderRepository.updateById(order_id, { status: 'paid' })

await this.orderRepository.updateMany({
  where: (fields, { eq }) => eq(fields.status, 'draft'),
  data: { status: 'expired' },
})

await this.priceRepository.upsert({
  data: { sku, organization_id, amount_cents },
  target: ['sku', 'organization_id'],
  set: { amount_cents },
})`,filename:"orders.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A ",e.jsx("code",{children:"schema.id"})," key is the repository's: leave it out of"," ",e.jsx("code",{children:"data"}),". One passed anyway must be a well-formed id of the table's prefix, or the insert throws."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Any other key with no default is a natural key, and the row names it."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"upsert"})," without ",e.jsx("code",{children:"set"})," updates with"," ",e.jsx("code",{children:"data"})," minus the key and the target."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each ",e.jsx("code",{children:"insertMany"})," chunk is its own statement. Wrap it in"," ",e.jsx("code",{children:"@Transactional()"})," to land it whole."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["upsertMany",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL"})]}),e.jsx("p",{className:"text-muted-foreground",children:"One INSERT … VALUES (…), (…) ON CONFLICT DO UPDATE per call, so the rows land together or not at all."}),e.jsx(t,{code:`const prices = await this.priceRepository.upsertMany({
  data: rows, // every row carries the same columns
  target: ['sku'],
  where: (fields, { eq }) => eq(fields.organization_id, organization_id),
})
// match the result by key: its order is not guaranteed`,filename:"import-prices.ts",language:"ts"}),e.jsx(t,{code:`default set       each row's own values (excluded.*), minus key,
                  target and soft-delete column; rows must match
repeated target   two rows with one target: refused before the query
left-out target   refused (its default may repeat), but the primary key
65 535 params     counted on the built statement; refused, never split
skipped row       removed or outside where: RecordNotCreatedError, rolled back
empty data        [] without a query`,filename:"rules",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"No chunking: split the rows yourself; each call is its own statement. There is no with."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"created_by is stamped on every row, updated_by on the set. A rollback inside a transaction uses a savepoint."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Upserts on a tenant-scoped table"}),e.jsx("p",{className:"text-muted-foreground",children:"Without set, upsert and upsertMany update every column of data but key and target, organization_id included."}),e.jsx("p",{className:"text-muted-foreground",children:"A target not unique per tenant would move another tenant's row into this one. Always pass the scope as where."}),e.jsx(t,{code:`await this.contact.upsertMany({
  data: rows,
  target: ['external_id'],
  where: (fields, { eq }) => eq(fields.organization_id, organizationId),
})`,filename:"import-contacts.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A conflict outside the scope then updates nothing and fails with RecordNotCreatedError; upsertMany writes nothing."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The scope column in the target, with a matching unique index, does the same."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Deletes"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["On a soft-delete table these are absent: see"," ",e.jsx("a",{className:"text-lib underline",href:"/libs/nestjs-database/entities",children:"Entities & soft delete"}),"."]}),e.jsx(s,{props:n}),e.jsx(t,{code:`await this.sessionRepository.deleteById(session_id)

await this.sessionRepository.deleteMany({
  where: (fields, { lt }) => lt(fields.expires_at, new Date()),
})

const removed = await this.sessionRepository.deleteManyByIds(session_ids)`,filename:"sessions.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["Open builders",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL"})]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["For joins, aggregates and ",e.jsx("code",{children:"groupBy"}),". They return rows and add no soft-delete filter."]}),e.jsx(s,{props:o}),e.jsx(t,{code:`import { count, sql } from 'drizzle-orm'

const by_status = await this.orderRepository
  .query((columns) => ({ status: columns.status, total: count() }))
  .groupBy(this.orderRepository.table.status)

const rows = await this.orderRepository.raw<OrderRow>(
  sql\`SELECT * FROM "order" WHERE total_cents > \${minimum}\`,
)
const orders = rows.map((row) => this.orderRepository.toEntity(row))`,filename:"report.ts",language:"ts"})]})]})}export{p as component};
