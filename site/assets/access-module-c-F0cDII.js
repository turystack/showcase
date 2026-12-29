import{j as e,ai as o}from"./index-CTlDq7Xf.js";import{C as s}from"./CodeBlock-Bf8lfgvL.js";import{P as t}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const r=[{description:"HS256 secret used to sign and verify tokens.",name:"secret",required:!0,type:"string"},{description:"Actions per subject: { subject: ['action', …] }.",name:"permissions",required:!0,type:"Record<string, string[]>"},{description:"AccessProfileResolver class, instantiated via DI.",name:"profileResolver",required:!0,type:"Type<AccessProfileResolver>"},{description:"Modules providing the resolver's non-global deps.",name:"imports",required:!1,type:"ModuleMetadata['imports']"},{default:'"15m"',description:'Access token TTL in s, m, h or d (e.g. "30m").',name:"accessExpiresIn",required:!1,type:"string"},{default:'"7d"',description:'Refresh token TTL in s, m, h or d (e.g. "14d").',name:"refreshExpiresIn",required:!1,type:"string"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"AccessModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registers the guards, the token service, and the ACL engine — once, in the app root. Everything is injectable anywhere."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { AccessModule } from '@turystack/nestjs-access'

AccessModule.register(
  options: AccessModuleOptions | ((config: ConfigService) => AccessModuleFactoryOptions),
): DynamicModule`,filename:"access.module.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form injects the ConfigService (needs ConfigModule.register). It takes no imports: resolver deps come from global modules."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { Injectable, Module } from '@nestjs/common'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { AccessModule, type AccessPermissions, type AccessProfile, type AccessProfileResolver } from '@turystack/nestjs-access'
import { FindUserUseCase, type User } from '@/domains/user'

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

const configSchema = defineConfigSchema({ ...envSchema('ACCESS_SECRET') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    AccessModule.register((config) => ({
      secret: config.get('ACCESS_SECRET'),
      permissions: PERMISSIONS,
      profileResolver: ProfileResolverService,
    })),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Plain options form"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{className:"font-mono text-sm",children:"register"})," also takes options directly — the only form with"," ",e.jsx("code",{className:"font-mono text-sm",children:"imports"}),", for the resolver's deps."]}),e.jsx(s,{code:`@Module({
  imports: [
    AccessModule.register({
      secret: process.env.ACCESS_SECRET!,
      permissions: PERMISSIONS,
      profileResolver: ProfileResolverService,
      imports: [UserModule], // provides FindUserUseCase to the resolver
    }),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form builds the module before ConfigService exists, so resolver deps must come from global modules."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"AccessModuleOptions"}),e.jsxs("p",{className:"text-muted-foreground",children:["The resolver is your project's only bridge: an"," ",e.jsx("code",{className:"font-mono text-sm",children:"AccessProfileResolver"}),", usually a ProfileResolverService calling the user domain's use-case."]}),e.jsx(t,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The operator audience"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{className:"font-mono text-sm",children:"operator: true"})," marks the audience whose sessions act as the platform's operator — the backoffice."]}),e.jsx(s,{code:`audiences: {
  console: { clients: ['console'], permissions: 'console' },
  backoffice: { clients: ['backoffice'], permissions: 'backoffice', operator: true }, // the platform's operator
}`,filename:"app.module.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Authentication publishes who acts into the operation's context (@turystack/nestjs-context): the actor's id, organizationId, locale, the sessionId and client of the verified token, and kind: 'operator' on such an audience (absent elsewhere: a user). Every event published after carries them in its actor block, and"," ",e.jsx(o,{className:"text-lib underline",to:"/libs/nestjs-audit",children:"@turystack/nestjs-audit"})," ","records actor_kind from it — never from what the request sends."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Permissions Map"}),e.jsxs("p",{className:"text-muted-foreground",children:["The permissions map lists action names per subject. The ACL engine uses it to expand ",e.jsx("code",{className:"font-mono text-sm",children:"manage"})," ","into each action."]}),e.jsx(s,{code:`import type { AccessPermissions } from '@turystack/nestjs-access'

export const PERMISSIONS: AccessPermissions = {
  user: ['create', 'read', 'update', 'delete'],
  workspace: ['manage', 'create', 'read', 'update', 'delete'],
  organization: ['manage', 'read', 'update'],
}`,filename:"permissions.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The ACL engine combines"," ",e.jsx("code",{className:"font-mono text-sm",children:"key + action"})," to generate the permission IDs used throughout the system:"]}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"user"}),": generates"," ",e.jsx("code",{className:"font-mono text-sm",children:"user:create"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"user:read"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"user:update"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"user:delete"})]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"workspace"}),": generates"," ",e.jsx("code",{className:"font-mono text-sm",children:"workspace:manage"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"workspace:create"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"workspace:read"}),", ..."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"organization"}),": generates"," ",e.jsx("code",{className:"font-mono text-sm",children:"organization:manage"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"organization:read"}),","," ",e.jsx("code",{className:"font-mono text-sm",children:"organization:update"})]})]})]}),e.jsxs("p",{className:"text-muted-foreground",children:["These are the same IDs stored in"," ",e.jsx("code",{className:"font-mono text-sm",children:"the role permission_ids (organization_role / workspace_role)"})," ","and used in"," ",e.jsx("code",{className:"font-mono text-sm",children:"@ACL('user:read', ...)"})," ","decorators."]})]})]})}export{d as component};
