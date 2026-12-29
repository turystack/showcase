import{j as e}from"./index-BONnMOjz.js";import{C as a}from"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/cli"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The CLI builds monorepos, and only monorepos. A new repository already signs people in; you grow it one audience or domain at a time."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Create a project"}),e.jsx(a,{tabs:[{code:"npx @turystack/cli create acme",label:"npx"},{code:"pnpm dlx @turystack/cli create acme",label:"pnpm"}]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The generated repository is pnpm only: its workspace file is how the law detects a Turystack repository."}),e.jsx(a,{code:`$ npx @turystack/cli create acme

┌  Create a Turystack monorepo
◇  Locales the apps ship
│  English
◇  Install the Turystack skills into this repository?
│  Yes
◇  Repository summary
│  Name       acme
│  Location   ~/projects/acme
│  Shape      apps/ · domains/ · packages/
│  Locales    en (base en)
│  Skills     installed
│  Install    pnpm install
◇  Create this repository?
│  Create
◇  Repository created
◇  Dependencies installed
◇  Source written
◇  Repository formatted
◇  SDK generated
◇  Pipeline generated
◇  Migrations generated
◇  Monorepo created
│  Location   ~/projects/acme
│  API        apps/api · audiences auth · console · backoffice
│  Sign-in    apps/auth
│  Apps       apps/console · apps/backoffice
│  …
◇  Skills installed
└  cd acme && pnpm docker:up && pnpm build && pnpm database:migrate && pnpm database:seed && pnpm dev`,filename:"terminal",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"With --skip-install, the SDK, pipeline and migration steps are skipped and the last line runs them after pnpm install."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The API and the seed publish to a local event bus: run pnpm infra:local once, after pnpm build. Without it they stop and name the command."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What create produces"}),e.jsx(a,{code:`acme/
├── apps/
│   ├── api            the API, its three audiences, the OAuth server
│   ├── auth           the sign-in app — every auth screen
│   ├── console        the organization's app, one organization
│   ├── backoffice     the operator's app, every organization
│   └── workers        the Lambda handlers, behind the event bus
├── blueprint/         the product's Docs, Board and Design
├── domains/
│   └── iam            people, organizations, workspaces, roles
├── packages/
│   ├── brand          who the product is: name, colours, marks
│   ├── database       schema, relations, migrations
│   ├── events         every event, and the AsyncAPI document
│   ├── theme          the design over react-ui, as named themes
│   ├── web-ui         what every web app renders the same way
│   ├── mobile-ui      the native pair of web-ui, folders only
│   └── oauth-clients  who may sign a person in
├── pipeline/          pipeline.ts — what CI runs
├── infra/             infra.ts — where each app runs on AWS
├── docker-compose.yml
├── .env · .env.example
└── pnpm-workspace.yaml`,filename:"acme",language:"bash"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each audience is one API surface, one OpenAPI document and one app. A product app holds no auth code: ","<AuthProvider>"," is the integration."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Audiences"}),e.jsx(a,{code:`audience     surface               app              permissions
auth         /api/v1/auth          apps/auth        auth:
console      /api/v1/console       apps/console     console:
backoffice   /api/v1/backoffice    apps/backoffice  backoffice:`,filename:"audiences",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"console reads one organization from the session; backoffice reads across them, so it is a separate app, never a route."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Every app runs behind portless at ","http://<app>.acme.localhost:1356",", so the repository needs Node 24."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Link a Turystack checkout"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"For library work only: dependencies become file links into the checkout, so a change is tested before any publish."}),e.jsx(a,{code:`pnpm --dir cli build
node cli/dist/index.js create acme --local-root .`,language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Non-interactive examples"}),e.jsx(a,{tabs:[{code:"turystack create acme --yes --locales en,pt-br",label:"Create"},{code:`cd acme
turystack add audience store --yes`,label:"Add audience"},{code:`cd acme
turystack add domain order --entity order --id-prefix ord --yes`,label:"Add domain"},{code:`cd acme
turystack add search-index catalog product --id-prefix prd --yes`,label:"Add search index"},{code:`cd acme
turystack add redis --for cache`,label:"Add Redis"},{code:`cd acme
turystack skills --yes --claude --skills harness,proof-mode,backend`,label:"Skills"}]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"add runs inside the repository. add audience writes /api/v1/store, apps/store, its OAuth client and STORE_ORIGIN."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"add search-index writes the index and its test in domains/catalog/src/search and registers SearchModule in apps/api."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"add redis writes Valkey in docker-compose.yml (127.0.0.1, the instance port plus three) and REDIS_URL in .env; --for cache, lock or idempotency also registers those modules in apps/api. create ships no Redis."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsx(a,{code:`Usage:
  turystack create <name> [options]        a repository that already signs people in
  turystack add audience <name> [options]  an API surface and the app that consumes it
  turystack add domain <name> [options]    a domain package — @<project>/<name>
  turystack add search-index <domain> <name> [options]
                                           a search index on a domain's table
  turystack add dynamodb [options]         DynamoDB local, for a table on the DynamoDB adapter
  turystack add redis [options]            Valkey (Redis) local, for nestjs-cache, lock and idempotency
  turystack skills [options]

Create options:
  --locales <list>         locales the apps ship, the first is the base: pt-br,en,es,fr,de,it (default pt-br)
  --no-skills              Skip installing the Turystack skills into .claude/skills
  --whatsapp               Send the sign-in code by WhatsApp too (Meta Cloud API); default no

Audience options:
  --permissions <ns>       the permission namespace its routes check (default: its name)

Domain options:
  --entity <name>          its first aggregate, under src/entities/<name>/ (--yes requires it)
  --id-prefix <abc>        the id prefix of that entity's table, 2–4 lowercase letters (--yes requires it)
  --prefix <ID>            the id prefix of its rules in the blueprint (default: from the name, iam → IAM)
  --code <abc>             its 3-letter code: it names its workers' AWS resources

Search index options:
  --id-prefix <abc>        the prefix of the table's key; required when the table does not exist yet

Redis options:
  --for <list>             also register them in apps/api: cache, lock, idempotency

Skills options:
  --claude                 Install into .claude/skills
  --codex                  Install into .codex/skills
  --skills <harness,proof-mode,architecture,modeling,backend,frontend,frontend-primitives,blueprint>

Shared options:
  --local-root <path>      Link a Turystack checkout instead of the published packages
  --skip-install
  --yes                    Use defaults and disable prompts
  --help
  --version`,filename:"turystack --help",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Every generated package is formatted with Biome before the CLI finishes, with --skip-install too."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Command organization"}),e.jsx("p",{className:"text-muted-foreground",children:"The entrypoint only routes. Each command owns its parser, prompts, runner and tests; workspace/ holds what they share."}),e.jsx(a,{code:`src/
├── index.ts               routes the command, prints --help
├── commands/
│   ├── create/            args · prompts · create-workspace · dependencies
│   │   └── templates/     api · web · iam · database · contract · i18n
│   │                      theme · web-ui · mobile-ui · blueprint · brand
│   │                      events · workers · oauth-clients · pipeline · infra
│   ├── add/
│   │   ├── audience/      args · prompts · add-audience
│   │   ├── domain/        args · prompts · add-domain · domain-template
│   │   ├── search-index/  args · prompts · add-search-index
│   │   ├── dynamodb/      args · add-dynamodb · dynamodb-template
│   │   └── redis/         args · add-redis · redis-template
│   └── skills/            args · prompts · skills
└── workspace/             env · oauth-clients · biome · format · locales
                           manifest · names · portless · root`,filename:"@turystack/cli",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"cli/templates/ holds the files copied as they are: the blueprint, the brand, the theme and the web sources."})]})]})}export{n as component};
