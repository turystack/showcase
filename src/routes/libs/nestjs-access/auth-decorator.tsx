import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-access/auth-decorator')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Auth
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Authentication-only decorator: validates the JWT, populates{' '}
					<code className="font-mono text-sm">request.user</code>, and returns
					401 <code className="font-mono text-sm">access.unauthorized</code> on
					a missing or invalid token. The OpenAPI document declares that 401 by
					itself.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code="Auth(): ClassDecorator & MethodDecorator"
					filename="auth.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Usage — Controller level
				</h2>
				<p className="text-muted-foreground">
					Apply <code className="font-mono text-sm">@Auth()</code> on the
					controller to protect all routes.
				</p>
				<CodeBlock
					code={`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { Auth, AuthenticatedProfile } from '@turystack/nestjs-access'
import type { AccessProfile } from '@turystack/nestjs-access'
import { z } from 'zod'

const getOrganizationSchema = createRequestSchema({
  pathParameters: z.object({ organization_id: PrefixedIdSchema('org') }),
})

const createOrganizationSchema = createRequestSchema({
  body: z.object({ name: z.string() }),
})

@Controller({ path: 'organizations', tag: 'Organizations' })
@Auth()
export class OrganizationController {
  constructor(
    private readonly getOrganizationUseCase: GetOrganizationUseCase,
    private readonly createOrganizationUseCase: CreateOrganizationUseCase,
  ) {}

  @Route({ method: 'GET', path: ':organization_id', summary: 'Get Organization', description: 'Returns a organization by ID.' })
  getOrganization(@Request(getOrganizationSchema) request: RequestInput<typeof getOrganizationSchema>) {
    return this.getOrganizationUseCase.execute({ organization_id: request.pathParameters.organization_id })
  }

  @Route({ method: 'POST', summary: 'Create Organization', description: 'Creates a new organization.' })
  createOrganization(
    @AuthenticatedProfile() profile: AccessProfile,
    @Request(createOrganizationSchema) request: RequestInput<typeof createOrganizationSchema>,
  ) {
    return this.createOrganizationUseCase.execute({ ...request.body, user_id: profile.user_id })
  }
}`}
					filename="organization.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Usage — Method level
				</h2>
				<p className="text-muted-foreground">
					Apply <code className="font-mono text-sm">@Auth()</code> on individual
					methods for controllers that mix public and private routes.
				</p>
				<CodeBlock
					code={`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { Auth, AuthenticatedProfile } from '@turystack/nestjs-access'
import type { AccessProfile } from '@turystack/nestjs-access'
import { z } from 'zod'

const getPublicInfoSchema = createRequestSchema({
  pathParameters: z.object({ organization_id: PrefixedIdSchema('org') }),
})

const createOrganizationSchema = createRequestSchema({
  body: z.object({ name: z.string() }),
})

@Controller({ path: 'organizations', tag: 'Organizations' })
export class OrganizationController {
  constructor(
    private readonly getOrganizationPublicInfoUseCase: GetOrganizationPublicInfoUseCase,
    private readonly createOrganizationUseCase: CreateOrganizationUseCase,
  ) {}

  // Public — no decorator
  @Route({ method: 'GET', path: ':organization_id/public-info', summary: 'Get Public Info', description: 'Returns public organization info.' })
  getPublicInfo(@Request(getPublicInfoSchema) request: RequestInput<typeof getPublicInfoSchema>) {
    return this.getOrganizationPublicInfoUseCase.execute({
      organization_id: request.pathParameters.organization_id,
    })
  }

  // Private — requires valid JWT
  @Route({ method: 'POST', summary: 'Create Organization', description: 'Creates a new organization.' })
  @Auth()
  createOrganization(
    @AuthenticatedProfile() profile: AccessProfile,
    @Request(createOrganizationSchema) request: RequestInput<typeof createOrganizationSchema>,
  ) {
    return this.createOrganizationUseCase.execute({ ...request.body, user_id: profile.user_id })
  }
}`}
					filename="organization.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The profile is published to the operation's context
				</h2>
				<p className="text-muted-foreground">
					Once the token verifies, the guard puts the principal on the request{' '}
					<em>and</em> in the context, so all code knows the actor.
				</p>
				<CodeBlock
					code={`AuthGuard verifies the JWT
      ↓
request.user     = profile        @AuthenticatedProfile() reads this
context.actor    = { id, organizationId }
context.tenantId = organizationId
      ↓
├── nestjs-logger        every log line carries actor_id
├── nestjs-database      created_by / updated_by stamped
└── nestjs-observability spans carry turystack.actor_id`}
					filename="propagation"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The guard mutates the context instead of opening one: a fresh scope
					would sever the correlation chain from the edge.
				</p>
				<p className="text-muted-foreground text-sm">
					@turystack/nestjs-context is an optional peer — without it, auth works
					the same but the actor is not propagated.
				</p>
			</div>
		</div>
	)
}
