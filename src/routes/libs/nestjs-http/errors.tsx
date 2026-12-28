import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-http/errors')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Errors
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Every failure is an AppError with a stable http.* code and a human
					message.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Codes</h2>
				<CodeBlock
					code={`code                        status  class                         when
http.timeout                504     HttpTimeoutError              an attempt exceeded its budget
http.circuit_open           503     HttpCircuitOpenError          circuit open, call not sent
http.status                 502     HttpStatusError               provider answered outside 2xx
http.invalid_response       502     HttpInvalidResponseError      body broke the schema or JSON
http.unreachable            502     HttpUnreachableError          DNS, refused or reset, TLS
http.invalid_request        500     HttpInvalidRequestError       malformed or refused, not sent
http.idle_timeout           504     HttpIdleTimeoutError          a stream body went silent
http.range_not_satisfiable  502     HttpRangeNotSatisfiableError  416: Range past the end
http.url_not_allowed        422     HttpUrlNotAllowedError        absolute URL refused, not sent`}
					filename="codes"
					language="bash"
				/>
				<CodeBlock
					code={`{
  status_code: 502,
  code: 'http.status',
  message: 'The external service answered with an error.',
}

// on the error, and in the log line
error.client  // 'stripe'
error.status  // 503`}
					filename="API error body"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Handling a provider status
				</h2>
				<CodeBlock
					code={`import { HttpStatusError } from '@turystack/nestjs-http'

try {
  await this.httpClient.get(\`/customers/\${id}\`)
} catch (error) {
  if (error instanceof HttpStatusError && error.status === 404) {
    return undefined
  }
  throw error
}`}
					filename="customer.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The body never reaches the error
				</h2>
				<p className="text-muted-foreground">
					The API error body has no metadata. Details stay on plain fields of
					the error; the log writes them snake_case.
				</p>
				<CodeBlock
					code={`every http.* error            client                 // the HttpModule name
HttpStatusError               status, retryAfterMilliseconds?  // Retry-After on 429/503
HttpCircuitOpenError          retryAfterMilliseconds?          // time until a trial call
HttpTimeoutError              timeoutMilliseconds
HttpUnreachableError          cause?                           // 'ECONNREFUSED', …
HttpInvalidRequestError       cause?                           // HttpInvalidRequestCause
HttpIdleTimeoutError          idleTimeoutMilliseconds          // silence allowed
HttpRangeNotSatisfiableError  status, size?                    // 416, the resource's length
HttpUrlNotAllowedError        cause                            // HttpUrlNotAllowedCause`}
					filename="plain fields"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Causes</h2>
				<CodeBlock
					code={`type HttpInvalidRequestCause =
  | 'absolute_url'               // absolute URL, client without absoluteUrls
  | 'base_url_missing'           // a path, client without baseUrl
  | 'invalid_idle_timeout'       // stream idleTimeout not positive
  | 'invalid_url'                // absolute URL the parser cannot read
  | 'invalid_accept'             // accept outside 400–499
  | 'idempotency_header_missing' // idempotencyKey, no idempotency.header
  | 'stream_body'                // ReadableStream body: pass a Blob or buffer

type HttpUrlNotAllowedCause = 'credentials' | 'host' | 'private_host' | 'protocol'`}
					filename="http.errors.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					http.url_not_allowed is a 422: the refused URL is a link someone
					handed in, not one our code built.
				</p>
			</div>
		</div>
	)
}
