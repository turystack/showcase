import{j as e}from"./index-BESOQmC5.js";import{C as s}from"./CodeBlock-j_0jTQfM.js";import{P as t}from"./PropsTable-ClzM40a4.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const a=[{description:"Scope from context: a predicate or column equalities",name:"where",required:!1,type:"Where | Partial<Row>"},{description:"Relations to load, as in findMany",name:"with",required:!1,type:"With"},{description:"query-dsl values keyed by column, typed per column",name:"filter",required:!1,type:"PageFilter"},{description:"query-dsl Search, its fields mapped to text columns",name:"search",required:!1,type:"{ fields, mode, term }"},{description:"Sortable columns; the primary key is appended last",name:"sort",required:!1,type:"{ field, direction }[]"},{description:"Page or cursor, as query-dsl parsed it",name:"pagination",required:!0,type:"PagePagination | CursorPagination"},{default:"'UTC'",description:"Zone DateRange filters resolve in",name:"timeZone",required:!1,type:"string"},{default:"new Date()",description:"Instant relative dates resolve from",name:"now",required:!1,type:"Date"},{description:"Includes soft-deleted rows",name:"withDeleted",required:!1,type:"boolean"}],r=[{description:"Bounds; MoneyRange is the same type, in cents",name:"integer · numeric · bigint",type:"Range · MoneyRange"},{description:"Resolved with now and timeZone",name:"timestamp",type:"DateRange"},{description:"in / not_in over the column values",name:"text · schema.id · enum · uuid",type:"List · Ids"},{description:"any (&&), all (@>), none (NOT &&)",name:"text[]",type:"Tags"},{description:"Equality",name:"boolean",type:"boolean"},{description:"IS NULL / IS NOT NULL",name:"any column",type:"empty · present"},{description:"No DateRange: a zone-free day is not an instant",name:"date",type:"empty · present"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"findPage"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["One page of a list. query-dsl's parsed values in, its"," ",e.jsx("code",{className:"text-lib",children:"PaginatedResponse"})," out."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx("p",{className:"text-muted-foreground",children:"The use-case maps each API param to a column, one line per field. The controller returns the result as is."}),e.jsx(s,{code:`// the API's names → the table's columns; the values are never touched
const COLUMN = {
  amount: 'total_cents',
  created_at: 'created_at',
  customer_email: 'email',
  number: 'number',
} as const

@Injectable()
export class ListOrdersUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  // organization_id: the controller fills it from the profile, never the query
  execute({ organization_id, query }: ListOrdersInput) {
    return this.orderRepository.findPage({
      where: { organization_id }, // throws on undefined: never every tenant
      filter: {
        status: query.status,
        total_cents: query.amount,
        created_at: query.created_at,
      },
      search: query.search && {
        ...query.search,
        fields: query.search.fields.map((field) => COLUMN[field]),
      },
      sort: query.sort.map((term) => ({ ...term, field: COLUMN[term.field] })),
      pagination: query.pagination,
      timeZone: query.tz,
    })
  }
}`,filename:"list-orders.ts",language:"ts"}),e.jsx(t,{props:a})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Filters are typed per column"}),e.jsx("p",{className:"text-muted-foreground",children:"A value the column cannot take does not compile."}),e.jsx(t,{props:r}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"not_in"})," and tags ",e.jsx("code",{children:"none"})," keep rows with no value."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Search and sort"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"search"})," ORs ",e.jsx("code",{children:"ILIKE"})," across text columns;"," ",e.jsx("code",{children:"%"}),", ",e.jsx("code",{children:"_"})," and ",e.jsx("code",{children:"\\"})," are escaped"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Modes: ",e.jsx("code",{children:"contains"}),", ",e.jsx("code",{children:"starts_with"}),","," ",e.jsx("code",{children:"exact"})," (case-insensitive equality)"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"sort"})," takes any column but JSON and arrays; NULLs sort last"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["No sort means the key ascending: creation order with a"," ",e.jsx("code",{children:"schema.id"})," key"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Columns of another table:"," ",e.jsx("code",{children:"searchCondition(columns, search)"})," from"," ",e.jsx("code",{children:"/postgresql"}),", inside an ",e.jsx("code",{children:"exists"})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The response"}),e.jsx(s,{filename:"PaginatedResponse",language:"ts",tabs:[{code:`{
  data: OrderEntity[],
  meta: {
    mode: 'page',
    limit: 20,
    page: 2,
    total_items: 134,
    total_pages: 7,
  },
}`,label:"page"},{code:`{
  data: OrderEntity[],
  meta: {
    mode: 'cursor',
    limit: 20,
    has_more: true,
    next_cursor: 'eyJ2IjoxLCJ0Ijoib3JkZXIiLCJzIjoi…',
    previous_cursor: 'eyJ2IjoxLCJ0Ijoib3JkZXIiLCJzIjoi…',
  },
}`,label:"cursor"}]}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("strong",{children:"page"}),": ",e.jsx("code",{children:"limit"}),"/",e.jsx("code",{children:"offset"})," plus a ",e.jsx("code",{children:"count(*)"})," of the same predicate"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("strong",{children:"cursor"}),": keyset over the sort plus the key;"," ",e.jsx("code",{children:"previous"})," walks back"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"has_more"})," means a next page exists; each cursor is absent at its end"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The cursor"}),e.jsx("p",{className:"text-muted-foreground",children:"base64url JSON of the boundary row's sort values, or of its key when those are too long. Opaque to the client."}),e.jsx(s,{code:`// value cursor: the usual one
{
  version: 1,
  table: 'order',
  signature: 'created_at:desc,order_id:asc', // sort, key appended
  values: ['2026-10-23T14:02:11.482913Z', '0192…'], // boundary values
}

// reference cursor: when the values would pass 4096 characters
{ version: 1, table: 'order', signature: 'note:asc,order_id:asc', reference: '0192…' }`,filename:"cursor (decoded)",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A ",e.jsx("code",{children:"timestamp"})," travels as the database's own text, so microseconds survive."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A cursor from another table or column type is a 400"," ",e.jsx("code",{children:"database.invalid_cursor"}),"; another sort,"," ",e.jsx("code",{children:"database.cursor_sort_mismatch"}),"."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Not signed: a forged one only moves the boundary inside the same scope and filters."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Never past query-dsl's ",e.jsx("code",{children:"maxCursorLength"}),", so every cursor issued passes ",e.jsx("code",{children:"CursorPaginationSchema"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A reference reads its row's values back by key, under the same"," ",e.jsx("code",{children:"where"})," and soft-delete rule as the page."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"It follows the row: if its sort value is edited between pages, rows repeat or are skipped. A value cursor does neither."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Row gone, soft deleted or out of scope:"," ",e.jsx("code",{children:"database.cursor_expired"}),", the same answer for all three. Restart from page one."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"DynamoDB: cursor only"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"mode: 'page'"})," does not compile: a total would cost a walk of the partition."]}),e.jsx(s,{code:`return this.auditEventRepository.findPage({
  partition: profile.organization_id,
  direction: 'desc',
  filter: { occurred_at: query.occurred_at }, // the path's sort key only
  pagination: query.pagination,               // CursorPaginationSchema
  timeZone: query.tz,
})`,filename:"list-audit-events.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"filter"})," reaches only the sort key of the path read, as a key condition."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The cursor is bound to table, index, order, partition and filter by a digest, so a long partition or filter never lengthens it."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A resume key still past 4096 characters throws when issued, never as a cursor the API would refuse."})]})]})}export{c as component};
