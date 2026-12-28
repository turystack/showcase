import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-http/stream')({
	component: Page,
})

const streamOptions = [
	{
		description: "Headers of this call, e.g. range: 'bytes=1048576-'.",
		name: 'headers',
		required: false,
		type: 'Record<string, string>',
	},
	{
		default: '30000',
		description: 'Most ms of silence between chunks; overrides client.',
		name: 'idleTimeout',
		required: false,
		type: 'number',
	},
	{
		description: 'Budget of one attempt until the headers, in ms.',
		name: 'timeout',
		required: false,
		type: 'number',
	},
	{
		description: 'Backoff override; false disables retry.',
		name: 'retry',
		required: false,
		type: 'HttpCallRetryOptions | false',
	},
	{
		description: 'Cancels the call and the body while it is read.',
		name: 'signal',
		required: false,
		type: 'AbortSignal',
	},
	{
		description: 'Appended to the path; null and undefined dropped.',
		name: 'query',
		required: false,
		type: 'HttpQuery',
	},
	{
		description: 'Path template, logged in place of the path.',
		name: 'route',
		required: false,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Streaming a body
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					stream GETs a body without reading it: it resolves at the headers,
					with the body as a ReadableStream.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import type {
  HttpStreamOptions,
  HttpStreamResponse,
} from '@turystack/nestjs-http'

stream(path: string, options?: HttpStreamOptions): Promise<HttpStreamResponse>

type HttpStreamResponse = {
  body: ReadableStream<Uint8Array> // read it to the end or cancel() it
  headers: Headers                 // content-range, content-length, etag
  status: number                   // 206 for a range honoured, 200 for the whole body
}`}
					filename="http.client.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HttpStreamOptions
				</h2>
				<PropsTable props={streamOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Resume a download
				</h2>
				<p className="text-muted-foreground">
					Ask a Range from the next offset. A 200 means the provider ignored it:
					the whole body follows.
				</p>
				<CodeBlock
					code={`const response = await this.httpClient.stream(signedUrl, {
  headers: { range: \`bytes=\${offset}-\` },
  idleTimeout: 60_000,
})
if (response.status === 200 && offset > 0) offset = 0
await response.body.pipeTo(destination)`}
					filename="download.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Two phases, two policies
				</h2>
				<CodeBlock
					code={`until the headers   a call like any other: timeout per attempt,
                    GET retry policy, the circuit counts failures
after the headers   never retried, never counted: the body is the caller's
                    no budget for the whole body, only idleTimeout`}
					filename="phases"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The idle timer runs only while the reader waits, so a reader busy
					uploading the previous part never trips it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How a body ends</h2>
				<CodeBlock
					code={`silence over idleTimeout   http.idle_timeout, connection closed
connection breaks          http.unreachable, cause 'ECONNRESET'
provider answers 416       http.range_not_satisfiable, never retried
caller's signal fires      next read fails with the signal's reason`}
					filename="outcomes"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The bytes already read stand: resume with a Range. On a 416, size is
					the length; an offset equal to it is complete.
				</p>
				<p className="text-muted-foreground text-sm">
					Read the body to the end or cancel() it: an abandoned body holds its
					connection and never logs its end.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Bytes as stored</h2>
				<p className="text-muted-foreground">
					stream sends accept-encoding: identity unless the call or client sets
					one, so a Range counts the stored bytes.
				</p>
				<p className="text-muted-foreground text-sm">
					Any 2xx succeeds. The client's accept does not apply; idleTimeout must
					be positive or the call fails as invalid.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Two log lines</h2>
				<p className="text-muted-foreground">
					http request at the headers, http stream when the body ends. The query
					string is never logged.
				</p>
				<CodeBlock
					code={`{"level":"info","message":"http request","client":"signed_urls","method":"GET",
 "host":"bucket.s3.amazonaws.com","status":206,"duration_milliseconds":41,"attempt":1}
{"level":"info","message":"http stream","client":"signed_urls","method":"GET",
 "host":"bucket.s3.amazonaws.com","status":206,"bytes":734003200,"duration_milliseconds":58210}`}
					filename="stdout"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					See Logs and metrics for the stream line's levels and the HttpStream
					metric.
				</p>
			</div>
		</div>
	)
}
