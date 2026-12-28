import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute(
	'/libs/aws-appsync-events-emulator/authorizer',
)({
	component: Page,
})

/** Read from `aws-appsync-events-emulator/README.md`, "The Lambda authorizer". */
const refusals = [
	'a throw (X-Amz-Function-Error)',
	'a non-2xx answer',
	'a timeout (LAMBDA_TIMEOUT_MILLISECONDS, 10 s by default)',
	'an unreachable endpoint',
	'an answer that is not JSON',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Setup</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Lambda authorizer
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					AWS_LAMBDA calls the authorizer as AppSync does, through the standard
					Lambda Invoke API. Floci, AWS and any Invoke-compatible endpoint all
					work.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The call</h2>
				<CodeBlock
					code="POST {LAMBDA_ENDPOINT}/2015-03-31/functions/{name}/invocations"
					filename="Invoke"
					language="text"
				/>
				<p className="max-w-3xl text-muted-foreground">
					It is signed with SigV4 for lambda, using LAMBDA_ACCESS_KEY_ID /
					LAMBDA_SECRET_ACCESS_KEY (test / test by default, as Floci takes).
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A token that does not match LAMBDA_AUTHORIZER_VALIDATION_EXPRESSION is
					refused without invoking.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The event</h2>
				<p className="max-w-3xl text-muted-foreground">
					It is AppSync's shape:
				</p>
				<CodeBlock
					code={`{ authorizationToken, requestContext: { apiId, accountId, requestId, operation, channelNamespaceName, channel }, requestHeaders }`}
					filename="event"
					language="text"
				/>
				<ul className="max-w-3xl space-y-2 text-muted-foreground">
					<li>The channel and namespace are null on EVENT_CONNECT.</li>
					<li>
						channel is normalized with its leading slash (/chat/* for a wildcard
						subscription).
					</li>
					<li>
						requestHeaders are the HTTP request's headers, or the WebSocket
						authorization object.
					</li>
					<li>accountId is ACCOUNT_ID (000000000000 by default).</li>
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The answer</h2>
				<p className="max-w-3xl text-muted-foreground">
					isAuthorized must be exactly true. handlerContext is logged; there are
					no handlers.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A failure refuses and is not cached:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{refusals.map((entry) => (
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

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The cache</h2>
				<p className="max-w-3xl text-muted-foreground">
					The answer is cached for ttlOverride seconds, else
					authorizerResultTtlInSeconds (LAMBDA_AUTHORIZER_TTL_SECONDS), capped
					at 3600. 0 means no cache.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The key is the API, operation, token and channel. There is no channel
					for EVENT_CONNECT, and a wildcard counts as written. Refusals are
					cached too.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Deploying it into Floci
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The function is the workers' bundle of createRealtimeAuthorizer(…),
					the same one{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/infra"
					>
						@turystack/infra
					</Link>{' '}
					deploys as &lt;stage&gt;-&lt;project&gt;-realtime-authorizer-fn.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					nestjs-events local creates the event handlers in Floci, but not the
					realtime authorizer. So create it once per Floci volume, with Floci's
					own CLI or the host's pointed at Floci:
				</p>
				<CodeBlock
					code={`# The workers' realtime authorizer bundle (realtime.authorizer.bundle in the infra declaration), zipped.
cd apps/workers/dist && zip -r /tmp/realtime-authorizer.zip .

env -u AWS_PROFILE AWS_ENDPOINT_URL=http://127.0.0.1:38921 AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test \\
  AWS_REGION=us-east-1 AWS_CONFIG_FILE=/dev/null AWS_SHARED_CREDENTIALS_FILE=/dev/null \\
  aws lambda create-function \\
    --function-name e2e-acme-realtime-authorizer-fn \\
    --runtime nodejs24.x \\
    --handler <bundle file without extension>.handler \\
    --role arn:aws:iam::000000000000:role/realtime-authorizer \\
    --zip-file fileb:///tmp/realtime-authorizer.zip \\
    --environment 'Variables={DATABASE_URL=…,…}'   # the keys realtime.authorizer.environment declares`}
					filename="terminal"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Then set LAMBDA_AUTHORIZER_FUNCTION to its ARN (or just its name).
					Floci runs the function as a sibling container on the compose network,
					so it reaches Postgres as postgres:5432.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A later code change is aws lambda update-function-code --function-name
					… --zip-file ….
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">On real AWS</h2>
				<p className="max-w-3xl text-muted-foreground">
					Any other Invoke-compatible endpoint works the same way. On AWS, set
					LAMBDA_ENDPOINT=https://lambda.&lt;region&gt;.amazonaws.com with real
					credentials.
				</p>
			</section>
		</div>
	)
}
