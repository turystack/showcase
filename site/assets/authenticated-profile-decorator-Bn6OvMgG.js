import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@AuthenticatedProfile"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Parameter decorator that injects the authenticated profile from"," ",e.jsx("code",{className:"font-mono text-sm",children:"request.user"}),". Requires"," ",e.jsx("code",{className:"font-mono text-sm",children:"@Auth()"})," or"," ",e.jsx("code",{className:"font-mono text-sm",children:"@ACL()"})," on the route."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:"AuthenticatedProfile(): ParameterDecorator",filename:"authenticated-profile.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { PrefixedIdSchema } from '@turystack/fields'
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
}`,filename:"organization.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"AccessProfile type"}),e.jsx(t,{code:`type AccessProfile = {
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
`,filename:"access.types.d.ts",language:"ts"})]})]})}export{i as component};
