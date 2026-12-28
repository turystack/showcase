import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-testing/database-cases')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Database</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Database cases
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Cases that run a use-case on the real repositories, in the same file
					as its unit cases.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Setup</h2>
				<p className="max-w-3xl text-muted-foreground">
					The run’s database is created and migrated once, then dropped.
					PostgreSQL not answering fails the run.
				</p>
				<CodeBlock
					code={`// vitest.global.ts
import { testDatabase } from '@turystack/nestjs-testing/database'

export const { setup, teardown } = testDatabase({
  environmentFile: path.resolve(root, '../../.env'),
  migrationsFolder: path.resolve(root, '../../packages/database/drizzle'),
})

// vitest.setup.ts: a unit case runs a @Transactional() method as written
import { passThroughTransactions } from '@turystack/nestjs-database/testing'

passThroughTransactions()`}
					filename="vitest.global.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">withDatabase</h2>
				<p className="max-w-3xl text-muted-foreground">
					Returns the test function of the file. Each case runs in a transaction
					that rolls back.
				</p>
				<CodeBlock
					code={`import { withDatabase } from '@turystack/nestjs-testing/database'

const databaseTest = withDatabase({
  imports: [ContextModule.register()],
  providers: [GetRoleUseCase, SeedIam],
  relationsResolver: databaseRelations,
  schemaResolver: databaseSchema,
  seed: (database) => database.get(SeedIam).execute(),
  tables: iamTables,
})

databaseTest('reads a role nobody holds', async ({ database }) => {
  const role = await database.repository('iam_role').insert(input)

  await expect(
    database.get(GetRoleUseCase).execute({ role_id: role.role_id }),
  ).resolves.toEqual(role)
})`}
					filename="get-role.test.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Files run in parallel: each works on its own copy of the database.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A case that must commit
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					For work outside the transaction, or two connections racing. The
					database is emptied and seeded again after it.
				</p>
				<CodeBlock
					code={`databaseTest(
  'gives the last seat to one of two buyers',
  { meta: { committed: true } },
  async ({ database }) => {
    // …
  },
)`}
					filename="buy-seat.test.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The test audience’s tables
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The database package spreads the two tables of the run ledger from
					here. This entry imports nothing of the API.
				</p>
				<CodeBlock
					code={`import { testAudienceTables } from '@turystack/nestjs-testing/postgresql'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...testAudienceTables(schema),
}))`}
					filename="packages/database/src/database.schema.ts"
					language="ts"
				/>
			</section>
		</div>
	)
}
