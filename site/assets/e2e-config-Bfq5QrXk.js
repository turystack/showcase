import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as s}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const a=[{description:"local: the app the setup starts; stage: API_URL",name:"target",required:!0,type:"'local' | 'stage'"},{description:"smoke: only the smoke(…) cases; full: every case",name:"suite",required:!0,type:"'smoke' | 'full'"},{description:"METHOD /path/{param}: the only writes a prd smoke sends",name:"productionWriteRoutes",required:!0,type:"readonly string[]"},{description:"The folder of the config: e2e/ and the report",name:"root",required:!0,type:"string"},{description:"The contract module; the published OpenAPI must match",name:"contract",type:"string"},{description:"local only: starts the app on a disposable database",name:"localSetup",type:"string"},{description:"Files this target cannot run",name:"exclude",type:"readonly string[]"},{description:"Refuses to start outside the local AWS emulator",name:"emulatorOnly",type:"boolean"},{description:"The repository's .env, read under the shell",name:"environmentFile",type:"string"}],o=[{default:"0",description:"The cases tagged smoke, in every pull request",name:"test:e2e:smoke",type:"local"},{default:"0",description:"Every case, against the app started locally, every night",name:"test:e2e",type:"local"},{default:"0",description:"The cases tagged smoke, after every deploy",name:"test:smoke",type:"stage"},{default:"1",description:"Every case; what passed only on the retry is flaky",name:"test:e2e:full",type:"stage"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"E2E"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Targets and scripts"}),e.jsxs("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:["One suite, two targets: the API started in the job, or a deployed stage. The same files run on both:"," ",e.jsx("code",{className:"whitespace-nowrap",children:"e2e/**/*.e2e.test.ts"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Config"}),e.jsx(t,{code:`// vitest.e2e.config.ts — the local target: the app started by the project's setup
export default e2eConfig({
  contract: './src/contract.ts',
  localSetup: './vitest.e2e.local.ts',
  productionWriteRoutes: ['POST /api/v1/auth/sign-in', 'POST /api/v1/auth/token'],
  root: import.meta.dirname,
  suite: 'full',
  target: 'local',
})

// vitest.e2e.smoke.config.ts — the same, with suite: 'smoke'

// vitest.smoke.config.ts / vitest.e2e.full.config.ts — a stage
export default e2eConfig({
  contract: './src/contract.ts',
  environmentFile: '../../.env',
  exclude: ['e2e/backoffice/**'],
  productionWriteRoutes: […],
  root: import.meta.dirname,
  suite: 'smoke', // or 'full'
  target: 'stage',
})`,filename:"@turystack/nestjs-testing/e2e/vitest",language:"ts"}),e.jsx(s,{props:a})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Emulator only"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"For a suite that invokes lambdas or reads queues. The run stops before starting when the shell points at a real AWS account."}),e.jsx(t,{code:`export default e2eConfig({
  emulatorOnly: true, // local endpoint, the keys test/test, no profile
  localSetup: './vitest.e2e.local.ts',
  productionWriteRoutes: [],
  root: import.meta.dirname,
  suite: 'full',
  target: 'local',
})`,filename:"apps/workers/vitest.e2e.config.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Scripts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The default column is the retry count."}),e.jsx(s,{props:o})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The target"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"API_URL, TEST_API_KEY, STAGE and each site's address: from SSM in a workflow, from environmentFile locally. The shell wins."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"With contract, the setup refuses to open the run when the OpenAPI the API publishes differs from it."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"The report: e2e-results/<local|local-smoke|smoke|full>.junit.xml and e2e-results/flaky.json, which the pipeline uploads."})]})]})}export{d as component};
