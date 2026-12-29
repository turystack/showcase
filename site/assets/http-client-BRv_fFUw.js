import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import{P as s}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const n=[{description:"4xx returned as a response, not thrown.",name:"accept",required:!1,type:"readonly number[]"},{description:"Plain object or array is sent as JSON.",name:"body",required:!1,type:"unknown"},{description:"Appended to the path; null and undefined dropped.",name:"query",required:!1,type:"HttpQuery"},{description:"Merged over the client headers.",name:"headers",required:!1,type:"Record<string, string>"},{description:"Anything with safeParse, e.g. Zod; types res.data.",name:"schema",required:!1,type:"HttpResponseSchema<T>"},{description:"Budget of one attempt, in milliseconds.",name:"timeout",required:!1,type:"number"},{description:"Backoff override; false disables retry.",name:"retry",required:!1,type:"HttpCallRetryOptions | false"},{description:"Key of this operation; overrides auto.",name:"idempotencyKey",required:!1,type:"string"},{description:"Cancels the call and the wait between attempts.",name:"signal",required:!1,type:"AbortSignal"},{description:"Path template, e.g. '/v1/customers/:id', logged instead.",name:"route",required:!1,type:"string"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"HttpClient"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"One named client. Every call runs through its circuit, retry and timeout."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import {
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
type HttpResponseSchema<T> = { safeParse(data: unknown): { success: true; data: T } | { success: false; error: unknown } }`,filename:"http.client.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"HttpRequestOptions"}),e.jsx(s,{props:n})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:"const response = await this.httpClient.get(`/${zip_code}/json`, { schema: viaCepResponseSchema })\nresponse.data.logradouro // typed from the schema\n\nawait this.httpClient.post('/payment_intents', { body, idempotencyKey: payment.payment_id, schema })\nawait this.httpClient.post('/refunds', { body, retry: false })\nawait this.httpClient.get(`/v1/customers/${id}`, { route: '/v1/customers/:id' })",filename:"calls.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Expected error statuses"}),e.jsx("p",{className:"text-muted-foreground",children:"Stripe declines a card with a 402. List it in accept and it returns as a response, parsed by schema, never retried or counted."}),e.jsx(t,{code:`const intentSchema = z.union([
  z.object({ id: z.string(), status: z.literal('succeeded') }),
  z.object({ error: z.object({ code: z.literal('card_declined'), decline_code: z.string() }) }),
])

const response = await this.httpClient.post('/payment_intents', { body, accept: [402], schema: intentSchema })
if (response.status === 402) return declined(response.data)`,filename:"stripe.adapter.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Only 400–499: a 2xx, 3xx or 5xx fails the boot, or the call with http.invalid_request."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Inject it, never new it per call"}),e.jsx("p",{className:"text-muted-foreground",children:"The circuit lives in the instance. A client built per call starts closed every time, so the breaker never opens."}),e.jsx(t,{code:`// right: one client, its circuit kept across calls
constructor(@InjectHttpClient('stripe') private readonly httpClient: HttpClient) {}

// wrong: a fresh, closed circuit on every call
const http = new HttpClient(options, deps)`,filename:"stripe.adapter.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Response body"}),e.jsx("p",{className:"text-muted-foreground",children:"JSON when the response says so, text otherwise. With a schema, a body that does not match fails as http.invalid_response."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Resilience per client"}),e.jsx(t,{code:`circuit breaker   one per client instance, private to it; 5xx, timeouts
                  and network errors count, 4xx does not
  retry           only the methods in retry.methods, transient failures only
    timeout       per attempt, and the request is aborted, not abandoned`,filename:"nesting",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Built on retry, withTimeout and circuitBreaker from nestjs-resilience, under the same option names."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"An absolute URL gets a circuit per origin: read it with circuitState(origin)."})]})]})}export{d as component};
