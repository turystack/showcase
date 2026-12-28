import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-storage/storage-module')({
	component: Page,
})

const options = [
	{
		description: 'Storage adapter. AWS S3 is the built-in option.',
		name: 'adapter',
		required: true,
		type: "'aws-s3'",
	},
	{
		description: 'The AWS region.',
		name: 'aws.region',
		required: true,
		type: 'string',
	},
	{
		description: 'Falls back to the default provider chain.',
		name: 'aws.credentials',
		required: false,
		type: '{ accessKeyId, secretAccessKey }',
	},
	{
		description: 'The app bucket. All context operations use it.',
		name: 'bucket',
		required: true,
		type: 'string',
	},
	{
		description: 'Base URL for public objects. Required with one.',
		name: 'publicBaseUrl',
		required: false,
		type: 'string',
	},
	{
		description: 'Default presigned-upload TTL in seconds. Default: 300.',
		name: 'uploadTimeToLiveSeconds',
		required: false,
		type: 'number',
	},
	{
		description: 'Default presigned-download TTL in seconds. Default: 60.',
		name: 'downloadTimeToLiveSeconds',
		required: false,
		type: 'number',
	},
]

const setup = [
	{
		description: 'The catalogue. The routes build their schemas from it.',
		name: 'contexts',
		required: false,
		type: 'Record<string, StorageContextDefinition>',
	},
	{
		description: 'Exposes sign-upload and sign-download.',
		name: 'routes',
		required: false,
		type: 'StorageAudienceRoutesOptions | StorageSingleRoutesOptions',
	},
]

const contextAccess = [
	{
		description:
			'Offers the context on sign-upload, audience by audience, each to its own permission.',
		name: 'upload',
		required: false,
		type: 'StorageContextAccessByAudience',
	},
	{
		description: 'Offers the context on sign-download, in the same form.',
		name: 'download',
		required: false,
		type: 'StorageContextAccessByAudience',
	},
]

const audienceRouteOptions = [
	{
		description:
			'Every audience that serves the routes, by its prefix. One controller each.',
		name: 'audiences',
		required: true,
		type: 'Record<string, StorageAudienceRouteOptions>',
	},
	{
		description:
			"OpenAPI tag of every audience that names none. Default: 'Storage'.",
		name: 'tag',
		required: false,
		type: 'string',
	},
]

const audienceEntry = [
	{
		default: "'storage'",
		description: 'Path after the audience.',
		name: 'path',
		required: false,
		type: 'string',
	},
	{
		default: "routes.tag, else 'Storage'",
		description: 'OpenAPI tag of this audience.',
		name: 'tag',
		required: false,
		type: 'string',
	},
	{
		default: '1',
		description: 'URI version: /api/v<version>.',
		name: 'version',
		required: false,
		type: 'number',
	},
	{
		default: 'false',
		description: 'Its sessions download the files of any organization.',
		name: 'anyOrganization',
		required: false,
		type: 'boolean',
	},
]

const routes = [
	{
		description:
			"201 { key, upload, expires_in, visibility } — when a context's upload names the audience",
		name: 'POST /api/v<version>/<audience>/<path>:sign-upload',
		required: true,
		type: '{ context, file_name, content_type, size_bytes }',
	},
	{
		description:
			"200 { download_url, file_name, expires_in } · 404 storage.download_not_found — when a context's download names it",
		name: 'POST /api/v<version>/<audience>/<path>:sign-download',
		required: true,
		type: '{ context, key }',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					StorageModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registers the bucket, the adapter, the contexts and the generic routes
					— once, in the app root — on each audience's surface.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { StorageModule } from '@turystack/nestjs-storage'

StorageModule.register(
  options: StorageModuleOptions | ((config: ConfigService) => StorageModuleOptions),
  setup?: StorageSetup, // { contexts?, routes? }
): DynamicModule`}
					filename="storage-module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form needs ConfigModule. setup is static: the routes'
					schemas and paths are needed before the factory runs.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Contexts, audience by audience
				</h2>
				<p className="text-muted-foreground">
					Each context says, per audience, who may upload it and who may
					download it. One context serves every audience over the same column —
					no second context per audience. Beside it, one constant with the
					audiences that serve the routes, shared by the module and the
					contract.
				</p>
				<CodeBlock
					code={`// storage.contexts.ts
import {
  defineStorageContexts,
  type InferStorageContexts,
  type StorageAudienceRoutesOptions,
} from '@turystack/nestjs-storage/contract' // no Nest, no S3 client: the contract imports it too

export const storageContexts = defineStorageContexts({
  // public: the customer changes their own avatar; the console changes anyone's
  USER_AVATAR: {
    visibility: 'public',
    slug: 'user-avatar',
    maxSizeBytes: 5 * 1024 * 1024,
    allowedContentTypes: ['image/png', 'image/jpeg', 'image/webp'],
    buildFinalKey: ({ basename, targetId }) =>
      \`public/user-avatar/\${targetId}/\${basename}\`,
    upload: {
      customer: { permission: 'customer:profile.update' },
      // several keys: any one of them is enough
      console: { permission: ['console:user.update', 'console:user.manage'] },
    },
  },
  // private: billing renders it (no upload); three audiences read it, each with its own key
  INVOICE_DOCUMENT: {
    visibility: 'private',
    slug: 'invoice-document',
    maxSizeBytes: 10 * 1024 * 1024,
    allowedContentTypes: ['application/pdf'],
    buildFinalKey: ({ basename, targetId, secondaryTargetId }) =>
      \`organizations/\${targetId}/invoice-document/\${secondaryTargetId}/\${basename}\`,
    download: {
      customer: { permission: 'customer:billing.read' },
      console: { permission: 'console:billing.read' },
      backoffice: { permission: 'backoffice:billing.read' },
    },
  },
})

// the audiences that serve the two routes: register and the contract read this one constant
export const storageAudiences = {
  customer: {}, //                            /api/v1/customer/storage:sign-upload · …:sign-download
  console: {}, //                             /api/v1/console/storage:sign-upload · …:sign-download
  backoffice: { anyOrganization: true }, //   /api/v1/backoffice/storage:sign-download (no upload offered)
} satisfies StorageAudienceRoutesOptions['audiences']

// derived, never written by hand:
declare module '@turystack/nestjs-storage' {
  interface StorageContextMap extends InferStorageContexts<typeof storageContexts> {}
}`}
					filename="storage.contexts.ts"
					language="ts"
				/>
				<PropsTable props={contextAccess} />
				<p className="text-muted-foreground text-sm">
					Each value is <code>{'{ permission }'}</code>: one{' '}
					<code>subject:action</code> key, or a list of which any one is enough.
					An audience not named is not offered the context. Absent: no person
					uploads (a file the server produces) or downloads it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Register</h2>
				<CodeBlock
					code={`// app.module.ts
import { storageAudiences, storageContexts } from './storage.contexts'

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    AccessModule.register({
      // …
      audiences: {
        customer: { permissions: 'customer', clients: ['customer-web', 'customer-ios'] },
        console: { permissions: 'console', clients: ['console-web'] },
        backoffice: { permissions: 'backoffice', clients: ['backoffice-web'] },
      },
    }), // the routes authenticate, bind the session to the audience and check through it
    StorageModule.register(
      (config) => ({
        adapter: 'aws-s3',
        aws: { region: config.get('AWS_REGION') },
        bucket: config.get('BUCKET_NAME'),
        publicBaseUrl: config.get('CDN_BASE_URL'),
      }),
      {
        contexts: storageContexts,
        routes: {
          audiences: storageAudiences, // one controller per audience, only the routes it offers
        },
      },
    ),
  ],
})
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Routes</h2>
				<p className="text-muted-foreground">
					One controller per audience (
					<code>Storage&lt;Audience&gt;Controller</code>), with only the routes
					that audience offers: above, the backoffice gets{' '}
					<code>sign-download</code> and no <code>sign-upload</code>.
				</p>
				<PropsTable props={routes} />
				<p className="text-muted-foreground">
					Each body is one variant per context offered on that audience:
					content_type is its enum, size_bytes its ceiling, all in that
					audience's OpenAPI and SDK. With imageBounds, it also takes
					image_width and image_height, optional.
				</p>
				<p className="text-muted-foreground text-sm">
					A session from a client the audience does not name: 401
					access.unauthorized. A context not offered there: 400 (the offered
					names are public in its OpenAPI). No permission of the audience for
					it: 403 access.forbidden.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Download by key</h2>
				<p className="text-muted-foreground">
					The read of a row answers a private file's key. The app sends it to{' '}
					<code>sign-download</code>: no row is read, and the project writes no
					code.
				</p>
				<ol className="list-decimal space-y-1 pl-6 text-muted-foreground">
					<li>The person holds the context's permission on this audience.</li>
					<li>The key has the layout of this context's files.</li>
					<li>
						Its organization is the session's, unless the session has none or
						the audience says <code>anyOrganization</code>.
					</li>
					<li>The object exists.</li>
				</ol>
				<CodeBlock
					code={`POST /api/v1/console/storage:sign-download
{ "context": "INVOICE_DOCUMENT", "key": "organizations/org_1/invoice-document/inv_1/0193b8e4.pdf" }

200 { "download_url": "https://…", "file_name": "invoice-0042.pdf", "expires_in": 60 }
404 storage.download_not_found   // another context's key, another organization's, or gone`}
					filename="sign-download"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					Where the organization is not compared, the permission and the exact
					key open the file. A file that needs its row checked on every download
					has its own route, with <code>signDownload</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Contract — storageRoutes
				</h2>
				<p className="text-muted-foreground">
					The project's contract declares the storage routes from the same
					catalogue and the same audiences, so each audience's OpenAPI, the API
					Reference and the Design's mocks carry them — and{' '}
					<code>diffContract</code> finds the real ones identical.
				</p>
				<CodeBlock
					code={`// apps/api/contract.ts
import { defineContract } from '@turystack/nestjs-server/contract'
import { storageRoutes } from '@turystack/nestjs-storage/contract'
import { storageAudiences, storageContexts } from './src/storage.contexts'

export const contract = defineContract({
  title: 'Acme',
  routes: [
    ...storageRoutes(storageContexts, { audiences: storageAudiences }),
    ...customerRoutes,
    ...consoleRoutes,
  ],
})

// a Design that should really upload, to a local S3 instead of the mock bucket:
storageRoutes(storageContexts, {
  audiences: storageAudiences,
  mocks: { uploadUrl: 'http://localhost:4566/acme', downloadUrl: 'http://localhost:4566/acme' },
})`}
					filename="contract.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Exported from <code>@turystack/nestjs-storage/contract</code>{' '}
							only: the main entry never loads the server's contract module.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Per audience: <code>signUploadUrl</code> (201) and{' '}
							<code>signDownloadUrl</code> (200), only where a context offers
							them — so each app's SDK has <code>useSignUploadUrl</code> /{' '}
							<code>useSignDownloadUrl</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Mocks: <code>default</code> (built from the request),{' '}
							<code>denied</code> (403 access.forbidden) and, on sign-download,{' '}
							<code>download_not_found</code> (404) — a scenario is{' '}
							<code>@customer.signUploadUrl:denied</code>.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Same plan and access checks as <code>register</code>; the
							catalogue checks that need the whole module (slug, types, ceiling,
							imageBounds, publicBaseUrl) still run at the API's boot.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					StorageModuleOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">StorageSetup</h2>
				<PropsTable props={setup} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					routes — per audience
				</h2>
				<PropsTable props={audienceRouteOptions} />
				<p className="text-muted-foreground text-sm">
					Each entry of <code>audiences</code>:
				</p>
				<PropsTable props={audienceEntry} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					routes — single path
				</h2>
				<p className="text-muted-foreground">
					The earlier form still works:{' '}
					<code>{"routes: { path: 'files' }"}</code> registers the two routes
					once, at <code>POST files:sign-upload</code> and{' '}
					<code>POST files:sign-download</code> (tag 'Storage'), for contexts
					whose <code>upload</code> / <code>download</code> is a single{' '}
					<code>{'{ permission }'}</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					A context with per-audience access fails this form's boot, and its
					controller states no <code>@ACL</code> — behind AccessModule's{' '}
					<code>audiences</code> check, use the per-audience form.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What fails the boot
				</h2>
				<ul className="list-disc space-y-1 pl-6 text-muted-foreground text-sm">
					<li>
						A context with no content type or no positive ceiling; a repeated
						slug; a public one with no publicBaseUrl; bad imageBounds.
					</li>
					<li>
						An access with no permission, a permission that is not{' '}
						<code>subject:action</code>, an empty audience map, an audience that
						is no path segment.
					</li>
					<li>
						With <code>routes.audiences</code>: no audience; <code>path</code>{' '}
						beside <code>audiences</code>; a context naming an audience the
						routes do not serve; a single <code>{'{ permission }'}</code> for no
						audience; an audience no context offers anything.
					</li>
					<li>
						A download whose <code>buildFinalKey</code> leaves the basename out,
						or whose layout the keys of another context fit.
					</li>
					<li>
						With AccessModule's <code>audiences</code>: a permission outside the
						namespace of the audience that checks it (<code>console:…</code>{' '}
						under <code>member</code>), or a storage audience declared public.
					</li>
				</ul>
			</div>
		</div>
	)
}
