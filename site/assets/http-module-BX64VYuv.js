import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import{P as s}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const a=[{description:"Options every client inherits.",name:"defaults",required:!1,type:"HttpClientDefaults"}],o=[{description:"Prefix of every path; required without absoluteUrls.",name:"baseUrl",required:!1,type:"string"},{description:"Takes absolute URLs, behind an SSRF guard.",name:"absoluteUrls",required:!1,type:"HttpAbsoluteUrlOptions"},{default:"10000",description:"Budget of one attempt, in milliseconds.",name:"timeout",required:!1,type:"number"},{default:"30000",description:"Most ms of silence between two stream chunks.",name:"streamIdleTimeout",required:!1,type:"number"},{description:"Retry policy; false turns retry off.",name:"retry",required:!1,type:"HttpRetryOptions | false"},{description:"The circuit of this client; false turns it off.",name:"circuitBreaker",required:!1,type:"HttpCircuitBreakerOptions | false"},{description:"Headers sent on every request.",name:"headers",required:!1,type:"Record<string, string>"},{description:"Key header and policy for retried mutations.",name:"idempotency",required:!1,type:"HttpIdempotencyOptions"},{description:"undici dispatcher: proxy, tuned pool, MockAgent.",name:"dispatcher",required:!1,type:"HttpDispatcher"},{description:"4xx returned as a response; a call accept wins.",name:"accept",required:!1,type:"readonly number[]"},{default:"true",description:"Path in the log: true, false (omit) or a redactor.",name:"logPath",required:!1,type:"HttpLogPath"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"HttpModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"forFeature registers one client in its adapter's module. forRoot, optional, sets the defaults."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { HttpModule, type HttpModuleOptions } from '@turystack/nestjs-http'

HttpModule.forFeature(
  name: HttpClientName,
  options: HttpClientOptions | ((config: ConfigService) => HttpClientOptions),
): DynamicModule

HttpModule.forRoot(
  options: HttpModuleOptions | ((config: ConfigService) => HttpModuleOptions),
): DynamicModule`,filename:"http.module.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"forFeature in the adapter module"}),e.jsx("p",{className:"text-muted-foreground",children:"Not global: only the module that imports it can inject the client. One name in two forFeature calls fails the boot."}),e.jsx(t,{code:`@Module({
  imports: [
    HttpModule.forFeature('stripe', {
      baseUrl: 'https://api.stripe.com/v1',
      idempotency: { header: 'Idempotency-Key', auto: true },
      retry: { methods: ['GET', 'POST'] },
    }),
  ],
  providers: [{ provide: PAYMENT_GATEWAY_PORT, useClass: StripePaymentGatewayAdapter }],
  exports: [PAYMENT_GATEWAY_PORT],
})
export class PaymentGatewayModule {}`,filename:"domains/billing/src/adapters/payment-gateway/payment-gateway.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A baseUrl that is not absolute, or carries user:pw@, fails the boot: credentials go in headers."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"HttpModuleOptions"}),e.jsx("p",{className:"text-muted-foreground",children:"forRoot is optional, global and once per app; without it the lib defaults apply."}),e.jsx(s,{props:a})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"HttpClientOptions"}),e.jsx("p",{className:"text-muted-foreground",children:"defaults take the same options except baseUrl, absoluteUrls, idempotency, accept and logPath."}),e.jsx(s,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The most specific level wins"}),e.jsx("p",{className:"text-muted-foreground",children:"forRoot defaults, then forFeature, then the call. Sections merge key by key; false at a level turns the feature off."}),e.jsx(t,{code:`// app.module.ts
HttpModule.forRoot({
  defaults: { timeout: 5_000, retry: { attempts: 3, backoff: 'exponential' } },
})

// domains/billing/src/adapters/payment-gateway/payment-gateway.module.ts
HttpModule.forFeature('stripe', { baseUrl: '…', timeout: 10_000, retry: { attempts: 2 } })

// stripe: timeout 10_000, retry { attempts: 2, backoff: 'exponential' }
await stripe.get('/balance', { timeout: 2_000 }) // this call: 2_000`,filename:"precedence",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Typed names"}),e.jsx(t,{code:`declare module '@turystack/nestjs-http' {
  interface HttpClientRegistry {
    stripe: true
    viacep: true
  }
}`,filename:"http-clients.d.ts",language:"ts"}),e.jsx(t,{code:`HttpModule.forFeature('viacpe', { baseUrl: '…' }) // type error
@InjectHttpClient('viacpe') // type error: not a configured client`,filename:"usage",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Without the augmentation any string is accepted. A client its module did not register still fails the boot."})]})]})}export{d as component};
