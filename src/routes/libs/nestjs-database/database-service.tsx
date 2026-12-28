import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/database-service')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					DatabaseService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The connection, and nothing about tables. Tables come one at a time
					through <code className="text-lib">@InjectRepository</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`class DatabaseService {
  get raw(): ResolvedDatabase // the engine client, on the transaction in flight
}`}
					filename="database-service.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					For work that is not one table's: a health probe, a migration runner,
					a cleanup job.
				</p>
				<p className="text-muted-foreground text-sm">
					<code>DATABASE_SERVICE</code> is its DI token, for a fake in a test.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					raw
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground">
					The Drizzle client, transaction-aware. Inside{' '}
					<code className="text-lib">@Transactional</code> it is the
					transaction.
				</p>
				<CodeBlock
					code={`import { sql } from 'drizzle-orm'
import { DatabaseService } from '@turystack/nestjs-database'

@Injectable()
export class DatabaseHealth {
  constructor(private readonly databaseService: DatabaseService) {}

  async check() {
    await this.databaseService.raw.execute(sql\`SELECT 1\`)
  }
}`}
					filename="database.health.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					On DynamoDB <code>raw</code> is typed <code>unknown</code>: its client
					is a command bus, not a query builder.
				</p>
				<p className="text-muted-foreground text-sm">
					Inside a use-case, prefer the table's own{' '}
					<code>repository.raw(sql`…`)</code> or <code>query()</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Clearing tables
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground">
					<code className="text-lib">deletionOrder(tables)</code> returns the
					table names children first, read from the foreign keys.
				</p>
				<CodeBlock
					code={`import { sql } from 'drizzle-orm'
import { DatabaseService } from '@turystack/nestjs-database'
import { deletionOrder } from '@turystack/nestjs-database/postgresql'
import { tables } from '@repo/database/migration'

export async function clearDatabase(databaseService: DatabaseService) {
  // schema keys, children first; snake_case keys are the SQL names
  for (const name of deletionOrder(tables)) {
    await databaseService.raw.execute(sql\`DELETE FROM \${sql.identifier(name)}\`)
  }
}`}
					filename="test/clear-database.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The same order serves a test cleanup or a retention job.
				</p>
			</div>
		</div>
	)
}
