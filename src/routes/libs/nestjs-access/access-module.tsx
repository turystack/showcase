import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-access/access-module')({
	component: Page,
})

const moduleOptions = [
	{
		description: 'HS256 secret used to sign and verify tokens.',
		name: 'secret',
		required: true,
		type: 'string',
	},
	{
		description: "Actions per subject: { subject: ['action', …] }.",
		name: 'permissions',
		required: true,
		type: 'Record<string, string[]>',
	},
	{
		description: 'AccessProfileResolver class, instantiated via DI.',
		name: 'profileResolver',
		required: true,
		type: 'Type<AccessProfileResolver>',
	},
	{
		description: "Modules providing the resolver's non-global deps.",
		name: 'imports',
		required: false,
		type: "ModuleMetadata['imports']",
	},
	{
		default: '"15m"',
		description: 'Access token TTL in s, m, h or d (e.g. "30m").',
		name: 'accessExpiresIn',
		required: false,
		type: 'string',
	},
	{
		default: '"7d"',
		description: 'Refresh token TTL in s, m, h or d (e.g. "14d").',
		name: 'refreshExpiresIn',
		required: false,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					AccessModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers the guards, the token service, and the ACL engine — once, in
					the app root. Everything is injectable anywhere.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { AccessModule } from '@turystack/nestjs-access'

AccessModule.register(
  options: AccessModuleOptions | ((config: ConfigService) => AccessModuleFactoryOptions),
): DynamicModule`}
					filename="access.module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form injects the ConfigService (needs
					ConfigModule.register). It takes no imports: resolver deps come from
					global modules.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Injectable, Module } from '@nestjs/common'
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
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Plain options form
				</h2>
				<p className="text-muted-foreground">
					<code className="font-mono text-sm">register</code> also takes options
					directly — the only form with{' '}
					<code className="font-mono text-sm">imports</code>, for the resolver's
					deps.
				</p>
				<CodeBlock
					code={`@Module({
  imports: [
    AccessModule.register({
      secret: process.env.ACCESS_SECRET!,
      permissions: PERMISSIONS,
      profileResolver: ProfileResolverService,
      imports: [UserModule], // provides FindUserUseCase to the resolver
    }),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form builds the module before ConfigService exists, so
					resolver deps must come from global modules.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AccessModuleOptions
				</h2>
				<p className="text-muted-foreground">
					The resolver is your project's only bridge: an{' '}
					<code className="font-mono text-sm">AccessProfileResolver</code>,
					usually a ProfileResolverService calling the user domain's use-case.
				</p>
				<PropsTable props={moduleOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The operator audience
				</h2>
				<p className="text-muted-foreground">
					<code className="font-mono text-sm">operator: true</code> marks the
					audience whose sessions act as the platform's operator — the
					backoffice.
				</p>
				<CodeBlock
					code={`audiences: {
  console: { clients: ['console'], permissions: 'console' },
  backoffice: { clients: ['backoffice'], permissions: 'backoffice', operator: true }, // the platform's operator
}`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Authentication publishes who acts into the operation's context
					(@turystack/nestjs-context): the actor's id, organizationId, locale,
					the sessionId and client of the verified token, and kind: 'operator'
					on such an audience (absent elsewhere: a user). Every event published
					after carries them in its actor block, and{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-audit"
					>
						@turystack/nestjs-audit
					</Link>{' '}
					records actor_kind from it — never from what the request sends.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Permissions Map</h2>
				<p className="text-muted-foreground">
					The permissions map lists action names per subject. The ACL engine
					uses it to expand <code className="font-mono text-sm">manage</code>{' '}
					into each action.
				</p>
				<CodeBlock
					code={`import type { AccessPermissions } from '@turystack/nestjs-access'

export const PERMISSIONS: AccessPermissions = {
  user: ['create', 'read', 'update', 'delete'],
  workspace: ['manage', 'create', 'read', 'update', 'delete'],
  organization: ['manage', 'read', 'update'],
}`}
					filename="permissions.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The ACL engine combines{' '}
					<code className="font-mono text-sm">key + action</code> to generate
					the permission IDs used throughout the system:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">user</code>: generates{' '}
							<code className="font-mono text-sm">user:create</code>,{' '}
							<code className="font-mono text-sm">user:read</code>,{' '}
							<code className="font-mono text-sm">user:update</code>,{' '}
							<code className="font-mono text-sm">user:delete</code>
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">workspace</code>: generates{' '}
							<code className="font-mono text-sm">workspace:manage</code>,{' '}
							<code className="font-mono text-sm">workspace:create</code>,{' '}
							<code className="font-mono text-sm">workspace:read</code>, ...
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">organization</code>: generates{' '}
							<code className="font-mono text-sm">organization:manage</code>,{' '}
							<code className="font-mono text-sm">organization:read</code>,{' '}
							<code className="font-mono text-sm">organization:update</code>
						</span>
					</li>
				</ul>
				<p className="text-muted-foreground">
					These are the same IDs stored in{' '}
					<code className="font-mono text-sm">
						the role permission_ids (organization_role / workspace_role)
					</code>{' '}
					and used in{' '}
					<code className="font-mono text-sm">@ACL('user:read', ...)</code>{' '}
					decorators.
				</p>
			</div>
		</div>
	)
}
