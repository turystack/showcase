import{j as e}from"./index-F7w5fGnK.js";import{C as t}from"./CodeBlock-D9zHDkNF.js";import{P as s}from"./PropsTable-bDDYiRSb.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const a=[{description:"Built with new Entity(row) on every whole-row result",name:"entity",required:!1,type:"new (row) => object"},{description:"Column that marks a row removed; PostgreSQL only",name:"softDelete",required:!1,type:"column name"}],r=[{description:"Marks a live row removed; a removed one is not found",name:"softDeleteById(id)",type:"Promise<Entity>"},{description:"Marks every live row matching where",name:"softDeleteMany({ where })",type:"Promise<Entity[]>"},{description:"Clears the mark and restamps updated_by",name:"restoreById(id)",type:"Promise<Entity>"},{description:"Removes the row for good; returns the count",name:"purgeById(id)",type:"Promise<number>"},{description:"Removes matching rows for good, any state",name:"purgeMany({ where })",type:"Promise<number>"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Entities & soft delete"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Each domain registers its tables: the entity rows hydrate into, and the soft-delete column."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineDatabaseTables"}),e.jsx("p",{className:"text-muted-foreground",children:"Checked against the schema: an unknown table or column does not compile."}),e.jsx(t,{code:`import {
  defineDatabaseTables,
  type InferDatabaseTables,
} from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'

export const orderTables = defineDatabaseTables(databaseSchema, {
  order_item: { entity: OrderItemEntity },
  order: { entity: OrderEntity, softDelete: 'deleted_at' },
})

declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof orderTables> {}
}`,filename:"domains/order/src/database.tables.ts",language:"ts"}),e.jsx(s,{props:a}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each domain augments ",e.jsx("code",{children:"DatabaseTableRegistry"})," for its own tables; the declarations merge."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The app passes every domain's result to"," ",e.jsxs("code",{children:["DatabaseModule.register(options, ","{ tables }",")"]}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Hydration"}),e.jsxs("p",{className:"text-muted-foreground",children:["A whole row comes back as ",e.jsx("code",{children:"new OrderEntity(row)"}),". The constructor is the mapping."]}),e.jsx(t,{code:`export class OrderEntity {
  readonly order_id: string
  readonly status: OrderStatus

  constructor(row: OrderRow) {
    this.order_id = row.order_id
    this.status = row.status
  }
}

const order = await this.orderRepository.findById(order_id)
//    ^? OrderEntity | undefined

const partial = await this.orderRepository.findById(order_id, {
  columns: { order_id: true, status: true },
})
//    ^? { order_id: string; status: string } | undefined

const placed = await this.orderRepository.findById(order_id, {
  with: { items: { with: { product: true } } },
})
//    ^? (OrderEntity & {
//         items: (OrderItemEntity & { product: ProductEntity | null })[]
//       }) | undefined`,filename:"order.entity.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"columns"})," or ",e.jsx("code",{children:"returning"})," picking a subset keeps the partial row"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Rows loaded through ",e.jsx("code",{children:"with"})," hydrate by their own table's entity and ride on their parent, at every depth, in one SQL"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"A table without an entity (a pivot, a log) returns the row"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"query"})," and ",e.jsx("code",{children:"raw"})," return rows;"," ",e.jsx("code",{children:"toEntity(row)"})," hydrates them"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A relation the row always has"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"required: true"})," reads a ",e.jsx("code",{children:"one"})," relation as never null. A row without it fails the read."]}),e.jsx(t,{code:`const invoices = await this.invoiceRepository.findMany({
  with: { buyer: { required: true } },
})

invoices[0].buyer.name // BuyerEntity, never null
// none: DatabaseRelationMissingError, with table and relation`,filename:"list-invoices.use-case.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["Soft delete",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsxs("p",{className:"text-muted-foreground",children:["Every read adds ",e.jsx("code",{children:"<softDelete column> IS NULL"}),"."," ",e.jsx("code",{children:"{ withDeleted: true }"})," opts out."]}),e.jsx(t,{code:`await this.orderRepository.softDeleteById(order_id)

await this.orderRepository.findById(order_id) // undefined
await this.orderRepository.findById(order_id, { withDeleted: true }) // OrderEntity

await this.orderRepository.restoreById(order_id)

// Physical removal is explicit, and returns how many rows went.
await this.orderRepository.purgeMany({
  where: (fields, { lt }) => lt(fields.deleted_at, retentionCutoff),
})

await this.orderRepository.deleteById(order_id)
// ✗ Property 'deleteById' does not exist on type Repository<'order'>`,filename:"archive-order.ts",language:"ts"}),e.jsx(s,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What soft delete changes"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"deleteById"}),", ",e.jsx("code",{children:"deleteMany"})," and"," ",e.jsx("code",{children:"deleteManyByIds"})," are absent from the type"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Updates, ",e.jsx("code",{children:"upsert"})," and ",e.jsx("code",{children:"upsertMany"})," included, only reach live rows"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"The soft-delete column is not in update data: restore first"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["A ",e.jsx("code",{children:"many"})," relation drops removed rows; a"," ",e.jsx("code",{children:"one"})," pointing at one comes back ",e.jsx("code",{children:"null"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"query"})," and ",e.jsx("code",{children:"raw"})," add no filter"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"On DynamoDB"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Tables register an ",e.jsx("code",{children:"entity"})," only. ",e.jsx("code",{children:"softDelete"})," ","is refused: a filter there runs after the read is paid."]}),e.jsx(t,{code:`import {
  defineDynamoDatabaseTables,
  type InferDatabaseTables,
} from '@turystack/nestjs-database'

export const auditTables = defineDynamoDatabaseTables(databaseSchema, {
  audit_event: { entity: AuditEventEntity },
})

declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof auditTables> {}
}`,filename:"database.tables.ts",language:"ts"})]})]})}export{c as component};
