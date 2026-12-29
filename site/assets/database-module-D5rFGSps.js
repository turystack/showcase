import{j as e}from"./index-F7w5fGnK.js";import{C as s}from"./CodeBlock-D9zHDkNF.js";import{P as a}from"./PropsTable-bDDYiRSb.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const t=[{description:"The engine; picks the config block and builder",name:"adapter",required:!0,type:"'postgresql' | 'dynamodb'"},{description:"Connection URL. Required with 'postgresql'",name:"postgresql.url",required:!1,type:"string"},{description:"Region, prefix, endpoint. Required with 'dynamodb'",name:"dynamodb",required:!1,type:"DynamodbOptions"},{description:"Receives the engine's builder, returns the tables",name:"schemaResolver",required:!0,type:"(schema) => Tables"},{description:"Drizzle relations over the tables; PostgreSQL only",name:"relationsResolver",required:!1,type:"(tables, helpers) => Relations"}],o=[{description:"Entity and soft delete per table, from each domain",name:"tables",required:!0,type:"DatabaseTableRegistry"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"DatabaseModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Global module that connects and builds one repository per table. Register it once at the app root."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`DatabaseModule.register(
  options: DatabaseModuleOptions | ((config: ConfigService) => DatabaseModuleOptions),
  registration: { tables: DatabaseTableRegistry },
): DynamicModule`,filename:"database-module.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form injects ConfigService from @turystack/nestjs-config."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"registration"})," is optional until a domain augments"," ",e.jsx("code",{children:"DatabaseTableRegistry"}),"; then it is required."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Basic Usage"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Both tabs register PostgreSQL: a static object, or a config factory."}),e.jsx(s,{tabs:[{code:`import { Module } from '@nestjs/common'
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
export class AppModule {}`,label:"Static"},{code:`import { Module } from '@nestjs/common'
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
export class AppModule {}`,label:"From config"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Registering every domain's tables"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each domain exports its ",e.jsx("code",{children:"defineDatabaseTables"})," result. The app spreads them all."]}),e.jsx(s,{code:`DatabaseModule.register(databaseOptions, {
  tables: { ...orderTables, ...productTables, ...iamTables },
})`,filename:"app.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Leaving out a registered table, or naming another entity, does not compile."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Choosing the engine"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Passing the other engine's schema or config block is a compile error."}),e.jsx(s,{filename:"app.module.ts",language:"ts",tabs:[{code:`DatabaseModule.register(
  (config) => ({
    adapter: 'postgresql',
    postgresql: { url: config.get('DATABASE_URL') },
    relationsResolver: databaseRelations,
    schemaResolver: databaseSchema,
  }),
  { tables: { ...orderTables } },
)`,label:"PostgreSQL"},{code:`DatabaseModule.register(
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
)`,label:"DynamoDB"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"DatabaseModuleOptions"}),e.jsx(a,{props:t})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Registration"}),e.jsx(a,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Closing the connection"}),e.jsx("p",{className:"text-muted-foreground",children:"app.close() closes the connection once, after every other provider's onModuleDestroy. A second close is a no-op."}),e.jsx(s,{code:`await app.close()          // PostgreSQL: ends the pg pool
await moduleRef.close()    // DynamoDB: destroys the DynamoDBClient
await app.close()          // again: nothing happens`,filename:"main.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Each app binds @Transactional to its own engine at init, so a second app in the process never uses another's connection."})]})]})}export{c as component};
