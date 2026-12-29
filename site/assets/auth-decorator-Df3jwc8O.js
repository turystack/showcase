import{j as e}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Auth"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Authentication-only decorator: validates the JWT, populates"," ",e.jsx("code",{className:"font-mono text-sm",children:"request.user"}),", and returns 401 ",e.jsx("code",{className:"font-mono text-sm",children:"access.unauthorized"})," on a missing or invalid token. The OpenAPI document declares that 401 by itself."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:"Auth(): ClassDecorator & MethodDecorator",filename:"auth.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage — Controller level"}),e.jsxs("p",{className:"text-muted-foreground",children:["Apply ",e.jsx("code",{className:"font-mono text-sm",children:"@Auth()"})," on the controller to protect all routes."]}),e.jsx(t,{code:`import { PrefixedIdSchema } from '@turystack/fields'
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
}`,filename:"organization.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage — Method level"}),e.jsxs("p",{className:"text-muted-foreground",children:["Apply ",e.jsx("code",{className:"font-mono text-sm",children:"@Auth()"})," on individual methods for controllers that mix public and private routes."]}),e.jsx(t,{code:`import { PrefixedIdSchema } from '@turystack/fields'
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
}`,filename:"organization.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The profile is published to the operation's context"}),e.jsxs("p",{className:"text-muted-foreground",children:["Once the token verifies, the guard puts the principal on the request"," ",e.jsx("em",{children:"and"})," in the context, so all code knows the actor."]}),e.jsx(t,{code:`AuthGuard verifies the JWT
      ↓
request.user     = profile        @AuthenticatedProfile() reads this
context.actor    = { id, organizationId }
context.tenantId = organizationId
      ↓
├── nestjs-logger        every log line carries actor_id
├── nestjs-database      created_by / updated_by stamped
└── nestjs-observability spans carry turystack.actor_id`,filename:"propagation",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The guard mutates the context instead of opening one: a fresh scope would sever the correlation chain from the edge."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"@turystack/nestjs-context is an optional peer — without it, auth works the same but the actor is not propagated."})]})]})}export{i as component};
