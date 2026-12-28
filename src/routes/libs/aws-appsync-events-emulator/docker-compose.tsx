import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/aws-appsync-events-emulator/docker-compose',
)({
	component: Page,
})

/** Read from `aws-appsync-events-emulator/README.md`, "Next to Floci (docker compose)". */
const compose = `  # The local AppSync Events: the realtime API the API and workers publish
  # to (IAM) and the apps subscribe to (the realtime authorizer, a Lambda in
  # Floci).
  appsync-events:
    build: ../turystack/aws-appsync-events-emulator   # or image: aws-appsync-events-emulator:0.1.0
    restart: unless-stopped
    ports:
      - '127.0.0.1:\${APPSYNC_EVENTS_PORT:-38924}:4580'
    environment:
      API_ID: local
      REGION: us-east-1
      NAMESPACES: user,chat
      # IAM publishes; the authorizer connects and subscribes (the defaults, as @turystack/infra creates the API).
      LAMBDA_ENDPOINT: http://floci:4566
      LAMBDA_AUTHORIZER_FUNCTION: arn:aws:lambda:us-east-1:000000000000:function:e2e-acme-realtime-authorizer-fn
      SIGV4_VERIFY: shape
    depends_on:
      floci:
        condition: service_healthy
    # The image has its own HEALTHCHECK (GET /health); repeated here for compose's \`depends_on\`.
    healthcheck:
      test: ['CMD', 'node', '-e', "fetch('http://127.0.0.1:4580/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
      interval: 5s
      timeout: 3s
      retries: 12`

const ports = [
	{
		port: '4580',
		published: '38924',
		serves: 'Plain HTTP and ws://',
	},
	{
		port: '4581',
		published: '38925',
		serves: 'Optional: HTTPS and wss://',
	},
	{
		port: '4582',
		published: '38926',
		serves: 'Optional: the CONNECT forward proxy',
	},
]

const headCell = 'px-4 py-3 text-left font-medium text-muted-foreground'

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Getting Started</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Docker Compose
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The snippet goes under services: beside floci, here in the shape of
					acme/docker-compose.yml.
				</p>
				<p className="mt-2 max-w-3xl text-muted-foreground">
					It uses one port, 4580, which serves plain HTTP (the publish) and
					ws:// (the WebSocket). That is all the default setup needs; the HTTPS
					listener and the proxy are an{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/aws-appsync-events-emulator/connecting-apps"
					>
						optional extra
					</Link>
					.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The service</h2>
				<CodeBlock
					code={compose}
					filename="docker-compose.yml"
					language="yaml"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Ports</h2>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[32rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50">
								<th className={headCell}>Container</th>
								<th className={headCell}>Host (default)</th>
								<th className={headCell}>Serves</th>
							</tr>
						</thead>
						<tbody>
							{ports.map((row, index) => (
								<tr
									className={
										index < ports.length - 1 ? 'border-border border-b' : ''
									}
									key={row.port}
								>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{row.port}</code>
									</td>
									<td className="px-4 py-3">
										<code className="text-xs">127.0.0.1:{row.published}</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{row.serves}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground">
					38924 continues the project's 38920+ block (38923 is the Floci
					console). The snippet publishes only 4580; the optional HTTPS listener
					and proxy take 38925 and 38926. Bind them to 127.0.0.1 only.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Persistence</h2>
				<p className="max-w-3xl text-muted-foreground">
					None. Subscriptions live as long as their sockets, as on AWS.
				</p>
			</section>
		</div>
	)
}
