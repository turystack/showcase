import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-access/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-access
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					JWT authentication and CASL-based access control for NestJS.
					Service-agnostic, with reusable decorators for auth and permissions.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-access',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-access',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-access',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-access',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							JWT authentication with jose — no config framework assumed
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							CASL-based permission engine with organization and workspace
							scoping
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							@Auth() for authentication-only routes, @ACL() for auth +
							permission
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							@AuthenticatedProfile() to inject the authenticated user into
							method params
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							AccessTokenService — issue access/refresh token pairs with zero
							config
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Service-agnostic — no dependency on specific profile or JWT
							services
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Single register() — the profile resolver is a DI class, the only
							bridge to your project
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { Injectable, Module } from '@nestjs/common'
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
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
