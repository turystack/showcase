import{j as e}from"./index-BESOQmC5.js";import{C as s}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const a=[{description:"Server.create: CORS, OpenAPI, Scalar, the contract",name:"@turystack/nestjs-server"},{description:"the environment, validated at boot",name:"@turystack/nestjs-config"},{description:"the request context every module reads",name:"@turystack/nestjs-context"},{description:"CloudWatch logs, secrets redacted",name:"@turystack/nestjs-logger"},{description:"Postgres through Drizzle, a repository per table",name:"@turystack/nestjs-database"},{description:"the session guard and the permission checks",name:"@turystack/nestjs-access"},{description:"the authorization server: code + PKCE",name:"@turystack/nestjs-oauth"},{description:"Apple and Google sign-in",name:"@turystack/nestjs-social-auth"},{description:"inbox, e-mail, WhatsApp, push and realtime, translated by nestjs-i18n",name:"@turystack/nestjs-notifications · nestjs-i18n"},{description:"the test audience the E2E suite reaches",name:"@turystack/nestjs-testing"},{description:"field schemas, entity, exceptions, query primitives",name:"@turystack/fields · entity · exceptions · query-dsl"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"API — Stack & Structure"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"apps/api is born with every repository create writes. There is no standalone API command: it is one app of the monorepo."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Native libraries"}),e.jsx("p",{className:"text-muted-foreground",children:"app.module.ts registers these from the first run — they are the stack, not options."}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(t=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"text-lib",children:t.name})," —"," ",t.description]})]},t.name))})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Folder structure"}),e.jsx("p",{className:"text-muted-foreground",children:"Controllers are the HTTP surface. The rules live in domains/iam, and the schema in packages/database — the API only wires them."}),e.jsx(s,{code:`apps/api/
├── src/
│   ├── controllers/
│   │   ├── auth/iam/        # account, session, password, invitation…
│   │   ├── console/iam/     # one organization, from the session
│   │   └── backoffice/iam/  # the operator, across organizations
│   ├── contract/            # contract.ts · openapi.ts · design.ts
│   ├── modules/             # iam-domain.module.ts: the @acme/iam use cases
│   ├── config/              # config.schema.ts: the environment at boot
│   ├── database/            # seed.ts: platform organization, roles
│   ├── testing/             # the test tenant and operator factories
│   ├── i18n/                # what the API sends a person: emails
│   ├── app.module.ts        # every module and controller
│   └── main.ts              # Server.create — one document per audience
├── e2e/                     # one file per controller per audience
│   ├── console/iam/         # member.e2e.test.ts, role.e2e.test.ts…
│   ├── test/                # test-audience.e2e.test.ts
│   ├── support/             # harness, local target, serve
│   └── scenarios.exempt.ts  # what no E2E can reproduce
├── vitest.config.ts
├── vitest.e2e.config.ts
├── vitest.smoke.config.ts
└── package.json`,filename:"apps/api",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Scripts"}),e.jsx(s,{code:`{
  "dev": "PORTLESS_STATE_DIR=$HOME/.portless-1356 PORTLESS_PORT=1356 PORTLESS_HTTPS=0 portless",
  "dev:app": "tsx watch --exclude '**/node_modules/**' src/main.ts",
  "build": "tsc -b tsconfig.build.json && tsc-alias -p tsconfig.build.json",
  "check": "biome check .",
  "database:seed": "tsx src/database/seed.ts",
  "design:app": "tsx watch --exclude '**/node_modules/**' src/contract/design.ts",
  "openapi": "pnpm --filter '@acme/api^...' run build && tsx src/contract/openapi.ts",
  "start": "node dist/main.js",
  "test": "vitest run",
  "test:e2e": "vitest run --config vitest.e2e.config.ts",
  "test:smoke": "vitest run --config vitest.smoke.config.ts",
  "typecheck": "tsc --noEmit"
}`,filename:"apps/api/package.json",language:"json"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Migrations run from the root: pnpm database:generate and database:migrate point at packages/database; database:seed runs src/database/seed.ts."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"API format: multi-audience"}),e.jsx("p",{className:"text-muted-foreground",children:"One app, several API surfaces. Each audience gets its own prefix, OpenAPI document and Scalar reference."}),e.jsx(s,{code:`src/controllers/console/iam/
├── invitation/
│   ├── invitation.controller.ts
│   └── invitation.controller.contract.ts
├── member/
├── organization/
├── password/
├── permission/
├── profile/
├── role/
├── session/
├── verification/
└── workspace/`,filename:"src/controllers/console/iam",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Each controller has its route contract beside it; contract.ts assembles them, and openapi.ts writes one document per audience."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The E2E lives outside src: e2e/console/iam/invitation.e2e.test.ts."}),e.jsx(s,{code:`await Server.create(AppModule, (config) => ({
  cors: {
    origins: [
      config.get('AUTH_APP_URL'),
      config.get('CONSOLE_ORIGIN'),
      config.get('BACKOFFICE_ORIGIN'),
      // turystack:audience-cors
    ],
  },
  description: 'Acme',
  docs: {
    provider: 'scalar',
    theme: 'default',
  },
  globalPrefix: 'api',
  healthMessage: 'Acme is healthy',
  port: config.get('PORT'),
  projects: [
    {
      name: 'auth',
      prefix: 'auth',
      title: 'Auth API',
    },
    // console · backoffice
    // turystack:audience-projects
  ],
  shutdownTimeoutMilliseconds: config.get('SHUTDOWN_TIMEOUT_MILLISECONDS'),
  title: 'Acme',
}))`,filename:"src/main.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each app points Kubb at its own document, apps/api/openapi/","<audience>",".json, so generating needs no server."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"turystack add audience store adds another at the markers: its controllers, a project, an origin in CORS and apps/store."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"One spelling"}),e.jsx("p",{className:"text-muted-foreground",children:"Request and response fields carry the column's name: user_id, workspace_mode, is_default. Closed sets are lowercase: active, single."}),e.jsx(s,{code:`export const profileResponse = z
  .object({
    user: userSchema
      .pick({
        user_id: true,
        name: true,
        email: true,
      })
      .extend({
        email_verified: z.boolean().meta({
          description: 'Whether the address was verified',
          example: true,
        }),
      }),
    organization: organizationSchema
      .pick({
        organization_id: true,
        workspace_mode: true,
        status: true,
      })
      .nullable(),
    workspaces: z.array(
      workspaceSchema.pick({
        workspace_id: true,
        is_default: true,
      }),
    ),
  })`,filename:"console/iam/profile/profile.controller.contract.ts",language:"ts"})]})]})}export{c as component};
