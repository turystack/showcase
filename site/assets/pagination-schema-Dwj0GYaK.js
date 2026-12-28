import{j as e}from"./index-BGY4iCel.js";import{C as a}from"./CodeBlock-CHiW7IQ8.js";import{P as i}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const t=[{default:"10",description:"limit when the client sends none",name:"defaultLimit",type:"number"},{default:"100",description:"Largest limit the endpoint serves",name:"maxLimit",type:"number"}],o=[{description:"page or cursor, never both; starts in page mode",name:"PaginationSchema",type:"PagePagination | Required<CursorPagination>"},{description:"page and limit only",name:"PagePaginationSchema",type:"PagePagination"},{description:"First page has no cursor (DynamoDB, worker scans)",name:"CursorPaginationSchema",type:"CursorPagination"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Pagination"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Three factories with per-endpoint limits. Each reads several params and returns one object discriminated on ",e.jsx("code",{children:"mode"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Factories"}),e.jsx(i,{props:o}),e.jsx(a,{code:`const PaginationSchema: (options?: PaginationOptions) => z.ZodPipe<z.ZodObject<{ … }>, …>
const PagePaginationSchema: (options?: PaginationOptions) => z.ZodPipe<z.ZodObject<{ … }>, …>
const CursorPaginationSchema: (options?: PaginationOptions) => z.ZodPipe<z.ZodObject<{ … }>, …>

type PaginationOptions = { defaultLimit?: number; maxLimit?: number }`,filename:"pagination.d.ts",language:"ts"}),e.jsx(i,{props:t})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?page=2&limit=25           page mode; trimmed, then digits only
?page=%20                  blank is absent: the default applies
?next_cursor=abc           cursor mode, page after the cursor
?previous_cursor=abc       cursor mode, page before the cursor
(absent)                   page 1, defaultLimit`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import {
  CursorPaginationSchema,
  PagePaginationSchema,
  PaginationSchema,
} from '@turystack/query-dsl'

const pagination = PaginationSchema()

pagination.parse({})                                // { limit: 10, mode: 'page', page: 1 }
pagination.parse({ page: '2', limit: '25' })        // { limit: 25, mode: 'page', page: 2 }
pagination.parse({ next_cursor: 'abc' })
// { limit: 10, mode: 'cursor', cursor: { direction: 'next', value: 'abc' } }
pagination.parse({ previous_cursor: 'abc', limit: '20' })
// { limit: 20, mode: 'cursor', cursor: { direction: 'previous', value: 'abc' } }
pagination.parse({ next_cursor: '' })               // { limit: 10, mode: 'page', page: 1 }

CursorPaginationSchema().parse({})                  // { limit: 10, mode: 'cursor' }
PagePaginationSchema({ maxLimit: 50 }).parse({ page: '3' })
// { limit: 10, mode: 'page', page: 3 }`,filename:"example.ts",language:"ts"}),e.jsx(a,{code:`type PagePagination = { mode: 'page'; page: number; limit: number }

type CursorPagination = {
  mode: 'cursor'
  limit: number
  cursor?: { direction: 'next' | 'previous'; value: string }
}`,filename:"pagination.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`pagination.parse({ page: '2', next_cursor: 'abc' })
// path: [ 'page' ], params: { code: 'pagination_mixed_modes' }

pagination.parse({ next_cursor: 'a', previous_cursor: 'b' })
// path: [ 'previous_cursor' ], params: { code: 'pagination_conflicting_cursors' }

pagination.parse({ next_cursor: 'a'.repeat(4097) })
// path: [ 'next_cursor' ], params: { code: 'pagination_cursor_too_long', max: 4096 }

pagination.parse({ limit: '9'.repeat(33) })
// path: [ 'limit' ], params: { code: 'pagination_integer_too_long', max: 32 }

pagination.parse({ page: '1e3' })   // also '0x10', '2.5', '-1', 2.5
// path: [ 'page' ], params: { code: 'pagination_integer_invalid' }

// native Zod issues on limit / page:
pagination.parse({ limit: '500' })  // { code: 'too_big', path: [ 'limit' ] }
pagination.parse({ limit: '0' })    // { code: 'too_small', path: [ 'limit' ] }

PaginationSchema({ defaultLimit: 0 })
// throws Error: Pagination: defaultLimit (0) must be between 1 and maxLimit (100)`,filename:"errors.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"page"})," is capped at"," ",e.jsx("code",{children:"floor(MAX_SAFE_INTEGER / maxLimit)"}),": 90071992547409 with the default limits. Cursors stay untrimmed, as sent."]}),e.jsxs("p",{className:"text-muted-foreground",children:["Both caps are exported: ",e.jsx("code",{children:"maxIntegerParameterLength"})," (32) and ",e.jsx("code",{children:"maxCursorLength"})," (4096), which nestjs-database's"," ",e.jsx("code",{children:"findPage"})," never exceeds."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Response envelope"}),e.jsx(a,{code:`import { PaginatedResponseSchema } from '@turystack/query-dsl'
import z from 'zod'

const OrderListSchema = PaginatedResponseSchema(z.object({ order_id: z.string() }))

OrderListSchema.parse({
  data: [{ order_id: 'o1' }],
  meta: { mode: 'page', page: 1, limit: 10, total_items: 1, total_pages: 1 },
})
// { data: [ { order_id: 'o1' } ], meta: { limit: 10, page: 1, total_items: 1, total_pages: 1, mode: 'page' } }

OrderListSchema.parse({
  data: [{ order_id: 'o1' }],
  meta: { mode: 'cursor', limit: 10, next_cursor: 'b2', previous_cursor: 'a1' },
})
// { data: [ { order_id: 'o1' } ], meta: { has_more: false, limit: 10, next_cursor: 'b2', previous_cursor: 'a1', mode: 'cursor' } }`,filename:"response.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Single-mode envelopes: ",e.jsx("code",{children:"PagePaginatedResponseSchema"})," and"," ",e.jsx("code",{children:"CursorPaginatedResponseSchema"}),", plus their meta schemas."]})]})]})}export{c as component};
