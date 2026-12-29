import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";function o(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"@turystack/nestjs-database/testing"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Testing"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Fakes for a use case spec. A separate entry: it imports vitest."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"fakeRepository"}),e.jsx("p",{className:"text-muted-foreground",children:"Only the methods the case calls. A value resolves from a vi.fn(); a function stays as written."}),e.jsx(t,{code:`import { fakeRepository } from '@turystack/nestjs-database/testing'

const userRepository = fakeRepository<'user'>({
  findFirst: mockUser(),                 // vi.fn().mockResolvedValue(…)
  updateMany: [],
  toEntity: (row) => row,                // kept as is
})

const signIn = new SignIn(userRepository, fixedClock(now))`,filename:"sign-in.use-case.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"A method left out is absent, so calling it fails the spec instead of answering undefined."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"readQuery"}),e.jsx("p",{className:"text-muted-foreground",children:"A fake never runs the where callback. readQuery runs it on recorders and returns the query as data."}),e.jsx(t,{code:`import { readQuery } from '@turystack/nestjs-database/testing'

const [query] = vi.mocked(userRepository.findFirst).mock.calls[0] ?? []

expect(readQuery(query)).toEqual({
  orderBy: undefined,
  where: { eq: ['email', 'ada@example.com'] },
  withDeleted: false,
})`,filename:"sign-in.use-case.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"A field reads as its name; an operator as its operands. and and or drop undefined, as drizzle does."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"schemaStatements"}),e.jsx("p",{className:"text-muted-foreground",children:"For a library that ships tables and no migration: the statements that create them on an empty database."}),e.jsx(t,{code:`import { schemaStatements } from '@turystack/nestjs-database/testing'

for (const statement of schemaStatements(databaseSchema)) {
  await pool.query(statement)
}`,filename:"orders.e2e.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"What it cannot write, like a partial index, throws. A project tests on its migrations instead."})]})]})}export{o as component};
