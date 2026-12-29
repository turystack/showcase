import{F as d,cV as m,j as e,ai as u,a_ as x}from"./index-DDdT-VUl.js";import{C as r}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const c=1e3;function h(t,s){if(t===void 0)return 0;const n=Date.parse(t);return Number.isNaN(n)?0:Math.max(0,Math.ceil((n-s)/c))}function f(t,{now:s=Date.now}={}){const[,n]=d.useState(0),a=h(t?.resend_available_at,s());return m(()=>n(l=>l+1),a>0?c:null),{canResend:t!=null&&a===0,seconds:a}}const p=15;function i(t){return{channel:"email",destination:"a***@acme.com",expires_at:new Date(t+10*6e4).toISOString(),resend_available_at:new Date(t+p*1e3).toISOString()}}function g(){const[t,s]=d.useState(()=>i(Date.now())),{canResend:n,seconds:a}=f(t);function o(){s(i(Date.now()))}return e.jsxs("div",{className:"space-y-3 rounded-lg border border-border bg-card p-5",children:[e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Code sent to ",t.destination,"."]}),e.jsx(x,{disabledReason:n?void 0:"Wait for the countdown to end.",onClick:o,variant:"outline",children:n?"Resend code":`Resend in ${a}s`})]})}function T(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Errors"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Action outcome"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"The answers of an action besides done and refused, read by shape: a step still owed, the next step, a code sent, a caveat, the wait of a 429."}),e.jsxs("p",{className:"mt-3 max-w-3xl text-muted-foreground text-sm",children:["The shapes are"," ",e.jsx(u,{className:"text-lib underline",to:"/libs/fields/action-outcomes",children:"@turystack/fields' action outcomes"}),". This package depends on no schema and no HTTP client."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"requiredActionsOf · requiredActionRouteOf"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The profile read, the sign-in answer and the 403 access.required_action of any route carry the same ordered list. The app maps each kind to its route; the first pending kind it maps is the one to open."}),e.jsx(r,{code:`import { requiredActionRouteOf } from '@turystack/react-i18n'

const REQUIRED_ACTION_ROUTES = {
  accept_terms: '/terms',
  organization_setup: '/organization/setup',
}

// from the profile, or from the error of any query or mutation
const route = requiredActionRouteOf(profileOrError, REQUIRED_ACTION_ROUTES)

if (route) {
  navigate({ to: route })
}`,filename:"required-action-redirect.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"requiredActionsOf(source) gives the list, [] when none; isRequiredActionError(error) tells the refusal apart. It is not a denial: nothing is forbidden, something is owed."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"followNextAction"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Follows next_action instead of a redirect_to read by hand, and says what it did."}),e.jsx(r,{code:`import { followNextAction } from '@turystack/react-i18n'

const outcome = followNextAction(await connect.mutateAsync(), {
  navigate: (url) => navigate({ to: url }),
  open: (url) => window.location.assign(url),
  challenge: (step) => runThreeDSecure(step),
})

// the sign-in app, ending on another app's or a native app's callback
followNextAction(await signIn.mutateAsync(body), {
  navigate: (url) => window.location.assign(url),
  open: (url) => window.location.assign(url),
  origins: ['https://console.acme.com', 'br.com.acme.customer:'],
})
// br.com.acme.customer:/callback?code=…      → 'navigated'
// br.com.acme.customer.evil:/callback, myapp: → 'refused'

// 'navigated' · 'opened' · 'challenged' · 'delegated' (other handler)
// 'expired'   — an external_link or challenge past expires_at: ask for a fresh one
// 'unhandled' — a type with no handler: nothing opens
// 'refused'   — a redirect off the app (//evil.com, an origin not in
//               handlers.origins) or a link that is not https: nothing opens
// 'none'      — the flow ended`,filename:"connect-billing.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"useResendCountdown · useResendText"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A code dispatch says when the person may ask again. The countdown reads resend_available_at, and a new send starts it over."}),e.jsx(g,{}),e.jsx(r,{code:`import { useResendCountdown } from '@turystack/react-hooks'
import { useResendText } from '@turystack/react-i18n'

const { canResend, seconds } = useResendCountdown(dispatch)
const resendText = useResendText()

<Button disabledReason={canResend ? undefined : resendText(seconds)} onClick={resend}>
  {resendText(seconds)}
</Button>
// "Reenviar em 15s" … "Reenviar código"`,filename:"code-step.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"resendSecondsOf(dispatch) and isCodeExpired(dispatch) read the same at one instant."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"useWarningText"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A warning's code reads its prefix's warnings namespace, its other fields as ICU values. A code with no entry reads outcome.warning_fallback, never the code."}),e.jsx(r,{code:`import { useWarningText, warningsOf } from '@turystack/react-i18n'

const warningText = useWarningText()

toast.success(t('order.saved'))
for (const warning of warningsOf(response)) {
  toast.warning(warningText(warning)) // order.low_stock → order.warnings.low_stock
}`,filename:"order-form.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"errorText.retryAfterOf"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The wait a 429 asked for — retry_at, else retry_after, else the Retry-After header — in words; undefined when it names none."}),e.jsx(r,{code:`import { retryAfterOf, useErrorText } from '@turystack/react-i18n'

const errorText = useErrorText()

errorText(error)              // "Tentativas demais. Aguarde um pouco e tente novamente."
errorText.retryAfterOf(error) // "Tente novamente em 30 segundos."
retryAfterOf(error)           // 30`,filename:"sign-in-form.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"The words ship in libraryErrorMessages: access.errors.required_action and the outcome namespace (retry_after, resend, resend_in, warning_fallback)."})]})]})}export{T as component};
