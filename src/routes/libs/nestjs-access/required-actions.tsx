import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-access/required-actions')({
	component: Page,
})

const declarations = [
	{
		description:
			'Class with resolveRequiredActions(profile): what blocks the person now, in the order they follow it.',
		name: 'requiredActionsResolver',
		required: false,
		type: 'Type<AccessRequiredActionsResolver>',
	},
	{
		description:
			'No kinds: the route runs whatever is pending (profile, session, sign-out).',
		name: '@AllowRequiredActions()',
		required: false,
		type: 'MethodDecorator & ClassDecorator',
	},
	{
		description:
			'With kinds: runs only while every pending kind is among them. The handler wins over its controller.',
		name: "@AllowRequiredActions('organization_setup')",
		required: false,
		type: 'MethodDecorator & ClassDecorator',
	},
	{
		description:
			'Injects the request’s list, [] when nothing is pending — resolved once per request.',
		name: '@RequiredActions()',
		required: false,
		type: 'ParameterDecorator',
	},
	{
		description: 'The same list, read outside a handler.',
		name: 'requiredActionsOf(request)',
		required: false,
		type: '(request) => readonly AccessRequiredAction[]',
	},
	{
		description:
			'Asks the resolver now, with no request cache: the sign-in response (a @Public() route) and the route that resolves a step, after its write.',
		name: 'AccessRequiredActionsService.resolve(profile)',
		required: false,
		type: '(profile) => Promise<AccessRequiredAction[]>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Pending steps</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Required actions
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					A step the person still owes — setting up the organization, accepting
					new terms — blocks every authenticated route until it is resolved. The
					project says what is pending; the guard refuses the rest.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The resolver</h2>
				<p className="max-w-3xl text-muted-foreground">
					Handed the profile the profile resolver already built: answer from
					what that read loaded, so a request with nothing pending costs no
					query of its own.
				</p>
				<CodeBlock
					code={`import {
  AccessModule,
  type AccessProfile,
  type AccessRequiredAction,
  type AccessRequiredActionsResolver,
} from '@turystack/nestjs-access'

@Injectable()
class RequiredActionsResolverService implements AccessRequiredActionsResolver {
  async resolveRequiredActions(profile: AccessProfile): Promise<AccessRequiredAction[]> {
    const pending: AccessRequiredAction[] = []

    if (!(profile as ConsoleProfile).accepted_terms) pending.push({ kind: 'accept_terms' })
    if (profile.organization_id === null) pending.push({ kind: 'organization_setup' })

    return pending // in the order the person follows them
  }
}

AccessModule.register((config) => ({
  secret: config.get('ACCESS_SECRET'),
  permissions: PERMISSIONS,
  profileResolver: ProfileResolverService,
  requiredActionsResolver: RequiredActionsResolverService,
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					AuthGuard, behind @Auth() and @ACL, asks once per request. Without
					requiredActionsResolver nothing is resolved nor checked. A @Public()
					route is never refused for a pending step, even as a method of an
					@Auth() controller. Items without a string kind are dropped.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Routes that run while a step is pending
				</h2>
				<CodeBlock
					code={`import {
  ACL,
  AllowRequiredActions,
  AuthenticatedProfile,
  RequiredActions,
  type AccessProfile,
  type AccessRequiredAction,
} from '@turystack/nestjs-access'

@Controller({ path: 'profile', prefix: 'console' })
class ProfileController {
  @AllowRequiredActions()
  @ACL('console:profile.read')
  @Route({ method: 'GET', path: '' })
  getProfile(
    @AuthenticatedProfile() profile: AccessProfile,
    @RequiredActions() requiredActions: readonly AccessRequiredAction[],
  ) {
    return this.getProfileUseCase.execute({ user_id: profile.user_id, required_actions: requiredActions })
  }
}

@Controller({ path: 'organizations', prefix: 'console' })
class OrganizationController {
  // refused too while accept_terms is pending: the person follows the resolver's order
  @AllowRequiredActions('organization_setup')
  @ACL('console:organization.create')
  @Route({ method: 'POST', path: '' })
  async createOrganization(@AuthenticatedProfile() profile: AccessProfile, @Body() body: CreateOrganizationBody) {
    const organization = await this.createOrganizationUseCase.execute({ ...body, user_id: profile.user_id })
    const signedIn = await this.profileResolver.resolveProfile(profile.user_id)

    // read again: @RequiredActions() still holds the step this write resolved;
    // the organization inline (CTL-19), the key only while a step is pending
    const pending = await this.requiredActions.resolve(signedIn ?? profile)

    return { ...organization, ...(pending.length > 0 ? { required_actions: pending } : {}) }
  }
}

// sign-in is @Public(): no guard resolved anything, so the orchestrator asks
class CompleteSignInOrchestrator {
  constructor(private readonly requiredActions: AccessRequiredActionsService) {}

  async execute(input: CompleteSignInInput) {
    const profile = await this.profileResolver.resolveProfile(input.user_id)

    const pending = await this.requiredActions.resolve(profile)

    return { next_action: …, ...(pending.length > 0 ? { required_actions: pending } : {}) }
  }
}`}
					filename="profile.controller.ts"
					language="ts"
				/>
				<PropsTable props={declarations} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The refusal</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every other route answers RequiredActionError of @turystack/exceptions
					with the whole list, so the client opens the first step whatever route
					it hit. The check runs after authentication: a missing token is still
					401.
				</p>
				<CodeBlock
					code={`HTTP/1.1 403 Forbidden

{ "status_code": 403, "code": "access.required_action",
  "message": "Complete the pending steps before continuing.",
  "required_actions": [{ "kind": "accept_terms" }, { "kind": "organization_setup" }] }`}
					filename="403"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The wire shape of the list is{' '}
					<Link
						className="text-lib underline"
						to="/libs/fields/action-outcomes"
					>
						RequiredActionsSchema
					</Link>
					; the client reads it with{' '}
					<Link
						className="text-lib underline"
						to="/libs/react-i18n/action-outcome"
					>
						requiredActionRouteOf
					</Link>
					.
				</p>
			</section>
		</div>
	)
}
