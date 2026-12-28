import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-http/http-client')({
	component: Page,
})

const callOptions = [
	{
		description: '4xx returned as a response, not thrown.',
		name: 'accept',
		required: false,
		type: 'readonly number[]',
	},
	{
		description: 'Plain object or array is sent as JSON.',
		name: 'body',
		required: false,
		type: 'unknown',
	},
	{
		description: 'Appended to the path; null and undefined dropped.',
		name: 'query',
		required: false,
		type: 'HttpQuery',
	},
	{
		description: 'Merged over the client headers.',
		name: 'headers',
		required: false,
		type: 'Record<string, string>',
	},
	{
		description: 'Anything with safeParse, e.g. Zod; types res.data.',
		name: 'schema',
		required: false,
		type: 'HttpResponseSchema<T>',
	},
	{
		description: 'Budget of one attempt, in milliseconds.',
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
		description: 'Key of this operation; overrides auto.',
		name: 'idempotencyKey',
		required: false,
		type: 'string',
	},
	{
		description: 'Cancels the call and the wait between attempts.',
		name: 'signal',
		required: false,
		type: 'AbortSignal',
	},
	{
		description: "Path template, e.g. '/v1/customers/:id', logged instead.",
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
					HttpClient
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One named client. Every call runs through its circuit, retry and
					timeout.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import {
  HttpClient,
  InjectHttpClient,
  type HttpRequestOptions,
  type HttpResponse,
  type HttpStreamOptions,
  type HttpStreamResponse,
} from '@turystack/nestjs-http'

InjectHttpClient(name: HttpClientName): PropertyDecorator & ParameterDecorator

class HttpClient {
  readonly name: string
  get<T>(path: string, options?: HttpRequestOptions<T>): Promise<HttpResponse<T>>
  post<T>(path: string, options?: HttpRequestOptions<T>): Promise<HttpResponse<T>>
  put<T>(path: string, options?: HttpRequestOptions<T>): Promise<HttpResponse<T>>
  patch<T>(path: string, options?: HttpRequestOptions<T>): Promise<HttpResponse<T>>
  delete<T>(path: string, options?: HttpRequestOptions<T>): Promise<HttpResponse<T>>
  head(path: string, options?: HttpRequestOptions<undefined>): Promise<HttpResponse<undefined>>
  request<T>(method: HttpMethod, path: string, options?: HttpRequestOptions<T>): Promise<HttpResponse<T>>
  stream(path: string, options?: HttpStreamOptions): Promise<HttpStreamResponse>
  circuitState(origin?: string): CircuitState | undefined // undefined when circuitBreaker is false
}
// path: a path under baseUrl, or an absolute URL on a client with absoluteUrls

type HttpResponse<T> = { status: number; headers: Headers; data: T }
type HttpResponseSchema<T> = { safeParse(data: unknown): { success: true; data: T } | { success: false; error: unknown } }`}
					filename="http.client.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HttpRequestOptions
				</h2>
				<PropsTable props={callOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`const response = await this.httpClient.get(\`/\${zip_code}/json\`, { schema: viaCepResponseSchema })
response.data.logradouro // typed from the schema

await this.httpClient.post('/payment_intents', { body, idempotencyKey: payment.payment_id, schema })
await this.httpClient.post('/refunds', { body, retry: false })
await this.httpClient.get(\`/v1/customers/\${id}\`, { route: '/v1/customers/:id' })`}
					filename="calls.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Expected error statuses
				</h2>
				<p className="text-muted-foreground">
					Stripe declines a card with a 402. List it in accept and it returns as
					a response, parsed by schema, never retried or counted.
				</p>
				<CodeBlock
					code={`const intentSchema = z.union([
  z.object({ id: z.string(), status: z.literal('succeeded') }),
  z.object({ error: z.object({ code: z.literal('card_declined'), decline_code: z.string() }) }),
])

const response = await this.httpClient.post('/payment_intents', { body, accept: [402], schema: intentSchema })
if (response.status === 402) return declined(response.data)`}
					filename="stripe.adapter.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Only 400–499: a 2xx, 3xx or 5xx fails the boot, or the call with
					http.invalid_request.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Inject it, never new it per call
				</h2>
				<p className="text-muted-foreground">
					The circuit lives in the instance. A client built per call starts
					closed every time, so the breaker never opens.
				</p>
				<CodeBlock
					code={`// right: one client, its circuit kept across calls
constructor(@InjectHttpClient('stripe') private readonly httpClient: HttpClient) {}

// wrong: a fresh, closed circuit on every call
const http = new HttpClient(options, deps)`}
					filename="stripe.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Response body</h2>
				<p className="text-muted-foreground">
					JSON when the response says so, text otherwise. With a schema, a body
					that does not match fails as http.invalid_response.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Resilience per client
				</h2>
				<CodeBlock
					code={`circuit breaker   one per client instance, private to it; 5xx, timeouts
                  and network errors count, 4xx does not
  retry           only the methods in retry.methods, transient failures only
    timeout       per attempt, and the request is aborted, not abandoned`}
					filename="nesting"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					Built on retry, withTimeout and circuitBreaker from nestjs-resilience,
					under the same option names.
				</p>
				<p className="text-muted-foreground text-sm">
					An absolute URL gets a circuit per origin: read it with
					circuitState(origin).
				</p>
			</div>
		</div>
	)
}
