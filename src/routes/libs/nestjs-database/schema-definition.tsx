import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/schema-definition')(
	{
		component: Page,
	},
)

const helpers = [
	{
		description: 'Identity helper that keeps the inferred tables',
		name: 'defineDatabaseSchema(resolver)',
		type: '(schema: PgSchemaBuilder) => Tables',
	},
	{
		description: 'The same helper for DynamoDB',
		name: 'defineDynamoDatabaseSchema(resolver)',
		type: '(t: DynamoSchemaBuilder) => Tables',
	},
	{
		description: 'Relations typed by the schema; PostgreSQL only',
		name: 'defineDatabaseRelations(schema, resolver)',
		type: '(tables, helpers) => Relations',
	},
	{
		description: 'Payload that augments DatabaseServiceRegistry',
		name: 'InferDatabaseConfig<Schema, Relations?>',
		type: 'type',
	},
	{
		description: 'DynamoDB payload; carries only the schema',
		name: 'InferDynamoDatabaseConfig<Schema>',
		type: 'type',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Schema Definition
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Tables, relations and typing in one file, owned by the database
					package.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					database.schema.ts
				</h2>
				<p className="text-muted-foreground">
					The schema resolver, the relations and the registry augmentation that
					types every repository.
				</p>
				<CodeBlock
					filename="database.schema.ts"
					language="ts"
					tabs={[
						{
							code: `import {
  defineDatabaseRelations,
  defineDatabaseSchema,
  type InferDatabaseConfig,
} from '@turystack/nestjs-database'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  user: schema.table({
    user_id: schema.id('usr'),
    name: schema.text('name').notNull(),
    email: schema.text('email').notNull(),
  }),
  product: schema.table({
    product_id: schema.id('prd'),
    user_id: schema.idRef('usr').notNull(),
    name: schema.text('name').notNull(),
    price: schema.integer('price').notNull(),
  }),
}))

export const databaseRelations = defineDatabaseRelations(
  databaseSchema,
  (tables, { relations }) => ({
    userRelations: relations(tables.user, ({ many }) => ({
      products: many(tables.product),
    })),
    productRelations: relations(tables.product, ({ one }) => ({
      user: one(tables.user, {
        fields: [tables.product.user_id],
        references: [tables.user.user_id],
      }),
    })),
  }),
)

declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDatabaseConfig<
      ReturnType<typeof databaseSchema>,
      ReturnType<typeof databaseRelations>
    > {}
}`,
							label: 'PostgreSQL',
						},
						{
							code: `import {
  defineDynamoDatabaseSchema,
  type InferDynamoDatabaseConfig,
} from '@turystack/nestjs-database'

// You declare attributes AND the paths a read may take. There is no query
// planner to fall back on: only declared key paths are in the type.
export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  product: t.table({
    attributes: {
      user_id: t.string(),
      product_id: t.id('prd'),
      name: t.string(),
      price: t.number(),
      specs: t.map().optional(),
    },
    // the pair that addresses an item
    key: { partition: 'user_id', sort: 'product_id' },
    // every other read path, declared
    indexes: {
      byName: { partition: 'user_id', sort: 'name' },
    },
  }),
}))

// No relations resolver: relations have no counterpart here. A product that
// belongs to a user is a partition, not a foreign key.
declare module '@turystack/nestjs-database' {
  interface DatabaseServiceRegistry
    extends InferDynamoDatabaseConfig<ReturnType<typeof databaseSchema>> {}
}`,
							label: 'DynamoDB',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					The object key names the table, snake_cased on PostgreSQL. Entities
					and soft delete are registered per domain, in{' '}
					<code className="text-lib">defineDatabaseTables</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					Every table also gets <code className="text-lib">is_test</code> from
					the builder. Declaring it by hand is refused — see Audit stamping.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Ids</h2>
				<p className="text-muted-foreground">
					Every table keys on its own id, <code>{'<prefix>_<24 base62>'}</code>.
					The prefix names the table; the repository makes the id on insert.
				</p>
				<CodeBlock
					filename="database.schema.ts"
					language="ts"
					tabs={[
						{
							code: `export const databaseSchema = defineDatabaseSchema((schema) => ({
  iam_organization: schema.table({
    organization_id: schema.id('org'),
    name: schema.text().notNull(),
  }),
  billing_invoice: schema.table(
    {
      invoice_id: schema.id('inv'),                    // the key: inv_…
      organization_id: schema.idRef('org').notNull(),  // another table's id
      total_cents: schema.integer().notNull(),
    },
    (table, tables) => [
      schema.foreignKey({
        columns: [table.organization_id],
        foreignColumns: [tables.iam_organization.organization_id],
        name: 'billing_invoice_organization_fk',
      }),
    ],
  ),
}))`,
							label: 'PostgreSQL',
						},
						{
							code: `export const databaseSchema = defineDynamoDatabaseSchema((t) => ({
  iam_organization: t.table({
    attributes: { organization_id: t.id('org'), name: t.string() },
    key: { partition: 'organization_id' },
  }),
  billing_invoice: t.table({
    attributes: {
      organization_id: t.idRef('org'),
      invoice_id: t.id('inv'),
      total_cents: t.number(),
    },
    key: { partition: 'organization_id', sort: 'invoice_id' },
  }),
}))`,
							label: 'DynamoDB',
						},
					]}
				/>
				<CodeBlock
					code={`inv_00VcSw3dLl22WLbtStzBfjYI
│   │        └─ 15 random base62 (~89 bits)
│   └─ 9 base62: milliseconds since the epoch
└─ prefix: 2 to 4 lowercase letters, one table`}
					filename="anatomy"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					Time comes first, so ids sort by creation as plain strings, byte by
					byte. Two ids of the same millisecond order at random; both stay
					unique.
				</p>
				<p className="text-muted-foreground text-sm">
					That is why the column is <code>text COLLATE "C"</code>: a default
					collation folds case and would scramble the order.
				</p>
				<CodeBlock
					code={`"invoice_id" text COLLATE "C" PRIMARY KEY NOT NULL,
"organization_id" text COLLATE "C" NOT NULL`}
					filename="drizzle/0001_billing.sql"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					<code>schema.id</code> is primary key and not null by itself.{' '}
					<code>schema.idRef</code> is nullable until <code>.notNull()</code>,
					and the constraint stays in <code>schema.foreignKey</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					Both are typed <code>{"PrefixedId<'inv'>"}</code>, so another table's
					id does not compile in their place.
				</p>
				<p className="text-muted-foreground text-sm">
					On DynamoDB, <code>t.id</code> is the partition or the sort key, one
					per table. <code>t.idRef</code> takes <code>.optional()</code>.
				</p>
				<CodeBlock
					code={`missing or invalid prefix   not 2 to 4 lowercase letters: schema.id('Inv')
duplicate prefix            two tables declare 'inv'; the error names both
reserved prefix             obx, tre, idk belong to a library's own table
idRef to an unknown prefix  schema.idRef('xyz') and no table owns xyz
uuid key with no default    a lone uuid primary key: declare schema.id('<prefix>')
two own ids (DynamoDB)      a table has one t.id; the others are t.idRef
id off the key (DynamoDB)   t.id is the partition or the sort key`}
					filename="refused at boot"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					The reserved prefixes are exported as{' '}
					<code className="text-lib">RESERVED_ID_PREFIXES</code>: an{' '}
					<code>obx_…</code> is an outbox row in every project.
				</p>
				<p className="text-muted-foreground text-sm">
					A text key the caller writes (a natural key), a key with a database
					default and a composite key are left as they are.
				</p>
				<p className="text-muted-foreground text-sm">
					The entity validates the same id with{' '}
					<code className="text-lib">{"PrefixedIdSchema('inv')"}</code>, from{' '}
					<a
						className="text-lib underline"
						href="/libs/fields/collections"
					>
						@turystack/fields
					</a>
					. <code>generateId</code> is for fixtures and tests; the project never
					makes an id by hand.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One file per domain
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Each domain defines its tables beside its enums. schema/database.ts
					joins them all, relations included.
				</p>
				<CodeBlock
					code={`import { billingTables } from './billing.js'
import { iamTables } from './iam.js'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...iamTables(schema),
  ...billingTables(schema),
}))`}
					filename="schema/database.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					database.migration.ts
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground">
					Materializes the schema into Drizzle tables for{' '}
					<code className="text-lib">drizzle-kit</code> and Drizzle Studio.
				</p>
				<CodeBlock
					code={`import {
  createSchemaBuilder,
  materializeSchema,
} from '@turystack/nestjs-database/postgresql'

import { databaseSchema } from './database.schema'

const resolved = databaseSchema(createSchemaBuilder())

export const tables = materializeSchema(resolved)
export const { user, product } = tables`}
					filename="database.migration.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					drizzle.config.ts
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground">
					Point <code className="text-lib">drizzle-kit</code> at the migration
					file:
				</p>
				<CodeBlock
					code={`import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  casing: 'snake_case', // the same casing the runtime client uses
  schema: './src/database.migration.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})`}
					filename="drizzle.config.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Migrations, on the other engine
				</h2>
				<p className="text-muted-foreground text-sm">
					DynamoDB has no DDL to migrate. Tables and indexes are infrastructure
					(CDK, Terraform).
				</p>
				<p className="text-muted-foreground text-sm">
					The schema still types the repositories; it just does not create the
					table.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Available Column Types
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground">
					Every Drizzle PostgreSQL column type. Common ones:
				</p>
				<CodeBlock
					code={`schema.id('prefix')     // the table's own key
schema.idRef('prefix')  // another table's id
schema.text('column_name')
schema.varchar('column_name', { length: 255 })
schema.integer('column_name')
schema.bigint('column_name', { mode: 'number' })
schema.serial('column_name')
schema.boolean('column_name')
schema.timestamp('column_name')
schema.date('column_name')
schema.json('column_name')
schema.jsonb('column_name')
schema.numeric('column_name', { precision: 10, scale: 2 })`}
					filename="column-types.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Helpers</h2>
				<p className="text-muted-foreground text-sm">
					DynamoDB attributes: <code>t.string()</code>, <code>number</code>,{' '}
					<code>boolean</code>, <code>binary</code>, <code>list</code>,{' '}
					<code>map</code>, each with <code>.optional()</code>.
				</p>
				<p className="text-muted-foreground text-sm">
					There is no <code>.primaryKey()</code> there: the key is the table's{' '}
					<code>key</code> block, other paths go in <code>indexes</code>.
				</p>
				<PropsTable props={helpers} />
			</div>
		</div>
	)
}
