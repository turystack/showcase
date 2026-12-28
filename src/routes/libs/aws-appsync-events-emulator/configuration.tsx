import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/aws-appsync-events-emulator/configuration',
)({
	component: Page,
})

/** Every table below is read from `aws-appsync-events-emulator/README.md`, "Environment variables". */
const portsAndTls = [
	{
		default: 'none',
		description: 'A JSON file of the shape below.',
		name: 'CONFIG_FILE',
		type: 'path',
	},
	{
		default: '4580',
		description: 'HTTP and ws://. 0 picks a free port.',
		name: 'HTTP_PORT',
		type: 'port',
	},
	{
		default: 'none',
		description:
			'HTTPS and wss://. In the image, a certificate is generated into TLS_DIRECTORY (default /certificates) on first start unless TLS_CERTIFICATE_FILE is set.',
		name: 'HTTPS_PORT',
		type: 'port',
	},
	{
		default: 'none',
		description: 'The CONNECT proxy, for HTTPS_PROXY. Needs HTTPS_PORT.',
		name: 'PROXY_PORT',
		type: 'port',
	},
	{
		default: 'true',
		description:
			'Tunnel non-API hosts to where they point. false refuses them (403).',
		name: 'PROXY_PASSTHROUGH',
		type: 'boolean',
	},
	{
		default: 'none',
		description: 'PEM files for HTTPS_PORT.',
		name: 'TLS_CERTIFICATE_FILE / TLS_KEY_FILE',
		type: 'path',
	},
	{
		default: 'none',
		description: 'Extra names for the generated certificate, comma-separated.',
		name: 'TLS_HOSTNAMES',
		type: 'string[]',
	},
	{
		default: '0.0.0.0',
		description: 'Where every listener binds.',
		name: 'BIND_ADDRESS',
		type: 'address',
	},
]

const api = [
	{
		default: 'us-east-1',
		description:
			"The API's region. It is checked against the SigV4 scope in strict and filled into {region}.",
		name: 'REGION',
		type: 'string',
	},
	{
		default: '000000000000',
		description: 'requestContext.accountId of the authorizer event.',
		name: 'ACCOUNT_ID',
		type: 'string',
	},
	{
		default: 'local',
		description: "The API's id (env-defined API).",
		name: 'API_ID',
		type: 'string',
	},
	{
		default: 'none',
		description:
			'Its channel namespaces, comma-separated. This defines the env API.',
		name: 'NAMESPACES',
		type: 'string[]',
	},
]

const authModes = [
	{
		default: 'AWS_LAMBDA',
		description: 'Comma-separated API_KEY, AWS_IAM, AWS_LAMBDA.',
		name: 'CONNECTION_AUTH_MODES',
		type: 'mode[]',
	},
	{
		default: 'AWS_IAM',
		description: 'Default publish modes of every namespace.',
		name: 'PUBLISH_AUTH_MODES',
		type: 'mode[]',
	},
	{
		default: 'AWS_LAMBDA',
		description: 'Default subscribe modes of every namespace.',
		name: 'SUBSCRIBE_AUTH_MODES',
		type: 'mode[]',
	},
	{
		default: 'none',
		description: 'Values x-api-key may carry, comma-separated.',
		name: 'API_KEYS',
		type: 'string[]',
	},
]

const lambdaAuthorizer = [
	{
		default: 'none',
		description:
			"The authorizer's ARN (…:function:name[:qualifier]) or name. It also overrides the file's authorizerUri.",
		name: 'LAMBDA_AUTHORIZER_FUNCTION',
		type: 'string',
	},
	{
		default: '0 (AWS default)',
		description: 'authorizerResultTtlInSeconds, 0 to 3600.',
		name: 'LAMBDA_AUTHORIZER_TTL_SECONDS',
		type: 'seconds',
	},
	{
		default: 'none',
		description:
			'identityValidationExpression. A token that does not match is refused without invoking.',
		name: 'LAMBDA_AUTHORIZER_VALIDATION_EXPRESSION',
		type: 'regex',
	},
	{
		default: 'http://localhost:4566',
		description:
			"The Lambda Invoke API's base URL (http://floci:4566 in compose).",
		name: 'LAMBDA_ENDPOINT',
		type: 'url',
	},
	{
		default: 'test / test / none',
		description: 'What the Invoke call is signed with.',
		name: 'LAMBDA_ACCESS_KEY_ID / LAMBDA_SECRET_ACCESS_KEY / LAMBDA_SESSION_TOKEN',
		type: 'string',
	},
	{
		default: '10000',
		description: "AWS's standard authorizer timeout. A timeout refuses.",
		name: 'LAMBDA_TIMEOUT_MILLISECONDS',
		type: 'ms',
	},
]

const signature = [
	{
		default: 'shape',
		description:
			'strict: full SigV4 check against SIGV4_CREDENTIALS, the region and a 15-minute skew. shape: the Authorization header must parse as SigV4 for appsync, sign host and x-amz-date, and carry a well-formed x-amz-date; no crypto. off: IAM modes take anything, even unsigned.',
		name: 'SIGV4_VERIFY',
		type: "'strict' | 'shape' | 'off'",
	},
	{
		default: 'test:test',
		description:
			'accessKeyId:secretAccessKey pairs that strict accepts, comma-separated.',
		name: 'SIGV4_CREDENTIALS',
		type: 'string[]',
	},
]

const routing = [
	{
		default: 'single',
		description:
			'single: any host is the first API. host: the API is named by the host (see HOST_TEMPLATES).',
		name: 'API_ROUTING',
		type: "'single' | 'host'",
	},
	{
		default:
			'{apiId}.appsync-api.{region}.amazonaws.com, {apiId}.appsync-realtime-api.{region}.amazonaws.com, {apiId}.appsync-api.localhost, {apiId}.appsync-realtime-api.localhost',
		description:
			'Comma-separated. {apiId} captures the id, {region} is REGION, * is one label. They also decide what the proxy intercepts.',
		name: 'HOST_TEMPLATES',
		type: 'string[]',
	},
]

const webSocket = [
	{
		default: '60000',
		description: 'How often ka is sent.',
		name: 'KEEP_ALIVE_INTERVAL_MILLISECONDS',
		type: 'ms',
	},
	{
		default: '300000',
		description: 'connectionTimeoutMs of connection_ack.',
		name: 'CONNECTION_TIMEOUT_MILLISECONDS',
		type: 'ms',
	},
	{
		default: '86400000',
		description: 'A socket is closed after this (24 h, as on AWS).',
		name: 'MAXIMUM_CONNECTION_DURATION_MILLISECONDS',
		type: 'ms',
	},
	{
		default: 'string',
		description:
			'string: "event": "<JSON text>". array: "event": ["<JSON text>"]. See the protocol page.',
		name: 'DATA_EVENT_FORMAT',
		type: "'string' | 'array'",
	},
	{
		default: 'frame',
		description:
			'frame: a refused connect opens, answers connection_error and closes (1008). http: the handshake gets 401.',
		name: 'CONNECTION_DENIAL',
		type: "'frame' | 'http'",
	},
]

const groups = [
	{
		lead: 'The listeners, and the certificate behind HTTPS_PORT.',
		props: portsAndTls,
		title: 'Ports and TLS',
	},
	{
		lead: 'The env-defined API. NAMESPACES is what creates it.',
		props: api,
		title: 'API',
	},
	{
		lead: 'Which modes connect, publish and subscribe. Namespaces take the publish and subscribe defaults.',
		props: authModes,
		title: 'Auth modes',
	},
	{
		lead: 'The AWS_LAMBDA authorizer, called through the Lambda Invoke API.',
		props: lambdaAuthorizer,
		title: 'Lambda authorizer',
	},
	{
		lead: 'How much of an IAM signature is checked.',
		props: signature,
		title: 'SigV4 mode',
	},
	{
		lead: 'How a request finds its API.',
		props: routing,
		title: 'Routing',
	},
	{
		lead: 'The realtime connection.',
		props: webSocket,
		title: 'WebSocket',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Setup</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Configuration
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The settings are read in this order, later ones winning: the defaults,
					the JSON file CONFIG_FILE names, then the environment variables.
				</p>
				<p className="mt-2 max-w-3xl text-muted-foreground">
					The API comes from the file's apis or, without them, from the
					environment (NAMESPACES and the rest). An invalid configuration stops
					the start and lists every problem.
				</p>
			</div>

			{groups.map((group) => (
				<section
					className="space-y-4"
					key={group.title}
				>
					<h2 className="font-display font-semibold text-xl">{group.title}</h2>
					<p className="max-w-3xl text-muted-foreground">{group.lead}</p>
					<PropsTable props={group.props} />
				</section>
			))}

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Configuration file
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The file mirrors AppSync's own CreateApi / CreateChannelNamespace
					shapes (EventConfig, AuthProvider, AuthMode, LambdaAuthorizerConfig),
					so an infra declaration maps onto it one to one.
				</p>
				<CodeBlock
					code={`{
  "region": "us-east-1",
  "accountId": "000000000000",
  "routing": { "mode": "host" },
  "lambda": { "endpoint": "http://floci:4566" },
  "apis": [
    {
      "apiId": "local",
      "apiKeys": ["da2-local"],
      "eventConfig": {
        "authProviders": [
          { "authType": "AWS_IAM" },
          {
            "authType": "AWS_LAMBDA",
            "lambdaAuthorizerConfig": {
              "authorizerUri": "arn:aws:lambda:us-east-1:000000000000:function:e2e-acme-realtime-authorizer-fn",
              "authorizerResultTtlInSeconds": 0
            }
          },
          { "authType": "API_KEY" }
        ],
        "connectionAuthModes": [{ "authType": "AWS_LAMBDA" }],
        "defaultPublishAuthModes": [{ "authType": "AWS_IAM" }],
        "defaultSubscribeAuthModes": [{ "authType": "AWS_LAMBDA" }]
      },
      "channelNamespaces": [
        { "name": "user" },
        { "name": "chat" },
        { "name": "public", "subscribeAuthModes": [{ "authType": "API_KEY" }] }
      ]
    }
  ]
}`}
					filename="emulator.json"
					language="json"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					There is no control plane (CreateApi, GetApi, …). The configuration is
					declarative and read once at start.
				</p>
			</section>
		</div>
	)
}
