import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-oauth/contract')({
	component: Page,
})

/** Read from `nestjs-oauth/src/contract/oauth.contract.ts`. */
const schemas = [
	{
		description: 'The transaction_id value: a non-empty string',
		name: 'transactionIdSchema',
		type: 'z.string()',
	},
	{
		description: 'Extend a sign-in body with its .shape',
		name: 'transactionSchema',
		type: '{ transaction_id }',
	},
	{
		description:
			"What a completed sign-in step answers: the next step, a redirect to the client's callback",
		name: 'nextActionResponseSchema',
		type: '{ next_action: RedirectNextActionSchema({ origins: redirectOrigins }) } — the model RedirectNextAction',
	},
	{
		description: 'GET auth/authorize query, PKCE included',
		name: 'authorizationQuerySchema',
		type: '{ client_id, code_challenge, … }',
	},
	{
		description: 'GET auth/transaction response',
		name: 'transactionResponseSchema',
		type: '{ client_id, redirect_uri, … }',
	},
	{
		description: 'POST auth/token body',
		name: 'tokenRequestSchema',
		type: '{ client_id, code, code_verifier, … }',
	},
	{
		description: 'Answer of auth/token and auth/refresh',
		name: 'sessionResponseSchema',
		type: '{ expires_at }',
	},
]

/** Read from `nestjs-oauth/src/contract/redirect-origins.ts`. */
const origins = [
	{
		description:
			'Adds where a sign-in may end: an http(s) origin with nothing after, or a private scheme in reverse-domain form. Accumulates without duplicates; throws on anything else. OAuthModule.register calls it at boot',
		name: 'allowRedirectOrigins',
		type: '(origins: readonly string[]) => void',
	},
	{
		description:
			'The origins accumulated so far; nextActionResponseSchema reads it on every parse',
		name: 'redirectOrigins',
		type: '() => readonly string[]',
	},
	{
		description: 'Empties the registry, for tests',
		name: 'resetRedirectOrigins',
		type: '() => void',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">
					@turystack/nestjs-oauth/contract
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Contract
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The flow's Zod schemas, for a project contract to import and extend.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Schemas</h2>
				<p className="text-muted-foreground">
					The subpath loads zod and nothing else, so a route contract or a
					browser bundle can import it without NestJS.
				</p>
				<PropsTable props={schemas} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Extending</h2>
				<CodeBlock
					code={`import {
  nextActionResponseSchema,
  transactionSchema,
} from '@turystack/nestjs-oauth/contract'

export const signInBody = z
  .object({ email: EmailSchema(), password: z.string().min(1) })
  .extend(transactionSchema.shape)
  .strict()

// the route answers with nextActionResponseSchema as it is; the controller
// wraps the URL completeAuthorization returns:
// return { next_action: { type: 'redirect', url } }`}
					filename="apps/api/src/controllers/auth/iam/session/session.controller.contract.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					OAuthController declares its routes with these same schemas. Wire
					names like transaction_id do not change.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The answer</h2>
				<p className="text-muted-foreground">
					A completed sign-in answers one next_action, a redirect to the
					client's registered callback with the code. The field is the whole
					NextActionSchema union of @turystack/fields, so a step-up challenge
					fits later without changing the wire.
				</p>
				<CodeBlock
					code={`{
  "next_action": {
    "type": "redirect",
    "url": "https://console.acme.com/callback?code=G7evv2oG8OmUU-QSpSSqk_4SIsfRP3pYdnjeJes9FcU"
  }
}`}
					filename="POST auth/sign-in — a web client"
					language="json"
				/>
				<CodeBlock
					code={`{
  "next_action": {
    "type": "redirect",
    "url": "br.com.acme.member:/callback?code=G7evv2oG8OmUU-QSpSSqk_4SIsfRP3pYdnjeJes9FcU"
  }
}`}
					filename="POST auth/sign-in — a native app (RFC 8252 private scheme)"
					language="json"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Redirect origins</h2>
				<p className="text-muted-foreground">
					The callbacks are runtime configuration, the contract is declared
					once. So the schema reads its origins from a registry on every parse.
					Empty, a redirect may only be a path (fail-closed), and the response
					transform refuses a callback the server was not configured with.
				</p>
				<PropsTable props={origins} />
				<CodeBlock
					code={`OAuthModule.register((config) => ({
  clients: [
    { id: 'console', redirectUris: ['https://console.acme.com/callback'], scopes: [] },
    { id: 'member', redirectUris: ['br.com.acme.member:/callback'], scopes: [] },
  ],
  signInUrl: 'https://auth.acme.com',
}))

// at boot the module calls, for you:
// allowRedirectOrigins([
//   'https://auth.acme.com',      // the signInUrl's origin: a sign-in step
//   'https://console.acme.com',   // a web client's callback origin
//   'br.com.acme.member:',        // a native client's private scheme
// ])
redirectOrigins()
// ['https://auth.acme.com', 'https://console.acme.com', 'br.com.acme.member:']`}
					filename="apps/api/src/app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The sign-in app checks the same thing before it leaves:
					followNextAction of @turystack/react-i18n, with origins set to its own
					origin and the origin or scheme of the pending authorization's
					redirect_uri. A redirect outside them answers 'refused' and the form
					shows an error.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Native routes</h2>
				<p className="text-muted-foreground">
					OAuthModule serves the two routes an app signs in with. Spread them
					into the contract, and the generated clients carry them.
				</p>
				<CodeBlock
					code={`import { oauthNativeRoutes } from '@turystack/nestjs-oauth/routes'

export const routes = [...oauthNativeRoutes, ...accountRoutes]
// POST auth/transactions · POST auth/session:refresh`}
					filename="apps/api/src/contract/contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A page never ends an app’s sign-in
				</h2>
				<p className="text-muted-foreground">
					OAuthModule refuses, on every route, a request with an Origin that
					names a transaction an app started. allowNativeTransactionInBrowser
					turns it off.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The nonce of a social sign-in
				</h2>
				<p className="text-muted-foreground">
					It ties the provider’s token to the sign-in that asked for it. The
					page and the API derive the same value.
				</p>
				<CodeBlock
					code={`// apps/auth — asks the provider for it
import { transactionNonceOf } from '@turystack/nestjs-oauth/contract'

const nonce = await transactionNonceOf(transactionId)

// apps/api — demands it back
import { providerNonceOf } from '@turystack/nestjs-oauth'

await socialAuth.resolveIdentity('google', idToken, {
  nonce: await providerNonceOf(transaction), // undefined for an app's sign-in
})`}
					filename="nonce.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
