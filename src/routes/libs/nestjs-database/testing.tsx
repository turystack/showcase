import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/testing')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">
					@turystack/nestjs-database/testing
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Fakes for a use case spec. A separate entry: it imports vitest.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">fakeRepository</h2>
				<p className="text-muted-foreground">
					Only the methods the case calls. A value resolves from a vi.fn(); a
					function stays as written.
				</p>
				<CodeBlock
					code={`import { fakeRepository } from '@turystack/nestjs-database/testing'

const userRepository = fakeRepository<'user'>({
  findFirst: mockUser(),                 // vi.fn().mockResolvedValue(…)
  updateMany: [],
  toEntity: (row) => row,                // kept as is
})

const signIn = new SignIn(userRepository, fixedClock(now))`}
					filename="sign-in.use-case.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A method left out is absent, so calling it fails the spec instead of
					answering undefined.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">readQuery</h2>
				<p className="text-muted-foreground">
					A fake never runs the where callback. readQuery runs it on recorders
					and returns the query as data.
				</p>
				<CodeBlock
					code={`import { readQuery } from '@turystack/nestjs-database/testing'

const [query] = vi.mocked(userRepository.findFirst).mock.calls[0] ?? []

expect(readQuery(query)).toEqual({
  orderBy: undefined,
  where: { eq: ['email', 'ada@example.com'] },
  withDeleted: false,
})`}
					filename="sign-in.use-case.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A field reads as its name; an operator as its operands. and and or
					drop undefined, as drizzle does.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">schemaStatements</h2>
				<p className="text-muted-foreground">
					For a library that ships tables and no migration: the statements that
					create them on an empty database.
				</p>
				<CodeBlock
					code={`import { schemaStatements } from '@turystack/nestjs-database/testing'

for (const statement of schemaStatements(databaseSchema)) {
  await pool.query(statement)
}`}
					filename="orders.e2e.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					What it cannot write, like a partial index, throws. A project tests on
					its migrations instead.
				</p>
			</div>
		</div>
	)
}
