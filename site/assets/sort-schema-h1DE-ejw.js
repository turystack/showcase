import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import{P as a}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const r=[{default:"[]",description:"Order applied when sort is absent",name:"default",type:"readonly SortTerm<F>[]"},{default:"3",description:"Most terms one request may carry",name:"max",type:"number"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"SortSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["The JSON:API ",e.jsx("code",{children:"sort"})," param: comma-separated fields,"," ",e.jsx("code",{children:"-"})," for descending, limited to an allow-list."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsx(t,{code:`const SortSchema: <const F extends string>(
  fields: readonly [F, ...F[]],
  options?: { default?: readonly SortTerm<F>[]; max?: number },
) => z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<Sort<F>, string | undefined>>`,filename:"sort.d.ts",language:"ts"}),e.jsx(a,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(t,{code:`?sort=-total,created_at   total desc, then created_at asc
(absent)                  options.default`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(t,{code:`import { SortSchema } from '@turystack/query-dsl'

const OrderSortSchema = SortSchema(['created_at', 'total'], {
  default: [{ direction: 'desc', field: 'created_at' }],
})

OrderSortSchema.parse(undefined)
// [ { direction: 'desc', field: 'created_at' } ]
OrderSortSchema.parse('-total,created_at')
// [ { direction: 'desc', field: 'total' }, { direction: 'asc', field: 'created_at' } ]
OrderSortSchema.parse('total,total')
// [ { direction: 'asc', field: 'total' } ]

SortSchema(['name']).parse(undefined) // []

type SortDirection = 'asc' | 'desc'
type Sort<F extends string> = { direction: SortDirection; field: F }[]`,filename:"example.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"The database layer appends the primary key as the last tie-breaker; the lib does not."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(t,{code:`OrderSortSchema.parse('password')
// params: { allowed: [ 'created_at', 'total' ], code: 'sort_invalid_field' }

OrderSortSchema.parse('total,-total')
// params: { code: 'sort_conflicting_direction' }

SortSchema(['created_at', 'total'], { max: 1 }).parse('total,created_at')
// params: { code: 'sort_too_many_fields', max: 1 }

OrderSortSchema.parse('total,'.repeat(10))
// params: { code: 'sort_too_long', max: 36 } — twice '-created_at,-total'`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsx(t,{code:`import { sortToQuery } from '@turystack/query-dsl'

sortToQuery([
  { direction: 'desc', field: 'created_at' },
  { direction: 'asc', field: 'total' },
]) // '-created_at,total'`,filename:"helpers.ts",language:"ts"})]})]})}export{c as component};
