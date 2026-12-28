import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/cli/monorepo')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Monorepo — Root & Workspace
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What the root of every repository create writes: one pnpm workspace,
					its scripts, its local services, its pipeline and its infra.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Workspace</h2>
				<CodeBlock
					code={`packages:
  - apps/*
  - blueprint
  - domains/*
  - packages/*`}
					filename="pnpm-workspace.yaml"
					language="yaml"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every domain is its own package, so a dependency between two
							domains is a line in a package.json
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The root tsconfig.json is a solution: tsc -b builds the packages,
							domains/iam, apps/api and apps/workers
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The API imports each domain by its dist, so pnpm build comes
							before the seed and pnpm dev
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Root scripts</h2>
				<CodeBlock
					code={`{
  "api:generate": "pnpm --filter ./apps/api run openapi && pnpm -r --if-present run sdk:generate && … && pnpm --filter ./blueprint run docs:sync --from ../apps/api/openapi",
  "build": "pnpm api:generate && tsc -b && pnpm -r --if-present run build",
  "check": "biome check .",
  "database:generate": "pnpm --filter ./packages/database database:generate",
  "database:migrate": "pnpm --filter ./packages/database database:migrate",
  "database:seed": "pnpm --filter ./apps/api database:seed",
  "design": "pnpm --filter ./apps/api run design & pnpm -r --parallel --if-present --filter '!./apps/api' run dev",
  "dev": "pnpm -r --parallel --if-present run dev",
  "docker:up": "docker compose up -d --wait",
  "gate": "turystack-proof run",
  "infra:check": "tsc -p infra && turystack-infra check",
  "infra:local": "pnpm --filter '@acme/workers^...' run build && pnpm --filter ./apps/workers run infra:local",
  "pipeline:check": "turystack-pipeline check",
  "pipeline:generate": "turystack-pipeline generate",
  "test": "pnpm build && pnpm -r --if-present run test",
  "test:e2e": "pnpm -r --workspace-concurrency=1 --if-present run test:e2e",
  "typecheck": "pnpm api:generate && tsc -b && pnpm -r --if-present run alias && pnpm -r --if-present run typecheck"
}`}
					filename="package.json"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					pnpm dev starts every app behind portless; pnpm design starts the
					frontends on the contract's mocks, with no API.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Local services</h2>
				<p className="text-muted-foreground">
					docker-compose.yml brings up Postgres and Floci, the local AWS;
					turystack add dynamodb adds DynamoDB Local and turystack add redis
					adds Valkey. The suffix keeps each repository's ports apart.
				</p>
				<CodeBlock
					code={`name: acme-46904

services:
  postgres:
    image: postgres:16-alpine
    ports:
      - '127.0.0.1:\${DATABASE_PORT:-46904}:5432'
    environment:
      POSTGRES_USER: acme
      POSTGRES_PASSWORD: acme
      POSTGRES_DB: acme

  floci:
    image: floci/floci:2.7.0-compat
    ports:
      - '127.0.0.1:\${FLOCI_PORT:-46905}:4566'
    # …

  # turystack:compose-services`}
					filename="docker-compose.yml"
					language="yaml"
				/>
				<p className="text-muted-foreground text-sm">
					User, password and database are the project name. 46904 is a random
					free port, so it differs per repository.
				</p>
				<p className="text-muted-foreground text-sm">
					pnpm infra:local creates on Floci the bus, the queues and the
					functions of apps/workers. The API refuses to boot without the bus.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Pipeline and infra
				</h2>
				<CodeBlock
					code={`export default definePipeline({
  apps: [
    {
      kind: 'api',
      name: 'api',
    },
    {
      kind: 'spa',
      name: 'auth',
    },
    // console · backoffice
    {
      kind: 'docs',
      name: 'blueprint',
    },
    {
      kind: 'workers',
      name: 'workers',
      unitTests: false,
    },
    // turystack:pipeline-apps
  ],
  baseBranch: 'main',
  domains: [
    {
      name: 'iam',
    },
    // turystack:pipeline-domains
  ],
  node: '24',
  // packages: brand · database · events · oauth-clients · theme · web-ui
  project: 'acme',
  services: {
    floci: '2.7.0-compat',
    postgres: '16-alpine',
  },
})`}
					filename="pipeline/pipeline.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							pnpm pipeline:generate renders .github/workflows from this file;
							pipeline:check fails on a hand edit
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							infra/infra.ts says where each app runs on AWS: the API on ECS
							Fargate, each SPA on CloudFront, the blueprint on Amplify
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							add domain and add audience name their project at the markers and
							render the workflows again
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
