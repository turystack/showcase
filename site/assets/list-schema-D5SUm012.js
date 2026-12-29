import{j as e}from"./index-DLPMOQAV.js";import{C as s}from"./CodeBlock-CsJ9h26p.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"ListSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["An allow-listed, comma-separated filter: include, exclude with"," ",e.jsx("code",{children:"!"}),", or test presence. Trimmed and deduped."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`const ListSchema: <const T extends string>(
  values: readonly [T, ...T[]],
) => z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<List<T> | undefined, string | undefined>>`,filename:"list.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(s,{code:`?status=pending,paid        any of these
?status=!cancelled,pending  none of these (! prefixes the whole list)
?status=empty               column IS NULL
?status=present             column IS NOT NULL`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(s,{code:`import { ListSchema } from '@turystack/query-dsl'

const StatusSchema = ListSchema(['pending', 'paid', 'cancelled'])

StatusSchema.parse('pending,paid')         // { operator: 'in', values: [ 'pending', 'paid' ] }
StatusSchema.parse(' paid, paid ,pending') // { operator: 'in', values: [ 'paid', 'pending' ] }
StatusSchema.parse('!cancelled')           // { operator: 'not_in', values: [ 'cancelled' ] }
StatusSchema.parse('!cancelled,pending')   // { operator: 'not_in', values: [ 'cancelled', 'pending' ] }
StatusSchema.parse('empty')                // { operator: 'empty' }
StatusSchema.parse('present')              // { operator: 'present' }
StatusSchema.parse(',,')                   // undefined
StatusSchema.parse(undefined)              // undefined`,filename:"example.ts",language:"ts"}),e.jsx(s,{code:`type List<T extends string> =
  | { operator: 'in'; values: T[] }     // never empty, no duplicates
  | { operator: 'not_in'; values: T[] }
  | { operator: 'empty' }
  | { operator: 'present' }`,filename:"list.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(s,{code:`StatusSchema.parse('refunded')
StatusSchema.parse('paid,!cancelled')
StatusSchema.parse('empty,paid')
// params: { allowed: [ 'pending', 'paid', 'cancelled' ], code: 'list_invalid_value' }

StatusSchema.parse('paid,'.repeat(20))
// params: { code: 'list_too_long', max: 46 } — twice '!pending,paid,cancelled'

ListSchema(['empty'])
// throws Error: ListSchema: "empty" cannot be an allowed value — it is reserved,
//   starts with a prefix (!), holds a comma, or is blank`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsx(s,{code:`import { listToQuery, queryToList } from '@turystack/query-dsl'

queryToList('!a, b,a') // { operator: 'not_in', values: [ 'a', 'b' ] }
queryToList(',!a')     // undefined
queryToList(null)      // undefined

listToQuery({ operator: 'not_in', values: ['cancelled'] }) // '!cancelled'
listToQuery({ operator: 'empty' })                         // 'empty'`,filename:"helpers.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"queryToList"})," parses without an allow-list;"," ",e.jsx("code",{children:"listToQuery"})," also writes ",e.jsx("code",{children:"Ids"}),"."]})]})]})}export{l as component};
