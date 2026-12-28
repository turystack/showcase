import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const a=["Each adapter module registers its own client with forFeature","Retry, timeout and circuit breaker on every call","Retry is safe by default: mutations need an idempotency key","One log line and one metric per call, no headers or query logged","Failures are codes from @turystack/exceptions","Optional Zod schema validates and types res.data","stream reads a large body chunk by chunk, resumable with Range","Absolute URLs opt-in per client, behind an SSRF guard"];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-http"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Named HTTP clients on native fetch, with resilience, logging and metrics built in."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(t,{tabs:[{code:"pnpm add @turystack/nestjs-http",label:"pnpm"},{code:"npm install @turystack/nestjs-http",label:"npm"},{code:"yarn add @turystack/nestjs-http",label:"yarn"},{code:"bun add @turystack/nestjs-http",label:"bun"}]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(s=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:s})]},s))})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick usage"}),e.jsx("p",{className:"text-muted-foreground",children:"The adapter's module registers its client; keep forFeature under src/adapters. A use-case depends on the adapter's port."}),e.jsx(t,{code:`import { HttpModule } from '@turystack/nestjs-http'

@Module({
  imports: [
    HttpModule.forFeature('viacep', { baseUrl: 'https://viacep.com.br/ws' }),
  ],
  providers: [ZipCodeService, { provide: ZIP_CODE_ADAPTER, useClass: ViaCepAdapter }],
  exports: [ZipCodeService],
})
export class ZipCodeModule {}`,filename:"src/adapters/zip-code/zip-code.module.ts",language:"ts"}),e.jsx(t,{code:`import { HttpClient, InjectHttpClient } from '@turystack/nestjs-http'

@Injectable()
export class ViaCepAdapter implements ZipCodeAdapter {
  constructor(@InjectHttpClient('viacep') private readonly httpClient: HttpClient) {}

  async lookup(zip_code: string): Promise<Address> {
    const response = await this.httpClient.get(\`/\${zip_code}/json\`, { schema: viaCepResponseSchema })
    return toAddress(response.data)
  }
}`,filename:"src/adapters/zip-code/viacep/viacep.adapter.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Optional: forRoot in the app root changes the defaults of every client."}),e.jsx(t,{code:"HttpModule.forRoot({ defaults: { timeout: 5_000, retry: { attempts: 3 } } })",filename:"app.module.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Peers"}),e.jsx("p",{className:"text-muted-foreground",children:"Logs go through nestjs-logger and resilience comes from nestjs-resilience. nestjs-observability is optional."})]})]})}export{l as component};
