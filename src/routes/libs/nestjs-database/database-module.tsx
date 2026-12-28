import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/database-module')({
	component: Page,
})

const options = [
	{
		description: 'The engine; picks the config block and builder',
		name: 'adapter',
		required: true,
		type: "'postgresql' | 'dynamodb'",
	},
	{
		description: "Connection URL. Required with 'postgresql'",
		name: 'postgresql.url',
		required: false,
		type: 'string',
	},
	{
		description: "Region, prefix, endpoint. Required with 'dynamodb'",
		name: 'dynamodb',
		required: false,
		type: 'DynamodbOptions',
	},
	{
		description: "Receives the engine's builder, returns the tables",
		name: 'schemaResolver',
		required: true,
		type: '(schema) => Tables',
	},
	{
		description: 'Drizzle relations over the tables; PostgreSQL only',
		name: 'relationsResolver',
		required: false,
		type: '(tables, helpers) => Relations',
	},
]

const registration = [
	{
		description: 'Entity and soft delete per table, from each domain',
		name: 'tables',
		required: true,
		type: 'DatabaseTableRegistry',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					DatabaseModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Global module that connects and builds one repository per table.
					Register it once at the app root.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`DatabaseModule.register(
  options: DatabaseModuleOptions | ((config: ConfigService) => DatabaseModuleOptions),
  registration: { tables: DatabaseTableRegistry },
): DynamicModule`}
					filename="database-module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form injects ConfigService from @turystack/nestjs-config.
				</p>
				<p className="text-muted-foreground text-sm">
					<code>registration</code> is optional until a domain augments{' '}
					<code>DatabaseTableRegistry</code>; then it is required.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Basic Usage</h2>
				<p className="text-muted-foreground text-sm">
					Both tabs register PostgreSQL: a static object, or a config factory.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `import { Module } from '@nestjs/common'
import { DatabaseModule } from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'
import { orderTables } from '@repo/orders'

@Module({
  imports: [
    DatabaseModule.register(
      {
        adapter: 'postgresql',
        postgresql: { url: 'postgres://localhost:5432/app' },
        schemaResolver: databaseSchema,
      },
      { tables: { ...orderTables } },
    ),
  ],
})
export class AppModule {}`,
							label: 'Static',
						},
						{
							code: `import { Module } from '@nestjs/common'
import { ConfigModule, defineConfigSchema } from '@turystack/nestjs-config'
import { DatabaseModule } from '@turystack/nestjs-database'
import { databaseSchema } from '@repo/database'
import { orderTables } from '@repo/orders'
import { z } from 'zod'

const configSchema = defineConfigSchema({ DATABASE_URL: z.string() })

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
							label: 'From config',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Registering every domain's tables
				</h2>
				<p className="text-muted-foreground text-sm">
					Each domain exports its <code>defineDatabaseTables</code> result. The
					app spreads them all.
				</p>
				<CodeBlock
					code={`DatabaseModule.register(databaseOptions, {
  tables: { ...orderTables, ...productTables, ...iamTables },
})`}
					filename="app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Leaving out a registered table, or naming another entity, does not
					compile.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Choosing the engine
				</h2>
				<p className="text-muted-foreground text-sm">
					Passing the other engine's schema or config block is a compile error.
				</p>
				<CodeBlock
					filename="app.module.ts"
					language="ts"
					tabs={[
						{
							code: `DatabaseModule.register(
  (config) => ({
    adapter: 'postgresql',
    postgresql: { url: config.get('DATABASE_URL') },
    relationsResolver: databaseRelations,
    schemaResolver: databaseSchema,
  }),
  { tables: { ...orderTables } },
)`,
							label: 'PostgreSQL',
						},
						{
							code: `DatabaseModule.register(
  (config) => ({
    adapter: 'dynamodb',
    dynamodb: {
      region: config.get('AWS_REGION'),
      tablePrefix: config.get('DYNAMODB_TABLE_PREFIX'),
      endpoint: config.get('DYNAMODB_ENDPOINT'), // DynamoDB Local, in tests
    },
    // no relationsResolver: a key-value store has no relations
    schemaResolver: databaseSchema,
  }),
  { tables: { ...auditTables } },
)`,
							label: 'DynamoDB',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					DatabaseModuleOptions
				</h2>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Registration</h2>
				<PropsTable props={registration} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Closing the connection
				</h2>
				<p className="text-muted-foreground">
					app.close() closes the connection once, after every other provider's
					onModuleDestroy. A second close is a no-op.
				</p>
				<CodeBlock
					code={`await app.close()          // PostgreSQL: ends the pg pool
await moduleRef.close()    // DynamoDB: destroys the DynamoDBClient
await app.close()          // again: nothing happens`}
					filename="main.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Each app binds @Transactional to its own engine at init, so a second
					app in the process never uses another's connection.
				</p>
			</div>
		</div>
	)
}
