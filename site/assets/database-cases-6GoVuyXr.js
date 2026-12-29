import{j as e}from"./index-Bf8pBqTW.js";import{C as t}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";function r(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Database"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Database cases"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"Cases that run a use-case on the real repositories, in the same file as its unit cases."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Setup"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The run’s database is created and migrated once, then dropped. PostgreSQL not answering fails the run."}),e.jsx(t,{code:`// vitest.global.ts
import { testDatabase } from '@turystack/nestjs-testing/database'

export const { setup, teardown } = testDatabase({
  environmentFile: path.resolve(root, '../../.env'),
  migrationsFolder: path.resolve(root, '../../packages/database/drizzle'),
})

// vitest.setup.ts: a unit case runs a @Transactional() method as written
import { passThroughTransactions } from '@turystack/nestjs-database/testing'

passThroughTransactions()`,filename:"vitest.global.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"withDatabase"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Returns the test function of the file. Each case runs in a transaction that rolls back."}),e.jsx(t,{code:`import { withDatabase } from '@turystack/nestjs-testing/database'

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
})`,filename:"get-role.test.ts",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Files run in parallel: each works on its own copy of the database."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A case that must commit"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"For work outside the transaction, or two connections racing. The database is emptied and seeded again after it."}),e.jsx(t,{code:`databaseTest(
  'gives the last seat to one of two buyers',
  { meta: { committed: true } },
  async ({ database }) => {
    // …
  },
)`,filename:"buy-seat.test.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The test audience’s tables"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The database package spreads the two tables of the run ledger from here. This entry imports nothing of the API."}),e.jsx(t,{code:`import { testAudienceTables } from '@turystack/nestjs-testing/postgresql'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...testAudienceTables(schema),
}))`,filename:"packages/database/src/database.schema.ts",language:"ts"})]})]})}export{r as component};
