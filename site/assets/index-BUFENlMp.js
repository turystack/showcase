import{j as e}from"./index-F7w5fGnK.js";import{C as s}from"./CodeBlock-D9zHDkNF.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-storage"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Define each context once. The lib serves the sign-upload and sign-download routes; domains only commit. AWS S3 built-in."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"npm install @turystack/nestjs-storage",label:"npm"},{code:"pnpm add @turystack/nestjs-storage",label:"pnpm"},{code:"yarn add @turystack/nestjs-storage",label:"yarn"},{code:"bun add @turystack/nestjs-storage",label:"bun"}]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Pluggable storage adapters — AWS S3 built-in"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Typed upload contexts — params defined once, typed via StorageContextMap"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Presigned POST uploads — content type and max size enforced by policy"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Generic sign-upload and sign-download routes on each audience's surface; each context's types and ceiling go into that audience's OpenAPI"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Access per audience: one context, each audience with its own permission — no copy of a context per audience"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"storageRoutes puts the same routes in the project's contract, mocks included"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Temp → commit flow; a temp key only commits for the person it was signed for"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Private files download by key: permission, context and organization checked, no code in the project"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Multipart writes for files of GBs, ceiling checked before the object exists"})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick Usage"}),e.jsx(s,{code:`import { ConfigModule } from '@turystack/nestjs-config'
import { AccessModule } from '@turystack/nestjs-access'
import { StorageModule } from '@turystack/nestjs-storage'
import { defineStorageContexts } from '@turystack/nestjs-storage/contract'
import { configSchema } from './config.schema'

export const storageContexts = defineStorageContexts({
  USER_AVATAR: {
    visibility: 'public',
    slug: 'user-avatar',
    maxSizeBytes: 5 * 1024 * 1024,
    allowedContentTypes: ['image/png', 'image/jpeg', 'image/webp'],
    buildFinalKey: ({ basename, targetId }) =>
      \`public/user-avatar/\${targetId}/\${basename}\`,
    upload: {
      customer: { permission: 'customer:profile.update' },
      console: { permission: 'console:user.update' },
    },
  },
})

export const storageAudiences = { customer: {}, console: {} }

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    AccessModule.register(/* … audiences: { customer, console } */),
    StorageModule.register(
      (config) => ({
        adapter: 'aws-s3',
        aws: { region: config.get('AWS_REGION') },
        bucket: config.get('BUCKET_NAME'),
        publicBaseUrl: config.get('CDN_BASE_URL'),
      }),
      {
        contexts: storageContexts,
        // POST /api/v1/customer/storage:sign-upload · /api/v1/console/storage:sign-upload
        routes: { audiences: storageAudiences },
      },
    ),
  ],
})
export class AppModule {}

// the contract declares the same routes from the same constants:
// routes: [...storageRoutes(storageContexts, { audiences: storageAudiences }), …]

// the user's update commits the temp key and stores the key, never the URL:
const avatar_storage_key = await this.storageService.resolvePublicUpload({
  context: 'USER_AVATAR',
  value: input.avatar,
  current: user.avatar_storage_key, // any other key → 403
  ownerId: profile.user_id,
  targetId: profile.user_id,
})`,filename:"app.module.ts",language:"ts"})]})]})}export{i as component};
