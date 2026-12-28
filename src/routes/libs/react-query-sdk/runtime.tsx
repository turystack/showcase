import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-query-sdk/runtime')({
	component: Page,
})

/** `ClientConfiguration` in react-query-sdk/src/runtime/client.ts. */
const clientProps = [
	{
		description: "The API's address, put before every path",
		name: 'baseURL',
		required: true,
		type: 'string',
	},
	{
		description: 'Sent as Accept-Language and x-locale, asked on every call',
		name: 'locale',
		type: '() => string | undefined',
	},
	{
		description: 'How a session is renewed, and what to do when it ends',
		name: 'session',
		type: 'SessionConfiguration',
	},
	{
		default: '10000',
		description: 'How long a call may take, in milliseconds',
		name: 'timeout',
		type: 'number',
	},
	{
		default: "'include'",
		description: 'Passed to fetch: the session is the cookie the API set',
		name: 'credentials',
		type: 'RequestCredentials',
	},
	{
		description: 'Sent on every request, asked for each time',
		name: 'headers',
		type: '() => Record<string, string> | Promise<…>',
	},
	{
		description: 'Replaces the global fetch',
		name: 'fetch',
		type: 'typeof fetch',
	},
	{
		description: 'The name of the config, with more than one API',
		name: 'name',
		type: 'string',
	},
]

const sessionProps = [
	{
		description: 'Renews it, and says whether the API accepted',
		name: 'renew',
		type: '() => Promise<boolean>',
	},
	{
		description: 'Called once, however many calls were refused',
		name: 'onEnded',
		type: '() => void',
	},
	{
		default: "'access.unauthorized'",
		description: 'The code the API refuses a dead session with',
		name: 'endedCode',
		type: 'string',
	},
]

/** `RequiredActionOptions` in query-client.ts. */
const requiredActionProps = [
	{
		description: "The app's router, opening the screen of the step",
		name: 'navigate',
		required: true,
		type: '(route: string) => void',
	},
	{
		description: 'Each pending kind to the route that resolves it',
		name: 'routes',
		required: true,
		type: 'Record<string, string>',
	},
	{
		description: 'The read that says what is pending: marked stale',
		name: 'profileQueryKey',
		type: 'QueryKey',
	},
]

const cacheRules = [
	'A read is fresh for five minutes; focus, reconnection and timers never read it again',
	'It is retried once, when another attempt can answer differently: a failure nobody expected, a 408 or a 429',
	'The wait is the Retry-After the API asked for, up to 5 seconds, else one second',
	'A write is never queued offline nor sent again by itself',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Use</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Client and cache
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Two calls at the app's entry, from{' '}
					<code>@turystack/react-query-sdk/runtime</code>.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">configureClient</h2>
				<PropsTable props={clientProps} />
				<CodeBlock
					code={`import { configureClient } from '@turystack/react-query-sdk/runtime'

configureClient({
  baseURL: 'https://api.acme.com',
  locale: () => document.documentElement.lang,
  session: {
    renew: () => refreshSession(),
    onEnded: () => goToSignIn(),
  },
})`}
					filename="main.tsx"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Session</h2>
				<PropsTable props={sessionProps} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					Every call that finds the session over shares one renewal, and each is
					sent again, once. A write too: the session is checked before anything
					runs, so the refused one changed nothing. After any other failure, a
					write is never sent again by itself. A renewal that fails to reach the
					API keeps the session.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					createQueryClient
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					{cacheRules.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground text-sm">
					With <code>requiredAction</code>, a call refused because a step is
					still owed (<code>403 access.required_action</code>) opens the screen
					of that step, whichever screen asked.
				</p>
				<PropsTable props={requiredActionProps} />
				<CodeBlock
					code={`import { createQueryClient } from '@turystack/react-query-sdk/runtime'

import { getProfile } from '@/~sdk/profile/get-profile'

export const queryClient = createQueryClient({
  requiredAction: {
    navigate: (route) => router.navigate({ href: route }),
    profileQueryKey: getProfile.key(),
    routes: { organization_setup: '/organization-setup' },
  },
})`}
					filename="query-client.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					When the language changes
				</h2>
				<CodeBlock
					code={`import { useContentLocaleRefresh } from '@turystack/react-query-sdk/runtime'

useContentLocaleRefresh(queryClient, languageTag)`}
					filename="root-layout.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Reads everything again: the cached answers are in the previous
					language. It sets the document's <code>lang</code> first.
				</p>
			</section>
		</div>
	)
}
