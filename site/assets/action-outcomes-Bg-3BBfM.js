import{j as e,ai as s}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Action outcomes"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["What an action answers when the answer is not the record it changed: a step still owed, the next step, a code sent, work deferred, a caveat. One shape each, so the client reads them with one helper — and every shape a named model in the OpenAPI document (",e.jsxs("code",{children:[".meta(","{ id }",")"]}),"), so the generated client types the flow by it."]}),e.jsxs("p",{className:"mt-3 text-muted-foreground text-sm",children:["What an action reaches before it runs is"," ",e.jsx(s,{className:"text-lib underline",to:"/libs/fields/collections",children:"ActionImpactSchema"}),"; the client side of these shapes is"," ",e.jsx(s,{className:"text-lib underline",to:"/libs/react-i18n/action-outcome",children:"react-i18n's action outcome"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RequiredActionsSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The steps a person owes before using the product, a closed set of kinds the product declares. The profile read and the sign-in answer carry it, and so does the ",e.jsx("code",{children:"403 access.required_action"})," any route answers while one is pending. The first item is the one to open. Each kind is a named model of the entity that owns it; the key is there only while a step is pending, never as an empty list."]}),e.jsx(t,{code:`import { RequiredActionSchema, RequiredActionsSchema } from '@turystack/fields'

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
// a step with no id          → throws: the document needs its name`,filename:"profile.controller.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"NextActionSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The next step of a flow, discriminated by ",e.jsx("code",{children:"type"}),", built from exactly the steps the route can reach — never a union of every step. It replaces a ",e.jsx("code",{children:"redirect_to"})," each endpoint spells its own way, and it is absent when the flow ends, never ",e.jsx("code",{children:"null"}),"."]}),e.jsx(t,{code:`import {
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
// a step of a type the route did not list                        → invalid_union`,filename:"billing.controller.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"CodeDispatchSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["A code was sent: where, until when it works, and when the person may ask again. ",e.jsx("code",{children:"{ sent: true }"})," says nothing the status did not; this lets the screen count the resend down."]}),e.jsx(t,{code:`import { CodeDispatchSchema } from '@turystack/fields'

// the channels this route sends by: the model EmailAndWhatsappCodeDispatch, or name it
export const requestCodeResponse = CodeDispatchSchema(['email', 'whatsapp'], { id: 'OtpDispatch' })

// { channel: 'whatsapp', destination: '+55 •• •••• 4321',
//   expires_at: 2026-12-08T12:10:00Z, resend_available_at: 2026-12-08T12:01:00Z }
// { sent: true }                         → required at channel
// resend_available_at after expires_at   → date_out_of_order`,filename:"session.controller.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"AsyncOperationSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["The body of a ",e.jsx("code",{children:"202"}),": the operation to follow and where to read it. A 202 with an empty body leaves the client nothing to follow."]}),e.jsx(t,{code:`import { AsyncOperationSchema } from '@turystack/fields'

AsyncOperationSchema().parse({
  operation_id: 'exp_00VdDB0dsU6VR8YL7XH7stf4',
  status: 'running',              // queued | running | succeeded | failed
  progress: { done: 120, total: 4300 },
  poll: '/exports/exp_00VdDB0dsU6VR8YL7XH7stf4',
  retry_after: 2,                 // seconds until the next poll is worth it
  error: null,                    // { code } only when failed
})

// status 'failed' with error null   → required at error
// progress.done above total         → out_of_range`,filename:"export.controller.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"WarningsSchema"}),e.jsx("p",{className:"text-muted-foreground",children:"A success with caveats that do not block. Each one is a catalogue code translated like an error's, its other fields the ICU values — never a sentence written by the backend."}),e.jsx(t,{code:`import { WarningsSchema } from '@turystack/fields'

const saveOrderResponse = orderResponse.extend({ warnings: WarningsSchema() })

// [{ code: 'order.low_stock', remaining: 2 }]
// a code that is not <module>.<name>  → refused
// a nested value                       → refused: ICU takes scalars
// one code listed twice                → duplicate_item`,filename:"order.controller.contract.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Availability"}),e.jsx("p",{className:"text-muted-foreground",children:"Whether a value is free, and why not: one query and one response for every “is it taken” read."}),e.jsx(t,{code:`import {
  AvailabilityQuerySchema,
  AvailabilityResponseSchema,
  availabilityOf,
} from '@turystack/fields'

const query = AvailabilityQuerySchema(['slug'])
const response = AvailabilityResponseSchema(['slug'], ['organization.slug_taken'])

// in the use-case, with the exception the write would throw
return availabilityOf(input, taken ? SlugTakenException : undefined)`,filename:"organization.controller.contract.ts",language:"ts"})]})]})}export{c as component};
