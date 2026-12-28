import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/aws-appsync-events-emulator/')({
	component: Page,
})

/** Read from `aws-appsync-events-emulator/README.md`, "What it implements". */
const covers = [
	'The HTTP publish: POST /event, signed with IAM SigV4.',
	'The realtime WebSocket: /event/realtime, with the aws-appsync-event-ws subprotocol.',
	'Per-namespace authorization: API_KEY, AWS_IAM and AWS_LAMBDA, the last one invoking the authorizer through the standard Lambda Invoke API.',
	'GET /health on every listener.',
]

/** Read from the README's port list and the image's Dockerfile. */
const ports = [
	{
		default: '4580',
		description:
			'Plain HTTP and ws://. The publish, the WebSocket and /health. 0 picks a free port.',
		name: 'HTTP_PORT',
		type: 'http · ws',
	},
	{
		default: 'none',
		description:
			'HTTPS and wss://. In the image, a self-signed certificate is generated into /certificates on first start unless TLS_CERTIFICATE_FILE is set. 4581 in the optional HTTPS setup.',
		name: 'HTTPS_PORT',
		type: 'https · wss',
	},
	{
		default: 'none',
		description:
			'The CONNECT forward proxy, for HTTPS_PROXY. Needs HTTPS_PORT. 4582 in the optional HTTPS setup.',
		name: 'PROXY_PORT',
		type: 'CONNECT',
	},
]

/** Read from the README, "Logs". */
const logEvents = [
	'connect / connect_denied',
	'subscribe / subscribe_denied',
	'unsubscribe',
	'publish / publish_denied, with transport http or websocket',
	'disconnect',
	'authorizer_invoked, with function, operation, authorized, ttlSeconds, durationMilliseconds and the failure reason',
	'proxy_connect / proxy_denied',
	'protocol_error, request_rejected, emulator_started, emulator_stopped',
]

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/aws-appsync-events-emulator
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						A local emulator of AWS AppSync Events APIs. It runs in Docker, next
						to Floci.
					</p>
					<p>
						It speaks AppSync's wire contract, so application code changes
						nothing. Only the endpoints in the environment change.
					</p>
				</div>
			</header>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">What it covers</h2>
				<ul className="space-y-2 text-muted-foreground">
					{covers.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{entry}</span>
						</li>
					))}
				</ul>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">When to use it</h2>
				<p className="max-w-3xl text-muted-foreground">
					Locally and in the e2e, wherever a process publishes to or subscribes
					on an AppSync Events API. The publisher and the authorizer of{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/nestjs-notifications/realtime"
					>
						@turystack/nestjs-notifications
					</Link>{' '}
					and the MoldaRealtime / molda-realtime native clients work against it
					with only environment variables changed.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					It is not a control plane: the API is declared once, at start. What it
					leaves out is listed under{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/aws-appsync-events-emulator/differences"
					>
						Differences from AWS
					</Link>
					.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick start</h2>
				<CodeBlock
					code={`docker build -t aws-appsync-events-emulator:0.1.0 .

docker run --rm -p 4580:4580 \\
  -e NAMESPACES=user,chat \\
  -e LAMBDA_ENDPOINT=http://host.docker.internal:4566 \\
  -e LAMBDA_AUTHORIZER_FUNCTION=arn:aws:lambda:us-east-1:000000000000:function:my-authorizer \\
  aws-appsync-events-emulator:0.1.0

curl -s localhost:4580/health   # {"apis":["local"],"status":"ok","subscriptions":0}`}
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Without Docker: pnpm install --registry=https://registry.npmjs.org/
					&amp;&amp; pnpm build &amp;&amp; NAMESPACES=user,chat … node
					dist/main.js. It needs Node 22 or later.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The image is node:24.11.1-alpine3.22 and runs as the unprivileged node
					user. Its HEALTHCHECK calls GET /health.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Ports</h2>
				<p className="max-w-3xl text-muted-foreground">
					The image exposes 4580, 4581 and 4582. Only HTTP_PORT listens by
					default; the other two start when their variable is set.
				</p>
				<PropsTable props={ports} />
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">GET /health</h2>
				<p className="max-w-3xl text-muted-foreground">
					It answers on every listener, whatever the host.
				</p>
				<CodeBlock
					code={`{"status":"ok","apis":[…],"subscriptions":n}`}
					filename="GET /health"
					language="json"
				/>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Logs</h2>
				<p className="max-w-3xl text-muted-foreground">
					One JSON line per event on stdout, with time, level (info, or warn for
					a refusal) and event:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{logEvents.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry}
						>
							<span className="mt-1 text-lib">→</span>
							<code className="text-sm">{entry}</code>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Each line also carries apiId, connectionId, channel, mode and, on a
					refusal, the reason. Tokens and signatures are never written.
				</p>
			</section>
		</div>
	)
}
