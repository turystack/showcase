import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as s}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const o=[{description:"Storage adapter. AWS S3 is the built-in option.",name:"adapter",required:!0,type:"'aws-s3'"},{description:"The AWS region.",name:"aws.region",required:!0,type:"string"},{description:"Falls back to the default provider chain.",name:"aws.credentials",required:!1,type:"{ accessKeyId, secretAccessKey }"},{description:"The app bucket. All context operations use it.",name:"bucket",required:!0,type:"string"},{description:"Base URL for public objects. Required with one.",name:"publicBaseUrl",required:!1,type:"string"},{description:"Default presigned-upload TTL in seconds. Default: 300.",name:"uploadTimeToLiveSeconds",required:!1,type:"number"},{description:"Default presigned-download TTL in seconds. Default: 60.",name:"downloadTimeToLiveSeconds",required:!1,type:"number"}],n=[{description:"The catalogue. The routes build their schemas from it.",name:"contexts",required:!1,type:"Record<string, StorageContextDefinition>"},{description:"Exposes sign-upload and sign-download.",name:"routes",required:!1,type:"StorageAudienceRoutesOptions | StorageSingleRoutesOptions"}],a=[{description:"Offers the context on sign-upload, audience by audience, each to its own permission.",name:"upload",required:!1,type:"StorageContextAccessByAudience"},{description:"Offers the context on sign-download, in the same form.",name:"download",required:!1,type:"StorageContextAccessByAudience"}],i=[{description:"Every audience that serves the routes, by its prefix. One controller each.",name:"audiences",required:!0,type:"Record<string, StorageAudienceRouteOptions>"},{description:"OpenAPI tag of every audience that names none. Default: 'Storage'.",name:"tag",required:!1,type:"string"}],r=[{default:"'storage'",description:"Path after the audience.",name:"path",required:!1,type:"string"},{default:"routes.tag, else 'Storage'",description:"OpenAPI tag of this audience.",name:"tag",required:!1,type:"string"},{default:"1",description:"URI version: /api/v<version>.",name:"version",required:!1,type:"number"},{default:"false",description:"Its sessions download the files of any organization.",name:"anyOrganization",required:!1,type:"boolean"}],c=[{description:"201 { key, upload, expires_in, visibility } — when a context's upload names the audience",name:"POST /api/v<version>/<audience>/<path>:sign-upload",required:!0,type:"{ context, file_name, content_type, size_bytes }"},{description:"200 { download_url, file_name, expires_in } · 404 storage.download_not_found — when a context's download names it",name:"POST /api/v<version>/<audience>/<path>:sign-download",required:!0,type:"{ context, key }"}];function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"StorageModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registers the bucket, the adapter, the contexts and the generic routes — once, in the app root — on each audience's surface."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { StorageModule } from '@turystack/nestjs-storage'

StorageModule.register(
  options: StorageModuleOptions | ((config: ConfigService) => StorageModuleOptions),
  setup?: StorageSetup, // { contexts?, routes? }
): DynamicModule`,filename:"storage-module.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form needs ConfigModule. setup is static: the routes' schemas and paths are needed before the factory runs."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Contexts, audience by audience"}),e.jsx("p",{className:"text-muted-foreground",children:"Each context says, per audience, who may upload it and who may download it. One context serves every audience over the same column — no second context per audience. Beside it, one constant with the audiences that serve the routes, shared by the module and the contract."}),e.jsx(t,{code:`// storage.contexts.ts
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
}`,filename:"storage.contexts.ts",language:"ts"}),e.jsx(s,{props:a}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each value is ",e.jsx("code",{children:"{ permission }"}),": one"," ",e.jsx("code",{children:"subject:action"})," key, or a list of which any one is enough. An audience not named is not offered the context. Absent: no person uploads (a file the server produces) or downloads it."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Register"}),e.jsx(t,{code:`// app.module.ts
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
export class AppModule {}`,filename:"app.module.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Routes"}),e.jsxs("p",{className:"text-muted-foreground",children:["One controller per audience (",e.jsx("code",{children:"Storage<Audience>Controller"}),"), with only the routes that audience offers: above, the backoffice gets"," ",e.jsx("code",{children:"sign-download"})," and no ",e.jsx("code",{children:"sign-upload"}),"."]}),e.jsx(s,{props:c}),e.jsx("p",{className:"text-muted-foreground",children:"Each body is one variant per context offered on that audience: content_type is its enum, size_bytes its ceiling, all in that audience's OpenAPI and SDK. With imageBounds, it also takes image_width and image_height, optional."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A session from a client the audience does not name: 401 access.unauthorized. A context not offered there: 400 (the offered names are public in its OpenAPI). No permission of the audience for it: 403 access.forbidden."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Download by key"}),e.jsxs("p",{className:"text-muted-foreground",children:["The read of a row answers a private file's key. The app sends it to"," ",e.jsx("code",{children:"sign-download"}),": no row is read, and the project writes no code."]}),e.jsxs("ol",{className:"list-decimal space-y-1 pl-6 text-muted-foreground",children:[e.jsx("li",{children:"The person holds the context's permission on this audience."}),e.jsx("li",{children:"The key has the layout of this context's files."}),e.jsxs("li",{children:["Its organization is the session's, unless the session has none or the audience says ",e.jsx("code",{children:"anyOrganization"}),"."]}),e.jsx("li",{children:"The object exists."})]}),e.jsx(t,{code:`POST /api/v1/console/storage:sign-download
{ "context": "INVOICE_DOCUMENT", "key": "organizations/org_1/invoice-document/inv_1/0193b8e4.pdf" }

200 { "download_url": "https://…", "file_name": "invoice-0042.pdf", "expires_in": 60 }
404 storage.download_not_found   // another context's key, another organization's, or gone`,filename:"sign-download",language:"bash"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Where the organization is not compared, the permission and the exact key open the file. A file that needs its row checked on every download has its own route, with ",e.jsx("code",{children:"signDownload"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Contract — storageRoutes"}),e.jsxs("p",{className:"text-muted-foreground",children:["The project's contract declares the storage routes from the same catalogue and the same audiences, so each audience's OpenAPI, the API Reference and the Design's mocks carry them — and"," ",e.jsx("code",{children:"diffContract"})," finds the real ones identical."]}),e.jsx(t,{code:`// apps/api/contract.ts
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
})`,filename:"contract.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Exported from ",e.jsx("code",{children:"@turystack/nestjs-storage/contract"})," ","only: the main entry never loads the server's contract module."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Per audience: ",e.jsx("code",{children:"signUploadUrl"})," (201) and"," ",e.jsx("code",{children:"signDownloadUrl"})," (200), only where a context offers them — so each app's SDK has ",e.jsx("code",{children:"useSignUploadUrl"})," /"," ",e.jsx("code",{children:"useSignDownloadUrl"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Mocks: ",e.jsx("code",{children:"default"})," (built from the request),"," ",e.jsx("code",{children:"denied"})," (403 access.forbidden) and, on sign-download,"," ",e.jsx("code",{children:"download_not_found"})," (404) — a scenario is"," ",e.jsx("code",{children:"@customer.signUploadUrl:denied"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Same plan and access checks as ",e.jsx("code",{children:"register"}),"; the catalogue checks that need the whole module (slug, types, ceiling, imageBounds, publicBaseUrl) still run at the API's boot."]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"StorageModuleOptions"}),e.jsx(s,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"StorageSetup"}),e.jsx(s,{props:n})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"routes — per audience"}),e.jsx(s,{props:i}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each entry of ",e.jsx("code",{children:"audiences"}),":"]}),e.jsx(s,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"routes — single path"}),e.jsxs("p",{className:"text-muted-foreground",children:["The earlier form still works:"," ",e.jsx("code",{children:"routes: { path: 'files' }"})," registers the two routes once, at ",e.jsx("code",{children:"POST files:sign-upload"})," and"," ",e.jsx("code",{children:"POST files:sign-download"})," (tag 'Storage'), for contexts whose ",e.jsx("code",{children:"upload"})," / ",e.jsx("code",{children:"download"})," is a single"," ",e.jsx("code",{children:"{ permission }"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A context with per-audience access fails this form's boot, and its controller states no ",e.jsx("code",{children:"@ACL"})," — behind AccessModule's"," ",e.jsx("code",{children:"audiences"})," check, use the per-audience form."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What fails the boot"}),e.jsxs("ul",{className:"list-disc space-y-1 pl-6 text-muted-foreground text-sm",children:[e.jsx("li",{children:"A context with no content type or no positive ceiling; a repeated slug; a public one with no publicBaseUrl; bad imageBounds."}),e.jsxs("li",{children:["An access with no permission, a permission that is not"," ",e.jsx("code",{children:"subject:action"}),", an empty audience map, an audience that is no path segment."]}),e.jsxs("li",{children:["With ",e.jsx("code",{children:"routes.audiences"}),": no audience; ",e.jsx("code",{children:"path"})," ","beside ",e.jsx("code",{children:"audiences"}),"; a context naming an audience the routes do not serve; a single ",e.jsx("code",{children:"{ permission }"})," for no audience; an audience no context offers anything."]}),e.jsxs("li",{children:["A download whose ",e.jsx("code",{children:"buildFinalKey"})," leaves the basename out, or whose layout the keys of another context fit."]}),e.jsxs("li",{children:["With AccessModule's ",e.jsx("code",{children:"audiences"}),": a permission outside the namespace of the audience that checks it (",e.jsx("code",{children:"console:…"})," ","under ",e.jsx("code",{children:"member"}),"), or a storage audience declared public."]})]})]})]})}export{m as component};
