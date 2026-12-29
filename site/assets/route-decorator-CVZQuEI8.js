import{j as e}from"./index-F7w5fGnK.js";import{C as s}from"./CodeBlock-D9zHDkNF.js";import{P as t}from"./PropsTable-bDDYiRSb.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const a=[{description:"HTTP method for the route.",name:"method",required:!0,type:"'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'"},{description:"Route path appended to the controller prefix.",name:"path",required:!1,type:"string"},{description:"Swagger operation summary.",name:"summary",required:!0,type:"string"},{description:"Swagger operation description.",name:"description",required:!0,type:"string"},{description:"API version number.",name:"version",required:!1,type:"number (default 1)"},{description:"Request validation schemas (RouteParameters).",name:"parameters",required:!1,type:"RouteParameters"},{description:"Response schemas by HTTP status code (RouteResponses).",name:"responses",required:!1,type:"RouteResponses"}],r=[{description:"Zod schema for URL path parameters.",name:"pathParameters",required:!1,type:"ZodObject"},{description:"Zod schema for query string. Supports intersections.",name:"query",required:!1,type:"ZodObject | ZodIntersection"},{description:"Zod schema for the request body.",name:"body",required:!1,type:"ZodSchema"},{description:"Zod schema for request headers.",name:"headers",required:!1,type:"ZodObject"}],o=[{description:"Success response schema.",name:"200",required:!1,type:"ZodSchema"},{description:"Created response schema.",name:"201",required:!1,type:"ZodSchema"},{description:"No Content response.",name:"204",required:!1,type:"{ description: string }"},{description:"Exception classes it may return; OpenAPI derives from them.",name:"exceptions",required:!1,type:"RouteExceptionClass[]"}],n=[{description:"401, 403 and the pending step, when the app has one.",name:"@ACL",required:!1,type:"'permission'"},{description:"401 alone, when beside @Public().",name:"@Auth",required:!1,type:"'session'"},{description:"Neither: no guard runs, no token is read.",name:"@Public",required:!1,type:"'public'"}];function p(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Route"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Method decorator that merges HTTP method, Swagger docs, and Zod validation into one declaration."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { Route, type RouteParameters, type RouteResponses } from '@turystack/nestjs-server'

@Route(options: {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path?: string
  summary: string
  description: string
  version?: number
  parameters?: RouteParameters
  responses?: RouteResponses
})`,filename:"route.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { z } from 'zod'

import { exceptions } from './exceptions'

const UserResponse = z.object({
  user_id: PrefixedIdSchema('usr'),
  name: z.string(),
})

const schema = createRequestSchema({
  pathParameters: z.object({ user_id: PrefixedIdSchema('usr') }),
  body: z.object({ name: z.string() }),
})

@Controller({ path: 'users', tag: 'Users' })
class UsersController {
  @Route({
    method: 'PUT',
    path: ':user_id',
    summary: 'Update User',
    description: 'Updates a user by ID',
    parameters: { pathParameters: schema.pathParameters, body: schema.body },
    responses: {
      200: UserResponse,
      exceptions: [exceptions.user.notFound],
    },
  })
  async update(@Request(schema) request: RequestInput<typeof schema>) {
    // request.pathParameters.user_id is a validated usr_… id
    // request.body.name is a validated string
  }
}`,filename:"users.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Custom methods — actions use ::verb"}),e.jsxs("p",{className:"text-muted-foreground",children:["A business action is a custom method, always POST. Write"," ",e.jsx("code",{children:"::verb"}),"; the decorator escapes it for Express 5. The URL keeps one colon."]}),e.jsx(s,{code:`import { exceptions } from './exceptions'

@Route({
  method: 'POST',
  path: ':invoice_id::pay',   // matches POST /invoices/inv_00VcSw3dLl22WLbtStzBfjYI:pay
  summary: 'Pay Invoice',
  description: 'Pays an invoice.',
  parameters: { pathParameters: schema.pathParameters },
  responses: { 200: InvoiceResponse, exceptions: [exceptions.invoice.notFound] },
})
async pay(@Request(schema) request: RequestInput<typeof schema>) {}

@Route({
  method: 'POST',
  path: 'reports::generate',   // collection-level: POST /invoices/reports:generate
  summary: 'Generate Report',
  description: 'Generates a report.',
})
async generate() {}`,filename:"invoices.controller.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Never ",e.jsx("code",{children:"path: ':invoice_id/pay'"})," — a verb is not a path segment; segments are resources and relationships"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["A ",e.jsx("code",{children:"::verb"})," on anything other than POST throws at boot: [Route] custom method path ':invoice_id::pay' requires method POST"]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RouteOptions"}),e.jsx(t,{props:a})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RouteParameters"}),e.jsxs("p",{className:"mb-4 text-muted-foreground",children:["Zod schemas for request validation, passed via the"," ",e.jsx("code",{children:"parameters"})," option."]}),e.jsx(t,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RouteResponses"}),e.jsxs("p",{className:"mb-4 text-muted-foreground",children:["Response schemas keyed by status, via the ",e.jsx("code",{children:"responses"})," ","option. Default 400 and 500 responses are always included."]}),e.jsxs("p",{className:"mb-4 text-muted-foreground text-sm",children:["A failed schema answers 400 with code"," ",e.jsx("code",{children:"validation.invalid_payload"})," and ",e.jsx("code",{children:"errors[]"}),", each with the issue's stable code."]}),e.jsx(t,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"401 and 403"}),e.jsxs("p",{className:"mb-4 text-muted-foreground",children:["Never listed on the route: both derive from its access decorators, with ",e.jsx("code",{children:"security"}),"."]}),e.jsx(t,{props:n}),e.jsxs("p",{className:"text-muted-foreground",children:["The contract derives the same from the audiences"," ",e.jsx("code",{children:"AccessModule"})," receives."]}),e.jsx(s,{code:`import { AUDIENCE_ACCESS } from '@acme/iam'
import { defineContract, defineRoute } from '@turystack/nestjs-server/contract'

export const contract = defineContract({
  access: AUDIENCE_ACCESS, // what AccessModule.register({ audiences }) receives
  routes: [...orderRoutes, ...sessionRoutes],
  title: 'Acme',
})

// Only a route unlike its audience says so: @Public() on the console.
defineRoute({ access: 'public', audience: 'console', path: 'session:sign-out', /* … */ })`,filename:"contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it does"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Applies the correct HTTP method decorator (@Get, @Post, etc.)"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Generates @ApiParam, @ApiQuery, @ApiHeader, @ApiBody, and @ApiResponse from Zod schemas"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Sets @ApiOperation with summary and description"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Adds default 400 and 500 error response schemas"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Applies URI versioning (default v1)"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Optional sign-in"}),e.jsx("p",{className:"text-muted-foreground",children:"A route under @OptionalAuth() publishes x-access: optional and a security that admits no credential. The contract declares it too."}),e.jsx(s,{code:`defineRoute({
  audience: 'member',
  method: 'GET',
  operationId: 'getEvent',
  optionalAuth: true,
  path: 'events/{event_id}',
  // …
})`,filename:"event.controller.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Extending the document"}),e.jsx("p",{className:"text-muted-foreground",children:"document has the last word on each audience’s OpenAPI document, for what the routes cannot say."}),e.jsx(s,{code:`defineContract({
  document: (document, audience) =>
    audience === 'console' ? { ...document, 'x-topics': TOPICS } : document,
  routes,
  title: 'Acme',
})`,filename:"contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Closed action impacts"}),e.jsx("p",{className:"text-muted-foreground",children:"defineActionImpact closes the kinds an action reaches and gives every notice a stable code."}),e.jsx(s,{code:`export const actionImpact = defineActionImpact({
  kinds: ['invoice', 'membership'],
  notices: {
    getOrderImpact: { cancel: { notice: 'order.cancel_without_refund' } },
  },
})

defineContract({ routes: routes.map(actionImpact.route), title: 'Acme' })
// a controller answers with actionImpact.answer`,filename:"action-impact.ts",language:"ts"})]})]})}export{p as component};
