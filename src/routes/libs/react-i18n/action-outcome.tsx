import { createFileRoute, Link } from '@tanstack/react-router'
import { useResendCountdown } from '@turystack/react-hooks'
import { Button } from '@turystack/react-ui'
import { useState } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/react-i18n/action-outcome')({
	component: Page,
})

const RESEND_WAIT_SECONDS = 15

function dispatchFrom(now: number) {
	return {
		channel: 'email',
		destination: 'a***@acme.com',
		expires_at: new Date(now + 10 * 60_000).toISOString(),
		resend_available_at: new Date(
			now + RESEND_WAIT_SECONDS * 1000,
		).toISOString(),
	}
}

function ResendPreview() {
	const [dispatch, setDispatch] = useState(() => dispatchFrom(Date.now()))
	const { canResend, seconds } = useResendCountdown(dispatch)

	function handleResend() {
		setDispatch(dispatchFrom(Date.now()))
	}

	return (
		<div className="space-y-3 rounded-lg border border-border bg-card p-5">
			<p className="text-muted-foreground text-sm">
				Code sent to {dispatch.destination}.
			</p>
			<Button
				disabledReason={
					canResend ? undefined : 'Wait for the countdown to end.'
				}
				onClick={handleResend}
				variant="outline"
			>
				{canResend ? 'Resend code' : `Resend in ${seconds}s`}
			</Button>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Errors</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Action outcome
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The answers of an action besides done and refused, read by shape: a
					step still owed, the next step, a code sent, a caveat, the wait of a
					429.
				</p>
				<p className="mt-3 max-w-3xl text-muted-foreground text-sm">
					The shapes are{' '}
					<Link
						className="text-lib underline"
						to="/libs/fields/action-outcomes"
					>
						@turystack/fields' action outcomes
					</Link>
					. This package depends on no schema and no HTTP client.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					requiredActionsOf · requiredActionRouteOf
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The profile read, the sign-in answer and the 403
					access.required_action of any route carry the same ordered list. The
					app maps each kind to its route; the first pending kind it maps is the
					one to open.
				</p>
				<CodeBlock
					code={`import { requiredActionRouteOf } from '@turystack/react-i18n'

const REQUIRED_ACTION_ROUTES = {
  accept_terms: '/terms',
  organization_setup: '/organization/setup',
}

// from the profile, or from the error of any query or mutation
const route = requiredActionRouteOf(profileOrError, REQUIRED_ACTION_ROUTES)

if (route) {
  navigate({ to: route })
}`}
					filename="required-action-redirect.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					requiredActionsOf(source) gives the list, [] when none;
					isRequiredActionError(error) tells the refusal apart. It is not a
					denial: nothing is forbidden, something is owed.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">followNextAction</h2>
				<p className="max-w-3xl text-muted-foreground">
					Follows next_action instead of a redirect_to read by hand, and says
					what it did.
				</p>
				<CodeBlock
					code={`import { followNextAction } from '@turystack/react-i18n'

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
// 'none'      — the flow ended`}
					filename="connect-billing.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					useResendCountdown · useResendText
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A code dispatch says when the person may ask again. The countdown
					reads resend_available_at, and a new send starts it over.
				</p>
				<ResendPreview />
				<CodeBlock
					code={`import { useResendCountdown } from '@turystack/react-hooks'
import { useResendText } from '@turystack/react-i18n'

const { canResend, seconds } = useResendCountdown(dispatch)
const resendText = useResendText()

<Button disabledReason={canResend ? undefined : resendText(seconds)} onClick={resend}>
  {resendText(seconds)}
</Button>
// "Reenviar em 15s" … "Reenviar código"`}
					filename="code-step.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					resendSecondsOf(dispatch) and isCodeExpired(dispatch) read the same at
					one instant.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">useWarningText</h2>
				<p className="max-w-3xl text-muted-foreground">
					A warning's code reads its prefix's warnings namespace, its other
					fields as ICU values. A code with no entry reads
					outcome.warning_fallback, never the code.
				</p>
				<CodeBlock
					code={`import { useWarningText, warningsOf } from '@turystack/react-i18n'

const warningText = useWarningText()

toast.success(t('order.saved'))
for (const warning of warningsOf(response)) {
  toast.warning(warningText(warning)) // order.low_stock → order.warnings.low_stock
}`}
					filename="order-form.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					errorText.retryAfterOf
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The wait a 429 asked for — retry_at, else retry_after, else the
					Retry-After header — in words; undefined when it names none.
				</p>
				<CodeBlock
					code={`import { retryAfterOf, useErrorText } from '@turystack/react-i18n'

const errorText = useErrorText()

errorText(error)              // "Tentativas demais. Aguarde um pouco e tente novamente."
errorText.retryAfterOf(error) // "Tente novamente em 30 segundos."
retryAfterOf(error)           // 30`}
					filename="sign-in-form.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The words ship in libraryErrorMessages: access.errors.required_action
					and the outcome namespace (retry_after, resend, resend_in,
					warning_fallback).
				</p>
			</section>
		</div>
	)
}
