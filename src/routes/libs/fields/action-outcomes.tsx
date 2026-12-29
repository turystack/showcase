import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/fields/action-outcomes')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Action outcomes
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What an action answers when the answer is not the record it changed: a
					step still owed, the next step, a code sent, work deferred, a caveat.
					One shape each, so the client reads them with one helper — and every
					shape a named model in the OpenAPI document (
					<code>.meta({'{ id }'})</code>
					), so the generated client types the flow by it.
				</p>
				<p className="mt-3 text-muted-foreground text-sm">
					What an action reaches before it runs is{' '}
					<Link
						className="text-lib underline"
						to="/libs/fields/collections"
					>
						ActionImpactSchema
					</Link>
					; the client side of these shapes is{' '}
					<Link
						className="text-lib underline"
						to="/libs/react-i18n/action-outcome"
					>
						react-i18n's action outcome
					</Link>
					.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					RequiredActionsSchema
				</h2>
				<p className="text-muted-foreground">
					The steps a person owes before using the product, a closed set of
					kinds the product declares. The profile read and the sign-in answer
					carry it, and so does the <code>403 access.required_action</code> any
					route answers while one is pending. The first item is the one to open.
					Each kind is a named model of the entity that owns it; the key is
					there only while a step is pending, never as an empty list.
				</p>
				<CodeBlock
					code={`import { RequiredActionSchema, RequiredActionsSchema } from '@turystack/fields'

const organizationSetup = RequiredActionSchema('organization_setup', {
  id: 'OrganizationSetupRequiredAction',
})
const acceptTerms = RequiredActionSchema('accept_terms', {
  id: 'TermAcceptTermsRequiredAction',
  shape: { terms_version: z.string() },        // the fields this kind needs
})
const accountRequiredActions = RequiredActionsSchema([organizationSetup, acceptTerms], {
  id: 'AccountRequiredActions',
  itemId: 'AccountRequiredAction',             // the union of the kinds
})

const profileResponse = userSchema.pick({ user_id: true }).extend({
  required_actions: accountRequiredActions.optional(),   // absent when nothing is pending
})

// [{ kind: 'accept_terms', terms_version: '2026-12' }, { kind: 'organization_setup' }]
// []                         → empty_list: leave the key out
// a kind listed twice        → duplicate_item at required_actions[1].kind
// RequiredActionSchema('organizationSetup', { id })  → throws: snake_case kinds
// a step with no id          → throws: the document needs its name`}
					filename="profile.controller.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">NextActionSchema</h2>
				<p className="text-muted-foreground">
					The next step of a flow, discriminated by <code>type</code>, built
					from exactly the steps the route can reach — never a union of every
					step. It replaces a <code>redirect_to</code> each endpoint spells its
					own way, and it is absent when the flow ends, never <code>null</code>.
				</p>
				<CodeBlock
					code={`import {
  ChallengeNextActionSchema,
  ExternalLinkNextActionSchema,
  NextActionSchema,
  NextActionVariantSchema,
  RedirectNextActionSchema,
} from '@turystack/fields'

// one step: the step itself — here a path of the app, named for its flow, since the
// OAuth sign-in's RedirectNextAction (with the callbacks) may share the document
const settingsResponse = z.object({
  next_action: NextActionSchema([RedirectNextActionSchema({ id: 'SettingsRedirectNextAction' })]),
})

// the steps this route reaches: a named union
const connectResponse = sellerResponse.extend({
  next_action: NextActionSchema([RedirectNextActionSchema(), ExternalLinkNextActionSchema()], {
    id: 'SellerConnectNextAction',
  }).optional(),
})

// an entity's own step, with its own name (SCH-5)
const shipmentInspectionRequired = NextActionVariantSchema(
  'inspection_required',
  { inspection_id: PrefixedIdSchema('ins') },
  { id: 'ShipmentInspectionRequiredNextAction' },
)

{ type: 'redirect', url: '/billing' }                                   // inside the product
{ type: 'external_link', url: 'https://connect.stripe.com/…', expires_at } // a provider's page
{ type: 'challenge', kind: 'three_d_secure', url: null, expires_at: null } // a check to pass

// url 'javascript:alert(1)', '//evil.host', '/\\evil.host' → invalid_url
// an absolute redirect, unless its origin is listed     → invalid_url
RedirectNextActionSchema({ origins: ['https://console.acme.com'] })  // allows https://console.acme.com/…
RedirectNextActionSchema({ origins: ['br.com.acme.customer:'] })     // allows br.com.acme.customer:/callback?code=…
// br.com.acme.customer.evil:/callback                            → invalid_url
RedirectNextActionSchema({ origins: () => allowedOrigins() })      // read on every parse (runtime config)
// an external_link over http                                     → invalid_url
// a step of a type the route did not list                        → invalid_union`}
					filename="billing.controller.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					CodeDispatchSchema
				</h2>
				<p className="text-muted-foreground">
					A code was sent: where, until when it works, and when the person may
					ask again. <code>{'{ sent: true }'}</code> says nothing the status did
					not; this lets the screen count the resend down.
				</p>
				<CodeBlock
					code={`import { CodeDispatchSchema } from '@turystack/fields'

// the channels this route sends by: the model EmailAndWhatsappCodeDispatch, or name it
export const requestCodeResponse = CodeDispatchSchema(['email', 'whatsapp'], { id: 'OtpDispatch' })

// { channel: 'whatsapp', destination: '+55 •• •••• 4321',
//   expires_at: 2026-12-08T12:10:00Z, resend_available_at: 2026-12-08T12:01:00Z }
// { sent: true }                         → required at channel
// resend_available_at after expires_at   → date_out_of_order`}
					filename="session.controller.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AsyncOperationSchema
				</h2>
				<p className="text-muted-foreground">
					The body of a <code>202</code>: the operation to follow and where to
					read it. A 202 with an empty body leaves the client nothing to follow.
				</p>
				<CodeBlock
					code={`import { AsyncOperationSchema } from '@turystack/fields'

AsyncOperationSchema().parse({
  operation_id: 'exp_00VdDB0dsU6VR8YL7XH7stf4',
  status: 'running',              // queued | running | succeeded | failed
  progress: { done: 120, total: 4300 },
  poll: '/exports/exp_00VdDB0dsU6VR8YL7XH7stf4',
  retry_after: 2,                 // seconds until the next poll is worth it
  error: null,                    // { code } only when failed
})

// status 'failed' with error null   → required at error
// progress.done above total         → out_of_range`}
					filename="export.controller.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">WarningsSchema</h2>
				<p className="text-muted-foreground">
					A success with caveats that do not block. Each one is a catalogue code
					translated like an error's, its other fields the ICU values — never a
					sentence written by the backend.
				</p>
				<CodeBlock
					code={`import { WarningsSchema } from '@turystack/fields'

const saveOrderResponse = orderResponse.extend({ warnings: WarningsSchema() })

// [{ code: 'order.low_stock', remaining: 2 }]
// a code that is not <module>.<name>  → refused
// a nested value                       → refused: ICU takes scalars
// one code listed twice                → duplicate_item`}
					filename="order.controller.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Availability</h2>
				<p className="text-muted-foreground">
					Whether a value is free, and why not: one query and one response for
					every “is it taken” read.
				</p>
				<CodeBlock
					code={`import {
  AvailabilityQuerySchema,
  AvailabilityResponseSchema,
  availabilityOf,
} from '@turystack/fields'

const query = AvailabilityQuerySchema(['slug'])
const response = AvailabilityResponseSchema(['slug'], ['organization.slug_taken'])

// in the use-case, with the exception the write would throw
return availabilityOf(input, taken ? SlugTakenException : undefined)`}
					filename="organization.controller.contract.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
