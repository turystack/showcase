import{j as e}from"./index-Bf8pBqTW.js";import{C as t}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";function o(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"DatabaseService"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["The connection, and nothing about tables. Tables come one at a time through ",e.jsx("code",{className:"text-lib",children:"@InjectRepository"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`class DatabaseService {
  get raw(): ResolvedDatabase // the engine client, on the transaction in flight
}`,filename:"database-service.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"For work that is not one table's: a health probe, a migration runner, a cleanup job."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"DATABASE_SERVICE"})," is its DI token, for a fake in a test."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["raw",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsxs("p",{className:"text-muted-foreground",children:["The Drizzle client, transaction-aware. Inside"," ",e.jsx("code",{className:"text-lib",children:"@Transactional"})," it is the transaction."]}),e.jsx(t,{code:`import { sql } from 'drizzle-orm'
import { DatabaseService } from '@turystack/nestjs-database'

@Injectable()
export class DatabaseHealth {
  constructor(private readonly databaseService: DatabaseService) {}

  async check() {
    await this.databaseService.raw.execute(sql\`SELECT 1\`)
  }
}`,filename:"database.health.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["On DynamoDB ",e.jsx("code",{children:"raw"})," is typed ",e.jsx("code",{children:"unknown"}),": its client is a command bus, not a query builder."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Inside a use-case, prefer the table's own"," ",e.jsx("code",{children:"repository.raw(sql`…`)"})," or ",e.jsx("code",{children:"query()"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["Clearing tables",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{className:"text-lib",children:"deletionOrder(tables)"})," returns the table names children first, read from the foreign keys."]}),e.jsx(t,{code:`import { sql } from 'drizzle-orm'
import { DatabaseService } from '@turystack/nestjs-database'
import { deletionOrder } from '@turystack/nestjs-database/postgresql'
import { tables } from '@repo/database/migration'

export async function clearDatabase(databaseService: DatabaseService) {
  // schema keys, children first; snake_case keys are the SQL names
  for (const name of deletionOrder(tables)) {
    await databaseService.raw.execute(sql\`DELETE FROM \${sql.identifier(name)}\`)
  }
}`,filename:"test/clear-database.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The same order serves a test cleanup or a retention job."})]})]})}export{o as component};
