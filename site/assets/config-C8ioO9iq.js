import{j as e}from"./index-BESOQmC5.js";import{C as s}from"./CodeBlock-j_0jTQfM.js";import{P as t}from"./PropsTable-ClzM40a4.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const o=[{default:"false",description:"Checks request bodies before sending, like 'request'",name:"request",type:"boolean"},{default:"false",description:"Checks success (2xx) bodies, like 'response'",name:"response",type:"boolean"},{default:"false",description:"Checks declared non-2xx bodies (status, 4XX or default); a mismatch throws AcmeValidationError",name:"errors",type:"boolean"},{default:"false",description:"Undeclared keys at any depth throw, naming each path; resolves the body as sent. Turns response on",name:"strict",type:"boolean"}],a=[{description:"Names the factory and types: createAcme, AcmeError",name:"name",required:!0,type:"string"},{description:"File path, http(s) URL, or the parsed document",name:"input",required:!0,type:"string | object"},{description:"Directory to write; must be new, empty, or ours",name:"output",required:!0,type:"string"},{default:"false",description:"zod checks: request bodies, success bodies, both, or the object form",name:"validate",type:"boolean | 'request' | 'response' | ValidateOptions"},{description:"Sent when fetching a URL input",name:"headers",type:"Record<string, string>"},{description:"Overrides for namespace and method names",name:"naming",type:"Naming"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Config & CLI"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"One config file declares every SDK; one command writes them all."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineSdk"}),e.jsx(t,{props:a}),e.jsx(s,{code:`import { defineSdk } from '@turystack/openapi-sdk'

export default defineSdk([
  { name: 'acme', input: process.env.OPENAPI_URL!, output: './src/~sdk' },
  {
    name: 'billing',
    input: 'https://billing.internal/openapi.json',
    headers: { authorization: \`Bearer \${process.env.SPEC_TOKEN}\` },
    output: './src/~billing',
    validate: 'response',
  },
])`,filename:"openapi-sdk.config.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Relative paths resolve from the config file. TypeScript configs load without a build step."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Validation"}),e.jsx(t,{props:o}),e.jsx(s,{code:`defineSdk({
  name: 'acme',
  input: '../../apps/api/openapi/console.json',
  output: './test/~sdk',
  validate: { request: true, response: true, errors: true, strict: true },
})

// GET /orders/{id} answered 200 with a body the document does not allow:
//   - seller.secret: not declared by the document`,filename:"openapi-sdk.config.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"'response'"})," and ",e.jsx("code",{children:"true"})," resolve the parsed copy: defaults filled, undeclared keys dropped. With ",e.jsx("code",{children:"strict"})," the call resolves the body as the server sent it, so a leaked field fails instead of disappearing."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"CLI"}),e.jsx(s,{code:`openapi-sdk generate                      # openapi-sdk.config.{ts,mts,js,mjs}
openapi-sdk generate --config sdk.config.ts`,filename:"terminal",language:"bash"}),e.jsx("p",{className:"text-muted-foreground",children:"Exits 1 with every problem listed when the document cannot become an SDK."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Output directory"}),e.jsx("p",{className:"text-muted-foreground",children:"Each run replaces it whole, only once generation succeeds. A directory holding other files, or another SDK, is refused."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Programmatic"}),e.jsx(s,{code:`import { generate } from '@turystack/openapi-sdk'

const { files, operations } = await generate(
  { name: 'acme', input: spec, output: 'src/~sdk' },
  { workingDirectory: process.cwd() },
)`,filename:"build.ts",language:"ts"})]})]})}export{l as component};
