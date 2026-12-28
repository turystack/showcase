import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/aws-appsync-events-emulator/protocol',
)({
	component: Page,
})

/** Read from `aws-appsync-events-emulator/README.md`, "What it implements". */
const httpErrors = [
	{
		answer: '401 UnauthorizedException, no message',
		case: 'No credential for the allowed modes, or unknown namespace',
	},
	{
		answer:
			'401 UnauthorizedException "You are not authorized to make this call."',
		case: 'Wrong API key, or the Lambda refused',
	},
	{
		answer: '400 BadRequestException "Invalid Channel Format"',
		case: 'Invalid channel (wildcard, space, 6 segments, …)',
	},
	{
		answer: '400 BadRequestException "Input exceeded 5 event limit"',
		case: '6+ events',
	},
	{
		answer: '400 BadRequestException "Missing channel" / "Missing events"',
		case: 'channel / events missing',
	},
	{
		answer:
			'400 SerializationException (message written first): "Unable to parse request body" / "Expected list or null" / "Start of structure or map found where not expected."',
		case: 'Body not JSON / events not a list / an event not a string',
	},
	{
		answer:
			'400 BadRequestException "The request signature we calculated does not match…"',
		case: 'strict: signature mismatch',
	},
	{
		answer:
			'403 UnrecognizedClientException / InvalidSignatureException; 403 IncompleteSignatureException',
		case: 'strict: unknown key / date out of skew; malformed SigV4',
	},
	{
		answer: '404 UnknownOperationException "Unknown Operation Request."',
		case: 'Other path or method',
	},
	{
		answer: '404 ResourceNotFoundException "Unable to find the Api."',
		case: 'API_ROUTING=host, host names no API',
	},
]

/** Read from the README, "What it implements", WebSocket. */
const frames = [
	{
		answer: '{"type":"connection_ack","connectionTimeoutMs":300000}',
		frame: 'connection_init (optional)',
		notes:
			'{"type":"ka"} follows every interval. It starts at the ack, or at the first subscribe or publish when there was no init.',
	},
	{
		answer:
			'subscribe_success {id} or subscribe_error {id, errors:[{errorType, message}]}',
		frame: 'subscribe {id, channel, authorization}',
		notes:
			'The id must match ^[a-zA-Z0-9-_+]{1,128}$ and be unique on the connection. The authorization goes through EVENT_SUBSCRIBE with the namespace’s subscribe modes.',
	},
	{
		answer:
			'unsubscribe_success {id}, or unsubscribe_error with UnknownOperationError "Unknown operation id <id>"',
		frame: 'unsubscribe {id}',
		notes: '',
	},
	{
		answer:
			'publish_success {id, successful, failed} or publish_error {id, errors}',
		frame: 'publish {id, channel, events, authorization}',
		notes:
			'It goes through the namespace’s publish modes, so where only IAM publishes, a client with a Lambda token is refused (UnauthorizedException).',
	},
	{
		answer:
			'{"type":"error","errors":[{"errorType":"UnsupportedOperation",…}]}',
		frame: 'any other type',
		notes: '',
	},
]

type Source = {
	label: string
	url?: string
}

const protocolPage =
	'https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-websocket-protocol.html'
const authorizationPage =
	'https://docs.aws.amazon.com/appsync/latest/eventapi/configure-event-api-auth.html'
const ministack2264 = 'https://github.com/ministackorg/ministack/pull/2264'
const ministack2400 = 'https://github.com/ministackorg/ministack/pull/2400'

/** Read from the README, "Confirmed and inferred protocol facts". */
const facts: {
	fact: string
	inferred: boolean
	sources: Source[]
	status: string
}[] = [
	{
		fact: 'Subprotocols aws-appsync-event-ws + header-<base64url JSON>; host is the HTTP endpoint’s',
		inferred: false,
		sources: [
			{
				label: 'WebSocket protocol',
				url: protocolPage,
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'connection_init optional; connection_ack with connectionTimeoutMs 300000; ka every 60 s; 24 h maximum connection',
		inferred: false,
		sources: [
			{
				label: 'WebSocket protocol',
				url: protocolPage,
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'subscribe / subscribe_success / subscribe_error {errors:[{errorType,message}]}; unsubscribe_success; unsubscribe_error UnknownOperationError "Unknown operation id …"; publish_success {successful:[{identifier,index}], failed}; publish_error; broadcast_error',
		inferred: false,
		sources: [
			{
				label: 'WebSocket protocol',
				url: protocolPage,
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'id pattern ^[a-zA-Z0-9-_+]{1,128}$; channel regex (1–5 segments of 1–50 alnum + dash, case-sensitive); ≤ 5 events, each a stringified JSON value',
		inferred: false,
		sources: [
			{
				label: 'WebSocket protocol',
				url: protocolPage,
			},
			{
				label: 'Publish via HTTP',
				url: 'https://docs.aws.amazon.com/appsync/latest/eventapi/publish-http.html',
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'IAM over WebSocket signs POST <http endpoint>/event with body {} (connect), {"channel":…} (subscribe), {"channel":…,"events":…} (publish)',
		inferred: false,
		sources: [
			{
				label: 'WebSocket protocol',
				url: protocolPage,
			},
		],
		status:
			'Confirmed (shape); the exact publish body serialization is inferred',
	},
	{
		fact: 'Wildcard * only at the end of a channel path',
		inferred: false,
		sources: [
			{
				label: 'Create an Event API tutorial',
				url: 'https://docs.aws.amazon.com/appsync/latest/eventapi/create-event-api-tutorial.html',
			},
		],
		status: 'Confirmed',
	},
	{
		fact: '/ns/* matches any depth below; not /ns itself',
		inferred: true,
		sources: [
			{
				label: 'Create an Event API tutorial',
				url: 'https://docs.aws.amazon.com/appsync/latest/eventapi/create-event-api-tutorial.html',
			},
		],
		status:
			'Depth inferred from the tutorial (a /default/* subscriber receives /default/greetings/tutorial); "not the prefix itself" is inferred',
	},
	{
		fact: 'Events of at most 240 KB',
		inferred: false,
		sources: [
			{
				label: 'Concepts',
				url: 'https://docs.aws.amazon.com/appsync/latest/eventapi/event-api-concepts.html',
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'Namespace = first segment; only declared namespaces publish or subscribe; per-namespace modes override API defaults',
		inferred: false,
		sources: [
			{
				label: 'Channel namespaces',
				url: 'https://docs.aws.amazon.com/appsync/latest/eventapi/channel-namespaces.html',
			},
			{
				label: 'Authorization',
				url: authorizationPage,
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'Lambda event shape; EVENT_CONNECT has null channel and namespace; isAuthorized / handlerContext (flat strings) / ttlOverride (0 = no cache); a throw or {} refuses; cache key API + operation + token (+ channel, a wildcard taken literally); identityValidationExpression checked before invoking; 10 s timeout',
		inferred: false,
		sources: [
			{
				label: 'Authorization, AWS_LAMBDA',
				url: authorizationPage,
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'authorizerResultTtlInSeconds defaults to 0 (no cache), maximum 3600; authorizerUri may be an ARN, a version ARN or an alias ARN',
		inferred: false,
		sources: [
			{
				label: 'LambdaAuthorizerConfig',
				url: 'https://docs.aws.amazon.com/appsync/latest/APIReference/API_LambdaAuthorizerConfig.html',
			},
		],
		status: 'Confirmed',
	},
	{
		fact: 'HTTP publish answers 200 {"failed":[],"successful":[{"identifier","index"}]}',
		inferred: false,
		sources: [
			{
				label: 'MiniStack #2264',
				url: ministack2264,
			},
		],
		status: 'Confirmed (AWS console example, measured)',
	},
	{
		fact: 'HTTP errors: 401 bare UnauthorizedException (no credential, unknown namespace, unsigned on IAM); 401 with "You are not authorized to make this call." (wrong key); 400 "Invalid Channel Format" (space, wildcard); 400 "Input exceeded 5 event limit"; 400 "Missing channel" / "Missing events"; SerializationException texts with message first; 404 UnknownOperationException / ResourceNotFoundException; x-amzn-ErrorType',
		inferred: false,
		sources: [
			{
				label: 'MiniStack #2264',
				url: ministack2264,
			},
			{
				label: '#2400',
				url: ministack2400,
			},
		],
		status: 'Confirmed (measured on AWS, 2026-10)',
	},
	{
		fact: 'Wrong SigV4 secret → 400 BadRequestException "The request signature we calculated does not match…"',
		inferred: false,
		sources: [
			{
				label: 'MiniStack #2400',
				url: ministack2400,
			},
		],
		status: 'Confirmed (measured)',
	},
	{
		fact: 'data.event is the event’s JSON text as a string, one data frame per event',
		inferred: true,
		sources: [
			{
				label: 'WebSocket protocol',
				url: protocolPage,
			},
			{
				label: 'AWS blog',
				url: 'https://aws.amazon.com/blogs/mobile/building-real-time-apps-with-aws-appsync-events-websocket-publishing/',
			},
		],
		status:
			'Inferred, and the guide disagrees. The guide’s one example shows "event": ["\\"my event content\\""] (an array). AWS’s own blog code reads JSON.parse(data.event), and other emulators send a string. Default string; DATA_EVENT_FORMAT=array gives the guide’s form. Both native runtimes read either.',
	},
	{
		fact: 'A refused connect: socket opens, connection_error {errors:[{errorType:"UnauthorizedException",message}]} after the first message, close 1008',
		inferred: true,
		sources: [
			{
				label: 'none',
			},
		],
		status:
			'Inferred. Not documented for Events. CONNECTION_DENIAL=http gives a 401 handshake instead. Both native runtimes handle both.',
	},
	{
		fact: 'WebSocket errorTypes for invalid channel (BadRequestException "Invalid Channel Format"), unknown namespace (UnauthorizedException), duplicated id (BadRequestException), unknown frame type (error / UnsupportedOperation), invalid JSON',
		inferred: true,
		sources: [
			{
				label: 'none',
			},
		],
		status: 'Inferred, mirrored from the HTTP answers',
	},
	{
		fact: 'Mode selection: x-api-key → API_KEY; SigV4 Authorization → IAM (when IAM is allowed); other Authorization → Lambda',
		inferred: true,
		sources: [
			{
				label: 'Authorization page',
				url: authorizationPage,
			},
		],
		status:
			'Inferred from the per-mode headers and the "circumventing SigV4 … as the Lambda token" note',
	},
	{
		fact: 'HTTP: event not valid JSON or over 240 KB → listed under failed with code / errorMessage',
		inferred: true,
		sources: [
			{
				label: 'none',
			},
		],
		status: 'Inferred (field names as MiniStack emits them, not AWS-measured)',
	},
	{
		fact: 'strict 403s (UnrecognizedClientException, InvalidSignatureException, IncompleteSignatureException)',
		inferred: true,
		sources: [
			{
				label: 'none',
			},
		],
		status: 'Inferred (generic AWS SigV4 errors, not measured on AppSync)',
	},
	{
		fact: 'requestHeaders content (the HTTP headers / the WS authorization object)',
		inferred: true,
		sources: [
			{
				label: 'Authorization page',
				url: authorizationPage,
			},
		],
		status: 'Inferred; the guide only shows {"header": "value"}',
	},
]

const headCell = 'px-4 py-3 text-left font-medium text-muted-foreground'

function rowClass(index: number, length: number) {
	return index < length - 1 ? 'border-border border-b align-top' : 'align-top'
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Protocol
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The HTTP publish and the realtime WebSocket, as the emulator answers
					them, and which of those answers AWS confirms.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HTTP publish, POST /event
				</h2>
				<CodeBlock
					code={`{ "channel": "/ns/a/b", "events": ["<JSON text>", …] }`}
					filename="POST /event"
					language="json"
				/>
				<ul className="max-w-3xl space-y-2 text-muted-foreground">
					<li>
						<span className="font-medium text-foreground">Limits.</span> 1 to 5
						events per publish. The channel has 1 to 5 segments, with an
						optional leading and trailing slash. A segment is 1 to 50 letters,
						digits and dashes, starting and ending with a letter or digit.
						Wildcards are refused.
					</li>
					<li>
						<span className="font-medium text-foreground">Namespace.</span> The
						namespace (first segment) must be declared.
					</li>
					<li>
						<span className="font-medium text-foreground">Authorization.</span>{' '}
						The credentials must name one of the namespace's publish modes:
						x-api-key → API_KEY; Authorization: AWS4-HMAC-SHA256 … → AWS_IAM;
						any other Authorization → AWS_LAMBDA (EVENT_PUBLISH).
					</li>
					<li>
						<span className="font-medium text-foreground">Success.</span> An
						event that is not valid JSON or is over 240 KB is listed under
						failed (code, errorMessage); the others are broadcast.
					</li>
				</ul>
				<CodeBlock
					code={`200 {"failed":[],"successful":[{"identifier":"<uuid>","index":0}]}`}
					filename="success"
					language="text"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Errors use AppSync's envelope{' '}
					<code className="text-sm">
						{'{"errors":[{"errorType", "message"?}]}'}
					</code>{' '}
					with x-amzn-ErrorType:
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[44rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50">
								<th className={headCell}>Case</th>
								<th className={headCell}>Answer</th>
							</tr>
						</thead>
						<tbody>
							{httpErrors.map((row, index) => (
								<tr
									className={rowClass(index, httpErrors.length)}
									key={row.case}
								>
									<td className="px-4 py-3 text-muted-foreground">
										{row.case}
									</td>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{row.answer}</code>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					WebSocket, /event/realtime
				</h2>
				<h3 className="font-display font-semibold text-lg">Handshake</h3>
				<ul className="max-w-3xl space-y-2 text-muted-foreground">
					<li>
						The client must offer aws-appsync-event-ws, which the server
						selects; otherwise the handshake gets 400.
					</li>
					<li>
						header-&lt;base64url(JSON)&gt; carries the authorization headers,
						which go through EVENT_CONNECT with the connection modes. A header-
						value that does not decode gets 400.
					</li>
					<li>
						In host routing, the API is read from the socket's Host, then from
						the host field of the authorization.
					</li>
				</ul>
				<h3 className="font-display font-semibold text-lg">Frames</h3>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[48rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50">
								<th className={headCell}>Client sends</th>
								<th className={headCell}>Server answers</th>
								<th className={headCell}>Notes</th>
							</tr>
						</thead>
						<tbody>
							{frames.map((row, index) => (
								<tr
									className={rowClass(index, frames.length)}
									key={row.frame}
								>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{row.frame}</code>
									</td>
									<td className="px-4 py-3">
										<code className="text-xs">{row.answer}</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{row.notes}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground">
					A subscribe channel may end in *, which matches every channel below at
					any depth: /chat/* hears /chat/a and /chat/a/b, not /chat.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Each published event reaches every matching subscription of every
					connection as its own data frame, in order. The publisher's own
					subscriptions are included.
				</p>
				<CodeBlock
					code={`{"type":"data","id":<subscription id>,"event":"<JSON text>"}`}
					filename="data"
					language="text"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Messages of one connection are handled in the order they arrive.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Hosts</h2>
				<p className="max-w-3xl text-muted-foreground">
					In single routing (the default), any host is the API. In host routing,
					HOST_TEMPLATES name it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Confirmed and inferred
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Confirmed means written in the AWS documentation, or measured against
					real AWS by the MiniStack pull requests cited. Inferred means chosen
					here without such a source.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[52rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50">
								<th className={headCell}>Fact</th>
								<th className={headCell}>Status</th>
								<th className={headCell}>Source</th>
							</tr>
						</thead>
						<tbody>
							{facts.map((row, index) => (
								<tr
									className={rowClass(index, facts.length)}
									key={row.fact}
								>
									<td className="px-4 py-3 text-foreground">{row.fact}</td>
									<td
										className={
											row.inferred
												? 'px-4 py-3 font-medium text-amber-600 dark:text-amber-400'
												: 'px-4 py-3 text-muted-foreground'
										}
									>
										{row.status}
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{row.sources.map((source, sourceIndex) => (
											<span key={source.label}>
												{sourceIndex > 0 && ', '}
												{source.url ? (
													<a
														className="text-lib hover:underline"
														href={source.url}
														rel="noreferrer"
														target="_blank"
													>
														{source.label}
													</a>
												) : (
													source.label
												)}
											</span>
										))}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}
