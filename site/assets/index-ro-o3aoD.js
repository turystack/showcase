import{j as e,ai as s}from"./index-DLPMOQAV.js";import{C as a}from"./CodeBlock-CsJ9h26p.js";import{P as t}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const n=[{description:"Numbers: >=10;<=50, =42",name:"RangeSchema",type:"Range"},{description:"Integer cents, same grammar",name:"MoneyRangeSchema",type:"MoneyRange"},{description:"Days, instants, now-30d, now/M; resolved later",name:"DateRangeSchema",type:"DateRange"},{description:"IANA zone for dates; UTC when absent",name:"TimezoneSchema",type:"Timezone"},{description:"Allow-listed values; ! excludes",name:"ListSchema(values)",type:"List<T>"},{description:"Table ids (usr_…), one prefix or any; ! excludes",name:"IdsSchema(options)",type:"Ids"},{description:"Array column: any, all:, ! none",name:"TagsSchema(options)",type:"Tags<T>"},{description:"true / false",name:"BooleanSchema",type:"boolean"},{description:"search + search_in, with a mode",name:"SearchSchema(options)",type:"Search<F>"},{description:"JSON:API sort, -field for descending",name:"SortSchema(fields, options)",type:"Sort<F>"},{description:"page / limit / next_cursor / previous_cursor",name:"PaginationSchema(options)",type:"Pagination"}];function l(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/query-dsl"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Zod schemas for list query params, one param per filter. The API parses with them; the frontend writes the URL with them."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(a,{tabs:[{code:"npm install @turystack/query-dsl zod",label:"npm"},{code:"pnpm add @turystack/query-dsl zod",label:"pnpm"},{code:"yarn add @turystack/query-dsl zod",label:"yarn"},{code:"bun add @turystack/query-dsl zod",label:"bun"}]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Schemas"}),e.jsx(t,{props:n}),e.jsxs("p",{className:"text-muted-foreground",children:["Range, money, date, list, ids and tags also take ",e.jsx("code",{children:"empty"})," ","(IS NULL) and ",e.jsx("code",{children:"present"})," (IS NOT NULL)."]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(a,{code:`import {
  ListSchema,
  MoneyRangeSchema,
  PaginationSchema,
  QuerySchema,
  SortSchema,
} from '@turystack/query-dsl'

export const OrderQuerySchema = QuerySchema({
  status: ListSchema(['pending', 'paid', 'cancelled']),
  amount: MoneyRangeSchema,
  sort: SortSchema(['created_at', 'amount'], {
    default: [{ direction: 'desc', field: 'created_at' }],
  }),
  pagination: PaginationSchema({ maxLimit: 50 }),
})

OrderQuerySchema.parse({ status: '!cancelled', amount: '>=1000', page: '2' })
// { status: { operator: 'not_in', values: [ 'cancelled' ] }, amount: { operator: 'range', greaterThanOrEqual: 1000 },
//   sort: [ { direction: 'desc', field: 'created_at' } ],
//   pagination: { limit: 10, mode: 'page', page: 2 } }`,filename:"order-query.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The URL side of the same shape is on"," ",e.jsx(s,{className:"underline underline-offset-4",to:"/libs/query-dsl/query-schema",children:"QuerySchema & codec"}),"."]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Errors"}),e.jsxs("p",{className:"text-muted-foreground",children:["Lib issues are Zod ",e.jsx("code",{children:"custom"})," issues with an empty message and a stable ",e.jsx("code",{children:"params.code"})," for i18n."]})]})]})}export{l as component};
