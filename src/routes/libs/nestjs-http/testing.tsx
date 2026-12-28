import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-http/testing')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Clients wired to an undici MockAgent, with real network disabled.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { createHttpTestingModule } from '@turystack/nestjs-http/testing'

createHttpTestingModule(
  clients: Record<string, HttpClientOptions>,
  options?: { defaults?: HttpClientDefaults; logger?: HttpLogger },
): {
  agent: MockAgent              // undici
  module: DynamicModule         // forRoot + one forFeature per client
  client(name): HttpClient      // a client outside Nest
  mock(name): HttpClientMock    // get/post/put/patch/delete/head → MockInterceptor
  close(): Promise<void>        // closes the agent
}`}
					filename="testing.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`const http = createHttpTestingModule({ viacep: { baseUrl: 'https://viacep.com.br/ws' } })
http.mock('viacep').get('/01310100/json').reply(200, { cep: '01310-100' })

const moduleRef = await Test.createTestingModule({
  imports: [http.module],
  providers: [ViaCepAdapter],
}).compile()

await expect(moduleRef.get(ViaCepAdapter).lookup('01310100')).resolves.toMatchObject({
  cep: '01310-100',
})
await http.close()`}
					filename="viacep.adapter.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Paths are relative to the baseUrl. Retries wait 0 ms unless the mock
					sends Retry-After. undici is an optional peer for this entry only.
				</p>
				<p className="text-muted-foreground text-sm">
					module is forRoot plus one forFeature per client, for a test that
					provides the adapter class itself.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Absolute URLs</h2>
				<p className="text-muted-foreground">
					An absolute URL is intercepted on its own origin, query included.
					Hostnames resolve to TEST_HOST_ADDRESS, a public IP.
				</p>
				<CodeBlock
					code={`import { createHttpTestingModule, TEST_HOST_ADDRESS } from '@turystack/nestjs-http/testing'

const http = createHttpTestingModule({ signed_urls: { absoluteUrls: {} } })
http
  .mock('signed_urls')
  .put('https://bucket.test/key?partNumber=1&X-Amz-Signature=abc')
  .reply(200, '', { headers: { etag: '"e1"' } })

TEST_HOST_ADDRESS // '198.51.100.1'`}
					filename="upload.adapter.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A literal private IP or localhost is still refused. MockAgent answers
					in one piece: an idle body needs a real socket.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Testing the adapter module
				</h2>
				<p className="text-muted-foreground">
					The module registers its own forFeature, so override the client token.
					http.module next to it fails the boot as a duplicate.
				</p>
				<CodeBlock
					code={`const moduleRef = await Test.createTestingModule({ imports: [ZipCodeModule] })
  .overrideProvider(getHttpClientToken('viacep'))
  .useValue(http.client('viacep'))
  .compile()`}
					filename="zip-code.module.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A root-level useValue does not reach an adapter inside its own module.
				</p>
			</div>
		</div>
	)
}
