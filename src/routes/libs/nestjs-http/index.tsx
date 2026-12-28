import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-http/')({
	component: Page,
})

const features = [
	'Each adapter module registers its own client with forFeature',
	'Retry, timeout and circuit breaker on every call',
	'Retry is safe by default: mutations need an idempotency key',
	'One log line and one metric per call, no headers or query logged',
	'Failures are codes from @turystack/exceptions',
	'Optional Zod schema validates and types res.data',
	'stream reads a large body chunk by chunk, resumable with Range',
	'Absolute URLs opt-in per client, behind an SSRF guard',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-http
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Named HTTP clients on native fetch, with resilience, logging and
					metrics built in.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'pnpm add @turystack/nestjs-http',
							label: 'pnpm',
						},
						{
							code: 'npm install @turystack/nestjs-http',
							label: 'npm',
						},
						{
							code: 'yarn add @turystack/nestjs-http',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-http',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Quick usage</h2>
				<p className="text-muted-foreground">
					The adapter's module registers its client; keep forFeature under
					src/adapters. A use-case depends on the adapter's port.
				</p>
				<CodeBlock
					code={`import { HttpModule } from '@turystack/nestjs-http'

@Module({
  imports: [
    HttpModule.forFeature('viacep', { baseUrl: 'https://viacep.com.br/ws' }),
  ],
  providers: [ZipCodeService, { provide: ZIP_CODE_ADAPTER, useClass: ViaCepAdapter }],
  exports: [ZipCodeService],
})
export class ZipCodeModule {}`}
					filename="src/adapters/zip-code/zip-code.module.ts"
					language="ts"
				/>
				<CodeBlock
					code={`import { HttpClient, InjectHttpClient } from '@turystack/nestjs-http'

@Injectable()
export class ViaCepAdapter implements ZipCodeAdapter {
  constructor(@InjectHttpClient('viacep') private readonly httpClient: HttpClient) {}

  async lookup(zip_code: string): Promise<Address> {
    const response = await this.httpClient.get(\`/\${zip_code}/json\`, { schema: viaCepResponseSchema })
    return toAddress(response.data)
  }
}`}
					filename="src/adapters/zip-code/viacep/viacep.adapter.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Optional: forRoot in the app root changes the defaults of every
					client.
				</p>
				<CodeBlock
					code={`HttpModule.forRoot({ defaults: { timeout: 5_000, retry: { attempts: 3 } } })`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Peers</h2>
				<p className="text-muted-foreground">
					Logs go through nestjs-logger and resilience comes from
					nestjs-resilience. nestjs-observability is optional.
				</p>
			</div>
		</div>
	)
}
