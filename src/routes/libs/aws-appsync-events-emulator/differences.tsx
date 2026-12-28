import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
	'/libs/aws-appsync-events-emulator/differences',
)({
	component: Page,
})

/** Read from `aws-appsync-events-emulator/README.md`, "Differences from AWS". */
const differences = [
	{
		body: [
			'No AMAZON_COGNITO_USER_POOLS or OPENID_CONNECT; a configuration naming them is refused.',
			'No IAM policy evaluation: a valid (or, in shape, well-formed) signature is enough for every operation.',
		],
		title: 'Authorization modes',
	},
	{
		body: [
			'No namespace handlers (onPublish / onSubscribe) and no data source integrations.',
			'handlerContext is only logged.',
		],
		title: 'Handlers and data sources',
	},
	{
		body: [
			'shape (the default) checks no cryptography.',
			'strict checks keys only against SIGV4_CREDENTIALS, not against IAM.',
			'x-amz-security-token is signed when present but never validated.',
		],
		title: 'SigV4',
	},
	{
		body: [
			'None: no API keys lifecycle or expiry, no custom domains.',
			'Configuration changes need a restart, so there is no propagation delay.',
		],
		title: 'Control plane',
	},
	{
		body: [
			'Nothing is persisted, there is no replay or ordering guarantee across connections, and no throttling.',
			'Only the per-publish limits are enforced (5 events, 240 KB, the channel rules).',
		],
		title: 'Persistence and limits',
	},
	{
		body: [
			"Messages of one connection are handled strictly one after the other: a slow authorizer call delays that connection's next frames.",
			'AWS may process them concurrently.',
		],
		title: 'Message handling',
	},
	{
		body: [
			'wss:// and https:// need HTTPS_PORT, and the certificate is self-signed.',
			'The default setup uses plain http:// and ws://; the proxy (PROXY_PORT) is only for a client that insists on an AWS-shaped https host.',
		],
		title: 'TLS',
	},
	{
		body: [
			'The inferred rows of the protocol table (refused connect, data.event shape, WebSocket errorTypes) can differ from AWS.',
			'Each one is a setting or a single place in the code.',
		],
		title: 'Inferred behaviour',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Differences from AWS
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					What the emulator leaves out or does differently. Everything else
					follows AppSync's wire contract.
				</p>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				{differences.map((difference) => (
					<section
						className="space-y-2 rounded-lg border border-border p-5"
						key={difference.title}
					>
						<h2 className="font-display font-semibold text-lg">
							{difference.title}
						</h2>
						{difference.body.map((line) => (
							<p
								className="text-muted-foreground text-sm"
								key={line}
							>
								{line}
							</p>
						))}
					</section>
				))}
			</div>
		</div>
	)
}
