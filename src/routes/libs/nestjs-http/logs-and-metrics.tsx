import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-http/logs-and-metrics')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Logs and metrics
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One log line and one metric per call, whatever its outcome; a stream
					adds a second pair when its body ends.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The log line</h2>
				<p className="text-muted-foreground">
					Written through LoggerService, so context fields apply. A call refused
					before it is sent logs too, with attempt: 0.
				</p>
				<CodeBlock
					code={`{"level":"info","message":"http request","client":"viacep","method":"GET",
 "path":"/01310100/json","status":200,"duration_milliseconds":182,"attempt":1,"request_id":"01J…"}`}
					filename="stdout"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					info on 2xx; warn on 4xx, range_not_satisfiable, url_not_allowed and
					aborts; error otherwise.
				</p>
				<p className="text-muted-foreground text-sm">
					No header is logged: a key can sit under any name. The idempotency key
					is no credential and is logged as idempotency_key. A failure adds
					error, status, timeout_milliseconds, retry_after_milliseconds or
					cause.
				</p>
				<p className="text-muted-foreground text-sm">
					This line is the failure's record: the thrown error is marked logged,
					so AppErrorTransform does not log it again.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A secret in the path
				</h2>
				<p className="text-muted-foreground">
					The query string and fragment never reach the log. For a secret in the
					path, set logPath on the client or route on the call.
				</p>
				<p className="text-muted-foreground text-sm">
					An absolute URL logs host and no path, unless a route or a logPath
					function puts one back.
				</p>
				<CodeBlock
					code={`HttpModule.forFeature('slack', { baseUrl: 'https://hooks.slack.com', logPath: false })
HttpModule.forFeature('telegram', {
  baseUrl: 'https://api.telegram.org',
  logPath: (path) => path.replace(/^\\/bot[^/]+/, '/bot***'),
})

await this.httpClient.get(\`/v1/customers/\${id}\`, { route: '/v1/customers/:id' })`}
					filename="log path"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Circuit transitions
				</h2>
				<p className="text-muted-foreground">
					Each transition adds one line: warn when the circuit opens, info when
					it half-opens or closes.
				</p>
				<CodeBlock
					code={`{"level":"warn","message":"http circuit","client":"stripe","from":"closed","state":"open"}
{"level":"info","message":"http circuit","client":"stripe","from":"open","state":"half-open"}
{"level":"info","message":"http circuit","client":"stripe","from":"half-open","state":"closed"}`}
					filename="stdout"
					language="json"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The metric</h2>
				<CodeBlock
					code={`metrics.duration('HttpRequest', duration_milliseconds, {
  client: 'viacep',
  method: 'GET',
  status: '200', // or the error code: 'http.timeout', 'http.circuit_open', …
})`}
					filename="per call"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					nestjs-observability is an optional peer: without ObservabilityModule
					the client calls normally, with no metric.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A stream's two lines
				</h2>
				<p className="text-muted-foreground">
					http request and HttpRequest come at the headers,
					duration_milliseconds to them. http stream and HttpStream come once,
					when the body ends.
				</p>
				<CodeBlock
					code={`{"level":"info","message":"http stream","client":"signed_urls","method":"GET",
 "host":"bucket.s3.amazonaws.com","status":206,"bytes":734003200,"duration_milliseconds":58210}`}
					filename="stdout"
					language="json"
				/>
				<CodeBlock
					code={`read to the end        info
reader cancel()        info, cancelled: true
stream's signal fired  warn, error: 'aborted'
http.idle_timeout      error, idle_timeout_milliseconds
http.unreachable       error, cause: 'ECONNRESET'`}
					filename="levels"
					language="bash"
				/>
				<CodeBlock
					code={`import { HTTP_METRIC, HTTP_STREAM_METRIC } from '@turystack/nestjs-http'

metrics.duration(HTTP_STREAM_METRIC, duration_milliseconds, { // 'HttpStream'
  client: 'signed_urls',
  outcome: 'complete', // 'cancelled' or the error code
})
// HTTP_METRIC is 'HttpRequest'`}
					filename="stream metric"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					An abandoned body never writes its stream line: read it to the end or
					cancel() it.
				</p>
				<p className="text-muted-foreground text-sm">
					The lines are typed as HttpLogLine and HttpStreamLogLine, both
					exported.
				</p>
			</div>
		</div>
	)
}
