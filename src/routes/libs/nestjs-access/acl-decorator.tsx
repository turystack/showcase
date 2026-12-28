import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-access/acl-decorator')({
	component: Page,
})

const params = [
	{
		description: 'Required permission, "subject:action" (e.g. "user:read").',
		name: 'permission',
		required: true,
		type: 'string',
	},
	{
		description: 'Optional: workspace/organization the route targets.',
		name: 'getContext',
		required: false,
		type: '(request: T) => AccessAclContext',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">@ACL</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Authentication + authorization in one decorator: validates the JWT
					(401 <code className="font-mono text-sm">access.unauthorized</code>),
					then checks CASL permissions (403{' '}
					<code className="font-mono text-sm">access.forbidden</code>).
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code="ACL<T = {}>(permission: string, getContext?: (request: T) => AccessAclContext): MethodDecorator"
					filename="acl.decorator.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Method level only: an @ACL on the class is never read, so the route
					skips the permission check. Use @Auth() on the class instead.
				</p>
				<p className="text-muted-foreground text-sm">
					T is the raw request shape; it defaults to{' '}
					<code className="font-mono text-sm">{'{}'}</code>, so annotate it when
					the callback destructures.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Organization-level routes
				</h2>
				<p className="text-muted-foreground">
					No context: the organization comes from the profile. Only
					organization-role grants apply; workspace grants never do here.
				</p>
				<CodeBlock
					code={`import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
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
}`}
					filename="billing.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Workspace-level routes
				</h2>
				<p className="text-muted-foreground">
					Declare the workspace from the request. Workspace grants match only
					their workspace; organization grants match any.
				</p>
				<CodeBlock
					code={`import { PrefixedIdSchema } from '@turystack/fields'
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
}`}
					filename="product.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Parameters</h2>
				<PropsTable props={params} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Permission resolution
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Abilities are the union of the organization role and the workspace
							role from the authenticated profile
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">organization:manage</code>{' '}
							grants everything in the organization, in any context
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">workspace:manage</code> in a
							workspace role grants everything within that workspace only
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">subject:manage</code> (e.g.,
							product:manage) expands to all non-manage actions for that subject
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Specific permissions (e.g.,{' '}
							<code className="font-mono text-sm">user:read</code>) grant
							exactly that action on that subject
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
