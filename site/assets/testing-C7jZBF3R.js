import{j as e}from"./index-BESOQmC5.js";import{C as t}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";function a(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"@turystack/nestjs-context/testing"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Testing"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Helpers for a spec. The root entry carries none of them."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"fixedClock"}),e.jsx("p",{className:"text-muted-foreground",children:"A ClockService stopped at one instant: now(), timestamp() and in() all read it, on every call."}),e.jsx(t,{code:`import { fixedClock } from '@turystack/nestjs-context/testing'

const now = new Date('2026-09-07T09:41:33.000Z')
const signIn = new SignIn(userRepository, fixedClock(now))

expect(session.createdAt).toEqual(now) // toEqual: now() returns a copy`,filename:"sign-in.use-case.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"A subclass of the real clock, so a method added later is answered too. An invalid date throws a RangeError."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"runInTest"}),e.jsx("p",{className:"text-muted-foreground",children:"Marks an operation as part of a test. It comes from the root entry: the app itself opens it for a proven request."}),e.jsx(t,{code:`import { currentTest, isInTest, runInTest } from '@turystack/nestjs-context'

await runInTest({ runId }, async () => {
  isInTest()     // true
  currentTest()  // { runId }
})`,filename:"test-run.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Rows written inside it are is_test, unseen outside. An event carries the mark to the worker."})]})]})}export{a as component};
