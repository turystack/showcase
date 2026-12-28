import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/nestjs-access/authenticated-profile-decorator',
)({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@AuthenticatedProfile
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Parameter decorator that injects the authenticated profile from{' '}
					<code className="font-mono text-sm">request.user</code>. Requires{' '}
					<code className="font-mono text-sm">@Auth()</code> or{' '}
					<code className="font-mono text-sm">@ACL()</code> on the route.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code="AuthenticatedProfile(): ParameterDecorator"
					filename="authenticated-profile.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { Auth, ACL, AuthenticatedProfile } from '@turystack/nestjs-access'
import type { AccessProfile } from '@turystack/nestjs-access'
import { z } from 'zod'

type OrganizationRequest = { params: { organization_id: string } }

const createOrganizationSchema = createRequestSchema({
  body: z.object({ name: z.string() }),
})

const updateOrganizationSchema = createRequestSchema({
  pathParameters: z.object({ organization_id: PrefixedIdSchema('org') }),
  body: z.object({ name: z.string().optional() }),
})

@Controller({ path: 'organizations', tag: 'Organizations' })
export class OrganizationController {
  constructor(
    private readonly createOrganizationUseCase: CreateOrganizationUseCase,
    private readonly updateOrganizationUseCase: UpdateOrganizationUseCase,
  ) {}

  // With @Auth() — access the profile for business logic
  @Route({ method: 'POST', summary: 'Create Organization', description: 'Creates a new organization.' })
  @Auth()
  createOrganization(
    @AuthenticatedProfile() profile: AccessProfile,
    @Request(createOrganizationSchema) request: RequestInput<typeof createOrganizationSchema>,
  ) {
    return this.createOrganizationUseCase.execute({ ...request.body, user_id: profile.user_id })
  }

  // With @ACL() — combine permission check + profile access
  @Route({ method: 'PATCH', path: ':organization_id', summary: 'Update Organization', description: 'Updates a organization.' })
  @ACL<OrganizationRequest>('organization:update', ({ params }) => ({
    organization_id: params.organization_id,
  }))
  updateOrganization(
    @AuthenticatedProfile() profile: AccessProfile,
    @Request(updateOrganizationSchema) request: RequestInput<typeof updateOrganizationSchema>,
  ) {
    return this.updateOrganizationUseCase.execute({
      ...request.body,
      organization_id: request.pathParameters.organization_id,
      user_id: profile.user_id,
    })
  }
}`}
					filename="organization.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AccessProfile type
				</h2>
				<CodeBlock
					code={`type AccessProfile = {
  user_id: string
  organization_id: string | null // null: acting for no organization
  organization_role?: AccessRole // role in the organization as a whole
  workspace_role?: AccessWorkspaceRole // role in the workspace the token was minted for
  permission_ids?: string[] // the person's own grants, in no role
}

type AccessRole = {
  role_id: string
  name: string
  permission_ids: string[]
}

type AccessWorkspaceRole = AccessRole & { workspace_id: string }
`}
					filename="access.types.d.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
