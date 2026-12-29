import{j as e}from"./index-BONnMOjz.js";import{C as s}from"./CodeBlock-Bfbn3ig9.js";import{P as t}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const a=[{description:"Zod schema to validate URL path parameters.",name:"pathParameters",required:!1,type:"ZodType"},{description:"Zod schema to validate query string parameters.",name:"query",required:!1,type:"ZodType"},{description:"Zod schema to validate the request body.",name:"body",required:!1,type:"ZodType"},{description:"Zod schema to validate request headers.",name:"headers",required:!1,type:"ZodType"}],r=[{description:"Validated and typed path parameters.",name:"pathParameters",required:!1,type:'z.infer<T["pathParameters"]>'},{description:"Validated and typed query parameters.",name:"query",required:!1,type:'z.infer<T["query"]>'},{description:"Validated and typed request body.",name:"body",required:!1,type:'z.infer<T["body"]>'},{description:"Validated headers or raw Record<string, string>.",name:"headers",required:!1,type:'z.infer<T["headers"]> | Record<string, string>'},{description:"Client IP: request.ip with trust proxy (one hop), the same value the access log writes. The last x-forwarded-for hop, never a leading entry the client forged; the socket address without the header; else null.",name:"ip",required:!0,type:"string | null"},{description:"Raw request body buffer for webhook signature verification.",name:"rawBody",required:!0,type:"Buffer"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Request"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Validates the path parameters, query, body and headers with Zod; invalid input throws a structured BadRequestException."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'

const schema = createRequestSchema({
  pathParameters?: ZodType,
  query?: ZodType,
  body?: ZodType,
  headers?: ZodType,
})

@Request(schema) request: RequestInput<typeof schema>`,filename:"request.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { z } from 'zod'

const schema = createRequestSchema({
  pathParameters: z.object({ user_id: PrefixedIdSchema('usr') }),
  body: z.object({ name: z.string(), email: z.string().email() }),
})

@Controller({ path: 'users', tag: 'Users' })
class UsersController {
  @Route({
    method: 'PUT',
    path: ':user_id',
    summary: 'Update User',
    description: 'Updates a user by ID',
    parameters: { pathParameters: schema.pathParameters, body: schema.body },
    responses: { 200: UserResponseSchema },
  })
  async update(@Request(schema) request: RequestInput<typeof schema>) {
    request.pathParameters.user_id // PrefixedId<'usr'> (validated usr_…)
    request.body.name // string (validated)
    request.body.email // string (validated email)
    request.rawBody // Buffer
  }
}`,filename:"users.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"createRequestSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["Identity helper that preserves the schema type. Use it to define request schemas so that ",e.jsx("code",{children:"RequestInput"})," can infer the correct types."]}),e.jsx(s,{code:`import { PrefixedIdSchema } from '@turystack/fields'
import { createRequestSchema } from '@turystack/nestjs-server'
import { PaginationSchema, QuerySchema } from '@turystack/query-dsl'
import { z } from 'zod'

const schema = createRequestSchema({
  pathParameters: z.object({ user_id: PrefixedIdSchema('usr') }),
  query: QuerySchema({ pagination: PaginationSchema() }),
  body: z.object({ name: z.string(), email: z.string().email() }),
})

schema.pathParameters
schema.query
schema.body`,filename:"schema.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RequestSchema"}),e.jsx(t,{props:a})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["RequestInput","<T>"]}),e.jsxs("p",{className:"mb-4 text-muted-foreground",children:["The inferred type of a validated request. Each field is typed based on the Zod schemas provided to ",e.jsx("code",{children:"createRequestSchema"}),"."]}),e.jsx(t,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it does"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Validates path parameters, query, body, and headers independently using Zod"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Throws a 400 coded validation.invalid_payload, with field-level errors"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Provides ",e.jsx("code",{children:"rawBody"})," Buffer for webhook signature verification"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Returns a fully typed object via ",e.jsxs("code",{children:["RequestInput","<T>"]})]})]})]})]})]})}export{l as component};
