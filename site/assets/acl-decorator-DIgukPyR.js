import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import{P as s}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const a=[{description:'Required permission, "subject:action" (e.g. "user:read").',name:"permission",required:!0,type:"string"},{description:"Optional: workspace/organization the route targets.",name:"getContext",required:!1,type:"(request: T) => AccessAclContext"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@ACL"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Authentication + authorization in one decorator: validates the JWT (401 ",e.jsx("code",{className:"font-mono text-sm",children:"access.unauthorized"}),"), then checks CASL permissions (403"," ",e.jsx("code",{className:"font-mono text-sm",children:"access.forbidden"}),")."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:"ACL<T = {}>(permission: string, getContext?: (request: T) => AccessAclContext): MethodDecorator",filename:"acl.decorator.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Method level only: an @ACL on the class is never read, so the route skips the permission check. Use @Auth() on the class instead."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["T is the raw request shape; it defaults to"," ",e.jsx("code",{className:"font-mono text-sm",children:"{}"}),", so annotate it when the callback destructures."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Organization-level routes"}),e.jsx("p",{className:"text-muted-foreground",children:"No context: the organization comes from the profile. Only organization-role grants apply; workspace grants never do here."}),e.jsx(t,{code:`import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { ACL, AuthenticatedProfile } from '@turystack/nestjs-access'
import type { AccessProfile } from '@turystack/nestjs-access'
import { z } from 'zod'

const updateBillingSchema = createRequestSchema({
  body: z.object({ plan: z.string() }),
})

@Controller({ path: 'billing', tag: 'Billing' })
export class BillingController {
  constructor(
    private readonly getBillingUseCase: GetBillingUseCase,
    private readonly updateBillingUseCase: UpdateBillingUseCase,
  ) {}

  @Route({ method: 'GET', summary: 'Get Billing', description: 'Returns billing info.' })
  @ACL('billing:read')
  getBilling(@AuthenticatedProfile() profile: AccessProfile) {
    return this.getBillingUseCase.execute({ organization_id: profile.organization_id })
  }

  @Route({ method: 'PATCH', summary: 'Update Billing', description: 'Updates billing info.' })
  @ACL('billing:update')
  updateBilling(
    @AuthenticatedProfile() profile: AccessProfile,
    @Request(updateBillingSchema) request: RequestInput<typeof updateBillingSchema>,
  ) {
    return this.updateBillingUseCase.execute({
      ...request.body,
      organization_id: profile.organization_id,
    })
  }
}`,filename:"billing.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Workspace-level routes"}),e.jsx("p",{className:"text-muted-foreground",children:"Declare the workspace from the request. Workspace grants match only their workspace; organization grants match any."}),e.jsx(t,{code:`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { ACL } from '@turystack/nestjs-access'
import { PaginationSchema, QuerySchema } from '@turystack/query-dsl'
import { z } from 'zod'

// getContext reads the raw request, before validation — type it so the
// generic resolves; it defaults to {} and destructuring would not compile.
type WorkspaceRequest = { params: { workspace_id: string } }

const listProductsSchema = createRequestSchema({
  pathParameters: z.object({ workspace_id: PrefixedIdSchema('wks') }),
  query: QuerySchema({ pagination: PaginationSchema() }),
})

const createProductSchema = createRequestSchema({
  pathParameters: z.object({ workspace_id: PrefixedIdSchema('wks') }),
  body: z.object({ name: z.string(), price: z.number() }),
})

@Controller({ path: 'workspaces/:workspace_id/products', tag: 'Products' })
export class ProductController {
  constructor(
    private readonly listProductsUseCase: ListProductsUseCase,
    private readonly createProductUseCase: CreateProductUseCase,
  ) {}

  @Route({ method: 'GET', summary: 'List Products', description: 'Returns paginated products.' })
  @ACL<WorkspaceRequest>('product:read', ({ params }) => ({ workspace_id: params.workspace_id }))
  listProducts(@Request(listProductsSchema) request: RequestInput<typeof listProductsSchema>) {
    return this.listProductsUseCase.execute({
      query: request.query,
      workspace_id: request.pathParameters.workspace_id,
    })
  }

  @Route({ method: 'POST', summary: 'Create Product', description: 'Creates a new product.' })
  @ACL<WorkspaceRequest>('product:create', ({ params }) => ({ workspace_id: params.workspace_id }))
  createProduct(@Request(createProductSchema) request: RequestInput<typeof createProductSchema>) {
    return this.createProductUseCase.execute({
      ...request.body,
      workspace_id: request.pathParameters.workspace_id,
    })
  }
}`,filename:"product.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Parameters"}),e.jsx(s,{props:a})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Permission resolution"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Abilities are the union of the organization role and the workspace role from the authenticated profile"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"organization:manage"})," ","grants everything in the organization, in any context"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"workspace:manage"})," in a workspace role grants everything within that workspace only"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"subject:manage"})," (e.g., product:manage) expands to all non-manage actions for that subject"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Specific permissions (e.g.,"," ",e.jsx("code",{className:"font-mono text-sm",children:"user:read"}),") grant exactly that action on that subject"]})]})]})]})]})}export{l as component};
