import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/')({
	component: Page,
})

const FEATURES = [
	'Two engines, one module: PostgreSQL (Drizzle) or DynamoDB',
	'One repository per table via @InjectRepository, typed by the schema',
	'Prefixed, time-sortable ids (inv_…) made by the repository on insert',
	'Rows hydrate into the entity each domain registers',
	'Soft delete in the type: physical deletes vanish, purge* remains',
	'findPage takes query-dsl filters and returns its PaginatedResponse',
	'@Transactional over AsyncLocalStorage, with commit hooks',
	'upsertMany: many rows in one all-or-nothing statement (PostgreSQL)',
	'created_by / updated_by stamped from the request context',
	'The connection closes once, with the app',
	'Both engines tested against a real server in Docker',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-database
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Define the schema once, inject one typed repository per table.
					PostgreSQL through Drizzle, or DynamoDB.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<p className="text-muted-foreground">
					Each engine's driver is an optional peer: install only the one you
					use.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `# PostgreSQL
pnpm add @turystack/nestjs-database drizzle-orm pg

# DynamoDB
pnpm add @turystack/nestjs-database @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb`,
							label: 'pnpm',
						},
						{
							code: `# PostgreSQL
npm install @turystack/nestjs-database drizzle-orm pg

# DynamoDB
npm install @turystack/nestjs-database @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb`,
							label: 'npm',
						},
						{
							code: `# PostgreSQL
yarn add @turystack/nestjs-database drizzle-orm pg

# DynamoDB
yarn add @turystack/nestjs-database @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb`,
							label: 'yarn',
						},
						{
							code: `# PostgreSQL
bun add @turystack/nestjs-database drizzle-orm pg

# DynamoDB
bun add @turystack/nestjs-database @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb`,
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					The host app also provides these peers:
				</p>
				<CodeBlock
					code={`pnpm add @nestjs/common @nestjs/core @turystack/exceptions \\
  @turystack/nestjs-config @turystack/query-dsl reflect-metadata`}
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The PostgreSQL builder lives at{' '}
					<code className="text-lib">
						@turystack/nestjs-database/postgresql
					</code>
					, so a DynamoDB app never loads Drizzle.
				</p>
				<p className="text-muted-foreground text-sm">
					Dev tooling for PostgreSQL. On DynamoDB, tables are infrastructure
					(CDK, Terraform).
				</p>
				<CodeBlock
					tabs={[
						{
							code: `# PostgreSQL only
pnpm add -D drizzle-kit @types/pg`,
							label: 'pnpm',
						},
						{
							code: `# PostgreSQL only
npm install -D drizzle-kit @types/pg`,
							label: 'npm',
						},
						{
							code: `# PostgreSQL only
yarn add -D drizzle-kit @types/pg`,
							label: 'yarn',
						},
						{
							code: `# PostgreSQL only
bun add -D drizzle-kit @types/pg`,
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{FEATURES.map((feature) => (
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

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Start</h2>
				<p className="text-muted-foreground text-sm">
					1. Define the schema in the package that owns the database model:
				</p>
				<CodeBlock
					code={`import {
  defineDatabaseSchema,
  type InferDatabaseConfig,
} from '@turystack/nestjs-database'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  organization: schema.table({
    organization_id: schema.id('org'),
    name: schema.text().notNull(),
  }),
  order: schema.table({
    order_id: schema.id('ord'), // ord_…, made by the repository on insert
    organization_id: schema.idRef('org').notNull(),
    status: schema.text().notNull(),
    deleted_at: schema.timestamp(),
  }),
}))

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDatabaseConfig<ReturnType<typeof databaseSchema>> {}
}`}
					filename="database.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					2. Register each table's entity in the domain that owns it:
				</p>
				<CodeBlock
					code={`import {
  defineDatabaseTables,
  type InferDatabaseTables,
} from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'

export const orderTables = defineDatabaseTables(databaseSchema, {
  order: { entity: OrderEntity, softDelete: 'deleted_at' },
})

declare module '@turystack/nestjs-database' {
  interface DatabaseTableRegistry extends InferDatabaseTables<typeof orderTables> {}
}`}
					filename="database.tables.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					3. Register the module once at the app root. It is global:
				</p>
				<CodeBlock
					filename="app.module.ts"
					language="ts"
					tabs={[
						{
							code: `import { Module } from '@nestjs/common'
import { ConfigModule } from '@turystack/nestjs-config'
import { DatabaseModule } from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'
import { orderTables } from '@repo/orders'
import { configSchema } from './config.schema'

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    DatabaseModule.register(
      (config) => ({
        adapter: 'postgresql',
        postgresql: { url: config.get('DATABASE_URL') },
        schemaResolver: databaseSchema,
      }),
      { tables: { ...orderTables } },
    ),
  ],
})
export class AppModule {}`,
							label: 'PostgreSQL',
						},
						{
							code: `import { Module } from '@nestjs/common'
import { ConfigModule } from '@turystack/nestjs-config'
import { DatabaseModule } from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'
import { auditTables } from '@repo/audit'
import { configSchema } from './config.schema'

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    DatabaseModule.register(
      (config) => ({
        adapter: 'dynamodb',
        dynamodb: {
          region: config.get('AWS_REGION'),
          tablePrefix: config.get('DYNAMODB_TABLE_PREFIX'),
        },
        schemaResolver: databaseSchema,
      }),
      { tables: { ...auditTables } },
    ),
  ],
})
export class AppModule {}`,
							label: 'DynamoDB',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					4. Inject the repository of each table the use-case touches:
				</p>
				<CodeBlock
					filename="cancel-order.ts"
					language="ts"
					tabs={[
						{
							code: `import { Injectable } from '@nestjs/common'
import {
  InjectRepository,
  type PrefixedId,
  type Repository,
  Transactional,
} from '@turystack/nestjs-database'

export type CancelOrderInput = {
  order_id: PrefixedId<'ord'>
  organization_id: PrefixedId<'org'>
}

@Injectable()
export class CancelOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  @Transactional()
  async execute(input: CancelOrderInput) {
    const order = await this.orderRepository.findByIdOrThrow(
      input.order_id,
      () => new OrderNotFoundError(input.order_id),
    )

    order.checkIfBelongsToOrganization(input.organization_id)

    return this.orderRepository.updateById(order.order_id, { status: 'cancelled' })
  }
}`,
							label: 'PostgreSQL',
						},
						{
							code: `import { Injectable } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class ListAuditEventsUseCase {
  constructor(
    @InjectRepository('audit_event')
    private readonly auditEventRepository: Repository<'audit_event'>,
  ) {}

  // Reads walk a declared key path. Cursor pages only.
  execute(organization_id: string, query: ListAuditEventsQuery) {
    return this.auditEventRepository.findPage({
      partition: organization_id,
      direction: 'desc',
      pagination: query.pagination,
    })
  }
}`,
							label: 'DynamoDB',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					A call the engine cannot serve cheaply is absent from the type.
				</p>
			</div>
		</div>
	)
}
