import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as s}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const a=[{default:"0",description:"test:e2e:smoke: the local target, every pull request",name:"local-smoke",type:"the @smoke cases"},{default:"0",description:"test:e2e: the API's local target and the built sites",name:"local",type:"every case"},{default:"0",description:"test:smoke: the stage of API_URL",name:"stage-smoke",type:"the @smoke cases"},{default:"1",description:"test:e2e:full: the stage of API_URL",name:"stage-full",type:"every case"}],r=[{description:"The app whose site the browser opens",name:"app",required:!0,type:"string"},{description:"The base locale: the tests read its messages",name:"locale",required:!0,type:"string"},{description:"The API's folder and script, and each site's folder",name:"localTarget",required:!0,type:"{ api, sites }"},{description:"The only writes the browser may send in prd",name:"productionWriteRoutes",required:!0,type:"readonly string[]"},{description:"The app's folder, or the config's import.meta.url",name:"root",required:!0,type:"string"},{description:".env files read under the shell, relative to root",name:"environmentFiles",type:"readonly string[]"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Testing"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"E2E suite"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"A web app's E2E suite in Playwright, over the same test audience as the API's. One file per page route, two targets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Config"}),e.jsx(t,{code:`// playwright.config.ts
import { playwrightE2eConfig } from '@turystack/react-testing/e2e/config'

import { PRODUCTION_WRITE_ROUTES } from '@acme/oauth-clients/e2e'

export default playwrightE2eConfig({
  app: 'console',                 // the site the browser opens: CONSOLE_ORIGIN (AUTH_APP_URL for auth)
  environmentFiles: ['../../.env'],
  locale: 'en-US',                // the base locale: the tests read its messages
  localTarget: {
    api: { folder: '../api', script: 'e2e:serve' },   // the API's own local target
    sites: { auth: '../auth', console: '.' },          // each built dist/, behind vite preview
  },
  productionWriteRoutes: PRODUCTION_WRITE_ROUTES,
  root: import.meta.url,
})`,filename:"playwright.config.ts",language:"ts"}),e.jsx(s,{props:r}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"@playwright/test is an optional peer: install it in the app, at 1.65.0."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Projects"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The default column is the retry count. A run with both targets, or none, fails before anything starts."}),e.jsx(s,{props:a})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"@smoke"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Only the most critical cases carry the Playwright tag @smoke, on the case itself. local-smoke and stage-smoke run only those."}),e.jsx(t,{code:`// e2e/settings/profile.e2e.test.ts, for routes/_app/settings/profile.tsx
import { expect, test } from '@turystack/react-testing/e2e'

test('signs in, and lands on their profile', { tag: '@smoke' }, async ({ page, tenant }) => { /* … */ })
test('saves a new name', async ({ page, tenant }) => { /* … */ })`,filename:"e2e/settings/profile.e2e.test.ts",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"tenant is the file's own organization and owner, named by its path. In prd a case that writes is runIf(outsideProduction())."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The run on the page"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Every request the page sends to the API carries x-test-run-id and x-api-key: what it creates is the run's."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Only toward the API's origin, never a site's. The stage's CORS and edge must let both headers through."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Operators"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"signInOperator has the test audience hand the run a platform operator who completes the page's sign-in. On every target."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"With keys, they hold only those: a screen proves it refuses who lacks one. Another key set needs another label."}),e.jsx(t,{code:`test('lists every organization', async ({ page, run }) => {
  await page.goto('/')
  await signInOperator(page, { run })   // POST /test/runs/{run_id}/operators
})

test('hides the users to who cannot read them', async ({ page, run }) => {
  await page.goto('/')
  await signInOperator(page, {
    keys: ['backoffice:organization.read'], // and no other
    label: 'no-user-read',
    run,
  })
})`,filename:"e2e/organizations/index.e2e.test.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The targets"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"local starts the API's e2e:serve and vite preview of each built site, on free ports. Build the sites first."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A stage reads API_URL, TEST_API_KEY, STAGE and each site's address: the shell first, then environmentFiles."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"The setup reads the app's /config.json and refuses a site that calls another API or sits in another stage."})]})]})}export{d as component};
