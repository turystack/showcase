import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-config/environment')({
	component: Page,
})

const variable = [
	{
		description: 'What it is called in the .env or the shell',
		name: 'name',
		type: 'string',
	},
	{
		description: "What the app's code reads it by",
		name: 'setting',
		type: 'string',
	},
	{
		description: 'Printed when it is missing: what stops working',
		name: 'purpose',
		type: 'string',
	},
	{
		description: 'Goes through the gateway when it is this machine',
		name: 'address',
		type: 'boolean',
	},
	{
		description: 'Only for one app, or one platform',
		name: 'app, platform',
		type: 'string',
	},
]

const added = [
	{
		description: 'local, stg, prd…',
		name: '<PREFIX>_ENVIRONMENT',
		type: 'setting',
	},
	{
		description: "The identifier's ending: .local, and nothing in prd",
		name: '<PREFIX>_BUNDLE_SUFFIX',
		type: 'setting',
	},
	{
		description: '--build-number, 1 by default',
		name: '<PREFIX>_BUILD_NUMBER',
		type: 'setting',
	},
]

const routes = [
	{
		description: 'The API',
		name: 'API_URL',
		type: '/api/',
	},
	{
		description: 'The pages of the sign-in',
		name: 'AUTH_APP_URL',
		type: 'GET',
	},
	{
		description: "The files of the app's own bucket",
		name: 'STORAGE_ENDPOINT',
		type: 'GET',
	},
	{
		description: 'Listening to the events',
		name: 'REALTIME_EVENTS_ENDPOINT',
		type: 'WebSocket',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Environment and gateway
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					How a value reaches the app, and how a phone reaches your machine.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					From the .env to the app
				</h2>
				<CodeBlock
					code={`variables: [
  { name: 'API_URL', setting: 'ACME_API_URL', address: true, purpose: 'the address of the API' },
],
settings: ({ environment }) => ({
  ACME_SCHEME: environment === 'prd' ? 'acme' : 'acme-' + environment,
}),`}
					language="ts"
				/>
				<PropsTable props={variable} />
				<p className="max-w-3xl text-muted-foreground">
					The build reads Environment.xcconfig on iOS and environment.properties
					on Android. Keep both out of git.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A release build removes its environment when it ends, even when it
					fails. A local one stays.
				</p>
				<PropsTable props={added} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Firebase on Android
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					apps/&lt;app&gt;/android/environments/&lt;environment&gt;/google-services.json.
					A build refuses a file without its identifier.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The gateway</h2>
				<p className="max-w-3xl text-muted-foreground">
					On a phone, localhost is the phone. On local, an address of this
					machine becomes the gateway's, on the network.
				</p>
				<PropsTable props={routes} />
				<p className="max-w-3xl text-muted-foreground">
					Everything else is a 404. An address from outside stays as it is.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					While it is open, whoever is on the network reaches your development
					API. MOBILE_HOST_ADDRESS picks the address.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Another API</h2>
				<p className="max-w-3xl text-muted-foreground">
					--api picks one, such as the one of the end-to-end scenarios.
				</p>
				<CodeBlock
					code={`apis: {
  development: { port: 38930 },
  e2e: { port: 38931, variables: { API_URL: 'http://localhost:4010' }, open: startProxy },
}`}
					language="ts"
				/>
			</section>
		</div>
	)
}
