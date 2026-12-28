import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-oauth/')({
	component: Page,
})

/** Read from `nestjs-oauth/src/OAUTH.md` (Routes) and `oauth.controller.ts`. */
const routes = [
	{
		description:
			'Checks client, redirect and challenge; goes to sign-in with transaction_id, client_id and login_hint',
		name: 'GET auth/authorize',
		type: 'authorizationQuerySchema',
	},
	{
		description: 'Trades a single-use code for the session cookies',
		name: 'POST auth/token',
		type: 'tokenRequestSchema → { expires_at }',
	},
	{
		description: 'Rotates the refresh cookie into a new session',
		name: 'POST auth/refresh',
		type: 'sessionResponseSchema',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-oauth
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Authorization Code + PKCE for NestJS. The session leaves as httpOnly
					cookies, so the page holds no token.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					code="pnpm add @turystack/nestjs-oauth"
					filename="terminal"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Setup</h2>
				<p className="text-muted-foreground">
					It owns the flow, not the person: checking a password stays in your
					identity domain, which calls completeAuthorization.
				</p>
				<CodeBlock
					code={`import { OAuthModule } from '@turystack/nestjs-oauth'

OAuthModule.register((config) => ({
  clients: [
    { id: 'console', redirectUris: ['https://console.acme.com/callback'] },
  ],
  signInUrl: config.get('AUTH_APP_URL'),
}))`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Routes</h2>
				<PropsTable props={routes} />
			</div>
		</div>
	)
}
