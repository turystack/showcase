import{j as e,ai as t}from"./index-Bf8pBqTW.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import{P as i}from"./PropsTable-FJozHD2d.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const r=[{description:"Class with resolveRequiredActions(profile): what blocks the person now, in the order they follow it.",name:"requiredActionsResolver",required:!1,type:"Type<AccessRequiredActionsResolver>"},{description:"No kinds: the route runs whatever is pending (profile, session, sign-out).",name:"@AllowRequiredActions()",required:!1,type:"MethodDecorator & ClassDecorator"},{description:"With kinds: runs only while every pending kind is among them. The handler wins over its controller.",name:"@AllowRequiredActions('organization_setup')",required:!1,type:"MethodDecorator & ClassDecorator"},{description:"Injects the request’s list, [] when nothing is pending — resolved once per request.",name:"@RequiredActions()",required:!1,type:"ParameterDecorator"},{description:"The same list, read outside a handler.",name:"requiredActionsOf(request)",required:!1,type:"(request) => readonly AccessRequiredAction[]"},{description:"Asks the resolver now, with no request cache: the sign-in response (a @Public() route) and the route that resolves a step, after its write.",name:"AccessRequiredActionsService.resolve(profile)",required:!1,type:"(profile) => Promise<AccessRequiredAction[]>"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Pending steps"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Required actions"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"A step the person still owes — setting up the organization, accepting new terms — blocks every authenticated route until it is resolved. The project says what is pending; the guard refuses the rest."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The resolver"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Handed the profile the profile resolver already built: answer from what that read loaded, so a request with nothing pending costs no query of its own."}),e.jsx(s,{code:`import {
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
}))`,filename:"app.module.ts",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"AuthGuard, behind @Auth() and @ACL, asks once per request. Without requiredActionsResolver nothing is resolved nor checked. A @Public() route is never refused for a pending step, even as a method of an @Auth() controller. Items without a string kind are dropped."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Routes that run while a step is pending"}),e.jsx(s,{code:`import {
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
}`,filename:"profile.controller.ts",language:"ts"}),e.jsx(i,{props:r})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The refusal"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Every other route answers RequiredActionError of @turystack/exceptions with the whole list, so the client opens the first step whatever route it hit. The check runs after authentication: a missing token is still 401."}),e.jsx(s,{code:`HTTP/1.1 403 Forbidden

{ "status_code": 403, "code": "access.required_action",
  "message": "Complete the pending steps before continuing.",
  "required_actions": [{ "kind": "accept_terms" }, { "kind": "organization_setup" }] }`,filename:"403",language:"bash"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground text-sm",children:["The wire shape of the list is"," ",e.jsx(t,{className:"text-lib underline",to:"/libs/fields/action-outcomes",children:"RequiredActionsSchema"}),"; the client reads it with"," ",e.jsx(t,{className:"text-lib underline",to:"/libs/react-i18n/action-outcome",children:"requiredActionRouteOf"}),"."]})]})]})}export{d as component};
