import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";function a(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Testing"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A provider that answers from a script. No test calls a real model."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"scriptedAiProvider"}),e.jsx(t,{code:`import { scriptedAiProvider } from '@turystack/nestjs-ai/testing'

const writer = scriptedAiProvider([
  { title: 'Wrong' },
  { title: 'Right' },
])

AiModule.register({ roles: { writer: { provider: writer } } })

expect(writer.requests).toHaveLength(2)`,filename:"write-post.use-case.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Each call takes the next answer. An Error is thrown; a function receives the request."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"On a developer machine"}),e.jsx(t,{code:`await this.aiService.generate({
  role: 'writer', // provider: 'local'
  local: ({ subject }) => ({ title: \`[local] \${subject}\` }),
  // …
})`,filename:"write-post.use-case.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"With provider local, the call answers with this function: no key, no network, no cost."})]})]})}export{a as component};
