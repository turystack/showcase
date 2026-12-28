import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/aws-appsync-events-emulator/connecting-apps',
)({
	component: Page,
})

/** Read from `aws-appsync-events-emulator/README.md`, "API and workers (the publisher)". */
const publisher = [
	{
		description:
			'http://<emulator>:4580/event: http://127.0.0.1:38924/event from the host with the compose snippet, http://appsync-events:4580/event from another service of the compose file.',
		name: 'REALTIME_EVENTS_ENDPOINT',
		required: true,
		type: 'url',
	},
	{
		description:
			"us-east-1, the emulator's REGION (strict SigV4 refuses a publish signed for another region).",
		name: 'REALTIME_EVENTS_REGION',
		required: true,
		type: 'string',
	},
	{
		description: 'user,chat',
		name: 'REALTIME_EVENTS_NAMESPACES',
		type: 'string[]',
	},
	{
		description: 'test / test, as the e2e already sets for Floci.',
		name: 'AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY',
		type: 'string',
	},
]

/** Read from the README, "Native apps and e2e subscribers (the WebSocket)". */
const subscriber = [
	{
		description:
			'ws://<emulator>:4580/event/realtime: ws://127.0.0.1:38924/event/realtime from the host with the compose snippet.',
		name: 'REALTIME_EVENTS_WEBSOCKET_ENDPOINT',
		required: true,
		type: 'url',
	},
	{
		description:
			"The HTTP endpoint's host, as on AWS (127.0.0.1:38924); any value is accepted in single-API mode.",
		name: 'host (RealtimeConfiguration)',
		type: 'string',
	},
]

/** Read from the README, "Optional: HTTPS and the CONNECT proxy". */
const proxied = [
	{
		description:
			'local = API_ID, us-east-1 = REGION; the region is read from the host.',
		name: 'REALTIME_EVENTS_ENDPOINT',
		type: 'https://local.appsync-api.us-east-1.amazonaws.com/event',
	},
	{
		description: 'user,chat',
		name: 'REALTIME_EVENTS_NAMESPACES',
		type: 'string[]',
	},
	{
		description: "Node's built-in proxy support.",
		name: 'NODE_USE_ENV_PROXY',
		type: '1',
	},
	{
		description: "The emulator's proxy port.",
		name: 'HTTPS_PROXY',
		type: 'http://127.0.0.1:38926',
	},
	{
		description: 'Floci, Postgres and the other local services stay direct.',
		name: 'NO_PROXY',
		type: 'localhost,127.0.0.1',
	},
	{
		description: "Trusts the emulator's self-signed certificate.",
		name: 'NODE_EXTRA_CA_CERTS',
		type: '<repo>/.appsync-events/certificate.pem',
	},
	{
		description: 'test / test',
		name: 'AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY',
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Setup</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Connecting apps
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The apps keep their code. They point at the emulator's plain HTTP
					port: no proxy, no certificate, no host-name tricks.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					API and workers (the publisher)
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					AppSyncRealtimePublisher, from{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/nestjs-notifications/realtime"
					>
						@turystack/nestjs-notifications
					</Link>
					, takes any http:// or https:// endpoint ending in /event, like an AWS
					SDK endpoint override, and signs it with SigV4 as on AWS. Only the
					region cannot be read from a host that is not AWS's, so
					REALTIME_EVENTS_REGION names it.
				</p>
				<PropsTable props={publisher} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					Without REALTIME_EVENTS_REGION the publisher refuses the boot, because
					127.0.0.1 names no region.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Native apps and e2e subscribers (the WebSocket)
				</h2>
				<PropsTable props={subscriber} />
				<p className="max-w-3xl text-muted-foreground">
					The simulators reach the host's loopback directly. An Android emulator
					uses 10.0.2.2 instead of 127.0.0.1. Cleartext ws:// needs the
					platform's local-network exception (ATS NSAllowsLocalNetworking, or
					Android's network security config).
				</p>
				<p className="max-w-3xl text-muted-foreground">
					RealtimeConfiguration.fromHttpEndpoint derives the AWS realtime host,
					so locally pass url and host explicitly instead.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Optional: HTTPS and the CONNECT proxy
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Only for a client that insists on an AWS-shaped https:// host (an
					older publisher, or a native client that derives the realtime host
					from it). The emulator then also serves HTTPS and wss:// (HTTPS_PORT)
					and a forward proxy (PROXY_PORT). Add to the compose snippet:
				</p>
				<CodeBlock
					code={`    ports:
      - '127.0.0.1:\${APPSYNC_EVENTS_HTTPS_PORT:-38925}:4581'
      - '127.0.0.1:\${APPSYNC_EVENTS_PROXY_PORT:-38926}:4582'
    environment:
      HTTPS_PORT: '4581'
      PROXY_PORT: '4582'
    # Its certificate is written here on first start.
    volumes:
      - ./.appsync-events:/certificates`}
					filename="docker-compose.yml"
					language="yaml"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The ./.appsync-events directory must be writable by uid 1000, the
					image's node user. On Docker Desktop for macOS any directory works. On
					Linux, create it first with mkdir -m 777. Add it to .gitignore.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The endpoint keeps its AWS shape and the process is routed to the
					emulator through Node's built-in proxy support. Node's docs list
					NODE_USE_ENV_PROXY from v24.0.0 (fetch), with the http / https agents
					from v24.5.0. It was verified publishing through the proxy on Node
					24.11.1 and on Node 22.22.0.
				</p>
				<PropsTable props={proxied} />
				<h3 className="font-display font-semibold text-lg">
					How the proxy routes each CONNECT
				</h3>
				<ul className="max-w-3xl space-y-2 text-muted-foreground">
					<li>
						<span className="font-medium text-foreground">API hosts.</span> A
						host that matches a host template
						(*.appsync-api.&lt;region&gt;.amazonaws.com, …) is tunnelled to the
						emulator's own HTTPS listener. Its certificate names those hosts, so
						the TLS check passes with NODE_EXTRA_CA_CERTS.
					</li>
					<li>
						<span className="font-medium text-foreground">
							Every other host.
						</span>{' '}
						The tunnel goes to where the host points (the Stripe test API, for
						example), unless PROXY_PASSTHROUGH=false.
					</li>
				</ul>
				<p className="max-w-3xl text-muted-foreground">
					Plain http:// calls are not proxied, because HTTP_PROXY is not set.
				</p>
				<h3 className="font-display font-semibold text-lg">
					Without the proxy
				</h3>
				<p className="max-w-3xl text-muted-foreground">
					Point the endpoint's host at the emulator yourself. Add 127.0.0.1
					local.appsync-api.us-east-1.amazonaws.com to /etc/hosts and set
					REALTIME_EVENTS_ENDPOINT=https://local.appsync-api.us-east-1.amazonaws.com:38925/event.
					You still need NODE_EXTRA_CA_CERTS.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A WebSocket client can likewise use
					wss://localhost:38925/event/realtime with the certificate trusted, and
					host = local.appsync-api.us-east-1.amazonaws.com.
				</p>
			</section>
		</div>
	)
}
