import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-server/server-create')({
	component: Page,
})

const options = [
	{
		description: 'The port number to listen on.',
		name: 'port',
		required: true,
		type: 'number',
	},
	{
		description: 'The API title used in OpenAPI metadata.',
		name: 'title',
		required: true,
		type: 'string',
	},
	{
		description: 'The API description used in OpenAPI metadata.',
		name: 'description',
		required: true,
		type: 'string',
	},
	{
		description: 'The API version.',
		name: 'version',
		required: false,
		type: "string (default '1.0')",
	},
	{
		description: 'The global route prefix.',
		name: 'globalPrefix',
		required: false,
		type: "string (default 'api')",
	},
	{
		description: 'Custom message returned by the health endpoint.',
		name: 'healthMessage',
		required: false,
		type: 'string',
	},
	{
		description: 'API projects — one OpenAPI doc and UI per prefix.',
		name: 'projects',
		required: false,
		type: 'ApiProject[]',
	},
	{
		description: 'Global interceptors run before the built-in transforms.',
		name: 'interceptors',
		required: false,
		type: 'NestInterceptor[]',
	},
	{
		default: '25000',
		description: 'How long a shutdown waits for requests in flight.',
		name: 'shutdownTimeoutMilliseconds',
		required: false,
		type: 'number',
	},
	{
		description: 'The reference UI provider.',
		name: 'docs.provider',
		required: true,
		type: "'scalar'",
	},
	{
		default: '"moon"',
		description: 'The Scalar UI theme.',
		name: 'docs.theme',
		required: false,
		type: "'default' | 'alternate' | 'moon' | 'purple' | 'solarized' | 'bluePlanet' | 'deepSpace' | 'saturn' | 'kepler' | 'elysiajs' | 'fastify' | 'mars' | 'laserwave' | 'none'",
	},
	{
		description: 'Favicon URL for the docs page.',
		name: 'docs.favicon',
		required: false,
		type: 'string',
	},
	{
		description: 'Custom CSS for the docs page.',
		name: 'docs.customCss',
		required: false,
		type: 'string',
	},
]

const projectOptions = [
	{
		description: 'Project identifier.',
		name: 'name',
		required: true,
		type: 'string',
	},
	{
		description: 'Title displayed in the reference UI of this project.',
		name: 'title',
		required: true,
		type: 'string',
	},
	{
		description: 'Route prefix of this project; omit for the default one.',
		name: 'prefix',
		required: false,
		type: 'string',
	},
	{
		description: 'Scalar theme for this project. Falls back to docs.theme.',
		name: 'theme',
		required: false,
		type: "'default' | 'alternate' | 'moon' | 'purple' | 'solarized' | 'bluePlanet' | 'deepSpace' | 'saturn' | 'kepler' | 'elysiajs' | 'fastify' | 'mars' | 'laserwave' | 'none'",
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Factory
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Bootstraps a NestJS app with CORS, versioning, Zod validation,
					response transforms, health check, and OpenAPI docs wired in.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { Server } from '@turystack/nestjs-server'

Server.create(
  module: Type<any>,
  options: ServerOptions | ((config: ConfigService) => ServerOptions),
): Promise<INestApplication>`}
					filename="server.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Server } from '@turystack/nestjs-server'

await Server.create(AppModule, (config) => ({
  port: config.get('PORT'),
  title: 'My API',
  description: 'API description',
  healthMessage: 'my api is healthy',
  docs: {
    provider: 'scalar',
    favicon: 'https://example.com/favicon.svg',
    theme: 'default',
  },
}))`}
					filename="main.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form resolves the typed ConfigService after bootstrap.
					Static options still work for tests.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Multiple projects
				</h2>
				<p className="text-muted-foreground">
					Projects split the OpenAPI document by prefix, each with its own
					reference UI, title and theme. The unprefixed one takes the rest.
				</p>
				<CodeBlock
					code={`await Server.create(AppModule, (config) => ({
  port: config.get('PORT'),
  title: 'My API',
  description: 'API description',
  docs: { provider: 'scalar', theme: 'default' },
  projects: [
    { name: 'main', title: 'Main API' }, // unprefixed routes
    { name: 'console', prefix: 'console', theme: 'moon', title: 'Console API' },
    { name: 'store', prefix: 'store', theme: 'purple', title: 'Store API' },
  ],
}))

// GET /api/v1/openapi            → Main API spec
// GET /api/v1/reference          → Main API reference
// GET /api/v1/console/openapi    → Console API spec (only console/* routes)
// GET /api/v1/console/reference  → Console API reference
// GET /api/v1/store/openapi      → Store API spec
// GET /api/v1/store/reference    → Store API reference`}
					filename="main.ts"
					language="ts"
				/>
				<PropsTable props={projectOptions} />
				<p className="text-muted-foreground text-sm">
					A component name holds inside one project's document: console and
					store may each publish their own Product, with its own shape, from
					.meta({'{'} id: 'Product' {'}'}). One project reaching two different
					Products is refused when Server.create assembles the documents, before
					it listens, naming the operations behind each shape. The combined
					document at /api-json names each shape after the projects that reach
					it: ConsoleProduct, StoreProduct.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Built-in Endpoints
				</h2>
				<CodeBlock
					code={`GET /health                        # Health check ({ message, status })
GET /{prefix}/openapi              # OpenAPI JSON spec (single project)
GET /{prefix}/reference            # Reference UI (single project)
GET /{prefix}/v1/{project}/openapi # Per-project OpenAPI JSON (with projects)
GET /{prefix}/v1/{project}/reference # Per-project reference UI`}
					filename="endpoints"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors and logs</h2>
				<p className="text-muted-foreground">
					Every error body is {'{'} status_code, code, message, ...metadata{' '}
					{'}'}, snake_case: resource_id, retry_after.
				</p>
				<CodeBlock
					code={`5xx                        error, with the stack
5xx the library logged     only its metadata (markLogged)
4xx                        warn, no stack
access.unauthorized           debug — an expired token, every request`}
					filename="AppErrorTransform"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					The line has code, status_code, name, request_id, the error's plain
					fields, snake_case, and its metadata whole under metadata. The redact
					masks secrets only: an email in the metadata is logged as is. An
					HttpException logs too when it says more than the access line: the
					errors[] of a validation 400 under metadata, a message of its own, or
					a 5xx with its stack.
				</p>
				<p className="text-muted-foreground text-sm">
					Through Server.create, a 4xx with neither plain fields nor metadata
					has no line here: the access line already says its code. That line,
					one per request, names the client: ip_address (the last
					x-forwarded-for hop) and user_agent, beside the route template,
					status, duration and code. The path's parameters and the query stay
					out: a secret rides in them under any name (:code, ?code=), and the
					redact masks only the keys it knows.
				</p>
				<p className="text-muted-foreground text-sm">
					Without LoggerModule, the console line is masked by the logger's
					default redact when the package is installed. Without the package,
					nothing masks it, secrets included.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ServerOptions</h2>
				<PropsTable props={options} />
			</div>
		</div>
	)
}
