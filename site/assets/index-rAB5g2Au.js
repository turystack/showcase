import{j as e}from"./index-CTlDq7Xf.js";import{C as s}from"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";function o(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-access"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"JWT authentication and CASL-based access control for NestJS. Service-agnostic, with reusable decorators for auth and permissions."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"npm install @turystack/nestjs-access",label:"npm"},{code:"pnpm add @turystack/nestjs-access",label:"pnpm"},{code:"yarn add @turystack/nestjs-access",label:"yarn"},{code:"bun add @turystack/nestjs-access",label:"bun"}]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"JWT authentication with jose — no config framework assumed"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"CASL-based permission engine with organization and workspace scoping"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"@Auth() for authentication-only routes, @ACL() for auth + permission"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"@AuthenticatedProfile() to inject the authenticated user into method params"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"AccessTokenService — issue access/refresh token pairs with zero config"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Service-agnostic — no dependency on specific profile or JWT services"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Single register() — the profile resolver is a DI class, the only bridge to your project"})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick Usage"}),e.jsx(s,{code:`import { Injectable, Module } from '@nestjs/common'
import { ConfigModule } from '@turystack/nestjs-config'
import { AccessModule, type AccessPermissions, type AccessProfile, type AccessProfileResolver } from '@turystack/nestjs-access'
import { FindUserUseCase, type User } from '@/domains/user'
import { configSchema } from './config.schema'

// everything the access lib needs lives here: the permission catalog...
const PERMISSIONS: AccessPermissions = {
  user: ['create', 'read', 'update', 'delete'],
  workspace: ['manage', 'create', 'read', 'update', 'delete'],
  organization: ['manage', 'read', 'update'],
}

// ...and the resolver — the single bridge to your application.
// It reads users through their domain's use-case; the access lib ships no user model.
@Injectable()
class ProfileResolverService implements AccessProfileResolver {
  constructor(private readonly findUserUseCase: FindUserUseCase) {}

  // workspaceId = the workspace the token was minted for
  async resolveProfile(userId: string, workspaceId?: string): Promise<AccessProfile | null> {
    const user = await this.findUserUseCase.execute(userId)
    return user ? this.toProfile(user, workspaceId) : null
  }

  // maps your domain user to the shape the access lib expects
  private toProfile(user: User, workspaceId?: string): AccessProfile {
    const membership = workspaceId
      ? user.memberships.find((m) => m.workspace_id === workspaceId)
      : undefined

    return {
      user_id: user.user_id,
      organization_id: user.organization_id,
      organization_role: user.organization_role && {
        role_id: user.organization_role.role_id,
        name: user.organization_role.name,
        permission_ids: user.organization_role.permission_ids,
      },
      workspace_role: membership && {
        workspace_id: membership.workspace_id,
        role_id: membership.role.role_id,
        name: membership.role.name,
        permission_ids: membership.role.permission_ids,
      },
    }
  }
}

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    // factory form: the resolver is built through the module injector, so
    // UserModule has to be global. Use the plain object form with
    // imports: [UserModule] when it is not.
    AccessModule.register((config) => ({
      secret: config.get('ACCESS_SECRET'),
      permissions: PERMISSIONS,
      profileResolver: ProfileResolverService,
    })),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"})]})]})}export{o as component};
