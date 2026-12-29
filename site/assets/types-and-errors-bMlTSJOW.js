import{j as e}from"./index-BESOQmC5.js";import{C as s}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";function o(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Types & Errors"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The repository errors, the registries, and what the package does not let you name."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RecordNotFoundError"}),e.jsxs("p",{className:"text-muted-foreground",children:["Code ",e.jsx("code",{children:"record_not_found"}),". A plain ",e.jsx("code",{children:"Error"}),", no HTTP status."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["PostgreSQL: ",e.jsx("code",{children:"updateById"}),", ",e.jsx("code",{children:"deleteById"}),","," ",e.jsx("code",{children:"softDeleteById"}),", ",e.jsx("code",{children:"restoreById"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["DynamoDB: ",e.jsx("code",{children:"deleteById"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["For a read, prefer ",e.jsx("code",{children:"findByIdOrThrow"})," with the domain's own error:"]}),e.jsx(s,{code:`const order = await this.orderRepository.findByIdOrThrow(
  order_id,
  () => new OrderNotFoundError(order_id),
)`,filename:"get-order.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RecordNotCreatedError"}),e.jsxs("p",{className:"text-muted-foreground",children:["Code ",e.jsx("code",{children:"record_not_created"}),". Thrown by"," ",e.jsx("code",{className:"text-lib",children:"insert"})," and"," ",e.jsx("code",{className:"text-lib",children:"upsert"})," when nothing returns, and by"," ",e.jsx("code",{className:"text-lib",children:"upsertMany"})," when a row is skipped. Plain ",e.jsx("code",{children:"Error"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"violatesUnique"}),e.jsx("p",{className:"text-muted-foreground",children:"Tells a write that lost the race to a unique index from any other failure."}),e.jsx(s,{code:`import { violatesUnique } from '@turystack/nestjs-database'

try {
  return await this.roleRepository.insert(role)
} catch (error) {
  if (violatesUnique(error, 'role_organization_id_name_key')) {
    throw new iamExceptions.roleNameTaken()
  }
  throw error
}`,filename:"create-role.use-case.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"API errors"}),e.jsxs("p",{className:"text-muted-foreground",children:["Subclasses of the ",e.jsx("code",{children:"@turystack/exceptions"})," categories. The body carries no table, key or reason: those sit on the error, logged."]}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"DatabaseDuplicateKeyError"})," (409,"," ",e.jsx("code",{children:"database.duplicate_key"}),"): DynamoDB insert on an existing key; ",e.jsx("code",{children:"table"})," and the item key in full,"," ",e.jsx("code",{children:"key"}),", on the error (logged)"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"DatabaseTransactionConflictError"})," (409,"," ",e.jsx("code",{children:"database.transaction_conflict"}),"): ",e.jsx("code",{children:"reasons"})," ","on the error"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"DatabaseCursorError"})," (400): bad cursor (",e.jsx("code",{children:"database.invalid_cursor"}),","," ",e.jsx("code",{children:"database.cursor_sort_mismatch"}),","," ",e.jsx("code",{children:"database.cursor_expired"}),"); why on ",e.jsx("code",{children:"detail"})]})]})]}),e.jsx(s,{code:`import { type DatabaseCursorCode, DatabaseDuplicateKeyError } from '@turystack/nestjs-database'

const code: DatabaseCursorCode = 'database.cursor_expired' // or invalid_cursor, cursor_sort_mismatch

// error instanceof DatabaseDuplicateKeyError
error.key // { pk: 'USER#ana@acme.com', sk: 'PROFILE' }, logged as key`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The where callback"}),e.jsx("p",{className:"text-muted-foreground",children:"Typed column fields plus Drizzle operators. Inferred at the call site, never exported."}),e.jsx(s,{filename:"conditions.d.ts",language:"ts",tabs:[{code:`type WhereCallback<TTable> = (
  fields: TableColumns<TTable>,
  operators: WhereOperators,
) => SQL | undefined`,label:"PostgreSQL"},{code:`// DynamoDB has no where callback: a read walks a key path, and the
// only condition it takes is on the sort key.
type SortCondition =
  | { beginsWith: string }
  | { between: [number | string, number | string] }
  | { equal: number | string }
  | { greaterThan: number | string }
  | { greaterThanOrEqual: number | string }
  | { lessThan: number | string }
  | { lessThanOrEqual: number | string }

await this.orderRepository.query({
  partition: user_id,
  sort: { beginsWith: 'paid#' },
})`,label:"DynamoDB"}]}),e.jsx("p",{className:"text-muted-foreground",children:"Available operators:"}),e.jsx(s,{code:`eq, ne, gt, gte, lt, lte,
and, or, not,
inArray, notInArray,
isNull, isNotNull,
exists, notExists,
between, notBetween,
like, notLike, ilike, notIlike,
sql`,filename:"operators.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"InferDatabaseConfig"}),e.jsxs("p",{className:"text-muted-foreground",children:["Augments ",e.jsx("code",{className:"text-lib",children:"DatabaseServiceRegistry"})," ","with the schema and the typed client."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["DynamoDB uses"," ",e.jsx("code",{className:"text-lib",children:"InferDynamoDatabaseConfig"}),": schema only, no ",e.jsx("code",{children:"raw"}),"."]}),e.jsx(s,{code:`import type { InferDatabaseConfig } from '@turystack/nestjs-database'

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDatabaseConfig<
      ReturnType<typeof databaseSchema>,
      ReturnType<typeof databaseRelations>
    > {}
}`,filename:"database.schema.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"DatabaseTableRegistry"}),e.jsxs("p",{className:"text-muted-foreground",children:["Per-table entity and soft delete. Each domain augments it with"," ",e.jsx("code",{className:"text-lib",children:"InferDatabaseTables"}),"."]}),e.jsx(s,{code:`declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof orderTables> {}
}

type OrderRepository = Repository<'order'> // derived from both registries`,filename:"database.tables.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What is not exported"}),e.jsxs("p",{className:"text-muted-foreground",children:["The type machinery types every call but has no import."," ",e.jsx("code",{className:"text-lib",children:"Repository<'order'>"})," is the one exception."]}),e.jsx(s,{code:`CreateInput · UpdateInput · PrimaryKeyInput · ReturningColumns
InsertOptions · InsertManyOptions · UpdateByIdOptions · UpdateManyOptions
UpsertOptions · UpsertManyOptions · FindPageOptions · PageFilter · WhereCallback · WhereOperators

DynamoKeyInput · DynamoQueryInput · DynamoFindPageInput · DynamoPage
SortCondition · InferRow`,filename:"internal",language:"text"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"PgSchemaBuilder"}),", ",e.jsx("code",{children:"ColumnMap"}),","," ",e.jsx("code",{children:"RelationsHelpers"})," and ",e.jsx("code",{children:"MaterializeSchema"})," are exported only so a schema package can emit .d.ts."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Same for ",e.jsx("code",{children:"DynamoSchemaBuilder"}),","," ",e.jsx("code",{children:"DynamoTableDefinition"}),", ",e.jsx("code",{children:"DynamoTableMap"}),","," ",e.jsx("code",{children:"DynamoAttribute"})," and ",e.jsx("code",{children:"DynamoIndexes"}),"."]})]})]})}export{o as component};
