import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import{P as s}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const r=[{description:"The port number to listen on.",name:"port",required:!0,type:"number"},{description:"The API title used in OpenAPI metadata.",name:"title",required:!0,type:"string"},{description:"The API description used in OpenAPI metadata.",name:"description",required:!0,type:"string"},{description:"The API version.",name:"version",required:!1,type:"string (default '1.0')"},{description:"The global route prefix.",name:"globalPrefix",required:!1,type:"string (default 'api')"},{description:"Custom message returned by the health endpoint.",name:"healthMessage",required:!1,type:"string"},{description:"API projects — one OpenAPI doc and UI per prefix.",name:"projects",required:!1,type:"ApiProject[]"},{description:"Global interceptors run before the built-in transforms.",name:"interceptors",required:!1,type:"NestInterceptor[]"},{default:"25000",description:"How long a shutdown waits for requests in flight.",name:"shutdownTimeoutMilliseconds",required:!1,type:"number"},{description:"The reference UI provider.",name:"docs.provider",required:!0,type:"'scalar'"},{default:'"moon"',description:"The Scalar UI theme.",name:"docs.theme",required:!1,type:"'default' | 'alternate' | 'moon' | 'purple' | 'solarized' | 'bluePlanet' | 'deepSpace' | 'saturn' | 'kepler' | 'elysiajs' | 'fastify' | 'mars' | 'laserwave' | 'none'"},{description:"Favicon URL for the docs page.",name:"docs.favicon",required:!1,type:"string"},{description:"Custom CSS for the docs page.",name:"docs.customCss",required:!1,type:"string"}],a=[{description:"Project identifier.",name:"name",required:!0,type:"string"},{description:"Title displayed in the reference UI of this project.",name:"title",required:!0,type:"string"},{description:"Route prefix of this project; omit for the default one.",name:"prefix",required:!1,type:"string"},{description:"Scalar theme for this project. Falls back to docs.theme.",name:"theme",required:!1,type:"'default' | 'alternate' | 'moon' | 'purple' | 'solarized' | 'bluePlanet' | 'deepSpace' | 'saturn' | 'kepler' | 'elysiajs' | 'fastify' | 'mars' | 'laserwave' | 'none'"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Factory"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Bootstraps a NestJS app with CORS, versioning, Zod validation, response transforms, health check, and OpenAPI docs wired in."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { Server } from '@turystack/nestjs-server'

Server.create(
  module: Type<any>,
  options: ServerOptions | ((config: ConfigService) => ServerOptions),
): Promise<INestApplication>`,filename:"server.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { Server } from '@turystack/nestjs-server'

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
}))`,filename:"main.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form resolves the typed ConfigService after bootstrap. Static options still work for tests."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Multiple projects"}),e.jsx("p",{className:"text-muted-foreground",children:"Projects split the OpenAPI document by prefix, each with its own reference UI, title and theme. The unprefixed one takes the rest."}),e.jsx(t,{code:`await Server.create(AppModule, (config) => ({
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
// GET /api/v1/store/reference    → Store API reference`,filename:"main.ts",language:"ts"}),e.jsx(s,{props:a}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A component name holds inside one project's document: console and store may each publish their own Product, with its own shape, from .meta(","{"," id: 'Product' ","}","). One project reaching two different Products is refused when Server.create assembles the documents, before it listens, naming the operations behind each shape. The combined document at /api-json names each shape after the projects that reach it: ConsoleProduct, StoreProduct."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Built-in Endpoints"}),e.jsx(t,{code:`GET /health                        # Health check ({ message, status })
GET /{prefix}/openapi              # OpenAPI JSON spec (single project)
GET /{prefix}/reference            # Reference UI (single project)
GET /{prefix}/v1/{project}/openapi # Per-project OpenAPI JSON (with projects)
GET /{prefix}/v1/{project}/reference # Per-project reference UI`,filename:"endpoints",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Errors and logs"}),e.jsxs("p",{className:"text-muted-foreground",children:["Every error body is ","{"," status_code, code, message, ...metadata"," ","}",", snake_case: resource_id, retry_after."]}),e.jsx(t,{code:`5xx                        error, with the stack
5xx the library logged     only its metadata (markLogged)
4xx                        warn, no stack
access.unauthorized           debug — an expired token, every request`,filename:"AppErrorTransform",language:"text"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The line has code, status_code, name, request_id, the error's plain fields, snake_case, and its metadata whole under metadata. The redact masks secrets only: an email in the metadata is logged as is. An HttpException logs too when it says more than the access line: the errors[] of a validation 400 under metadata, a message of its own, or a 5xx with its stack."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Through Server.create, a 4xx with neither plain fields nor metadata has no line here: the access line already says its code. That line, one per request, names the client: ip_address (the last x-forwarded-for hop) and user_agent, beside the route template, status, duration and code. The path's parameters and the query stay out: a secret rides in them under any name (:code, ?code=), and the redact masks only the keys it knows."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Without LoggerModule, the console line is masked by the logger's default redact when the package is installed. Without the package, nothing masks it, secrets included."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ServerOptions"}),e.jsx(s,{props:r})]})]})}export{l as component};
