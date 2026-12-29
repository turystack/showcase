import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const a=[{job:"Setup",runs:"Checkout, pnpm, Node, pnpm install --frozen-lockfile; the store cached by the lockfile"},{job:"Affected Projects",runs:"turystack-pipeline affected; every job after it reads the list"},{job:"Package Build",runs:"domains/* and packages/* from a clean checkout; dist handed to the later jobs"},{job:"Static Checks",runs:"Biome · Typecheck · Contract Sync · Pipeline Sync"},{job:"Pattern Gates",runs:"turystack-proof structure"},{job:"Unit Tests · <project>",runs:"test:coverage, the per-file floor on; a domain's runs its database cases too, on the declared services"},{job:"E2E Tests · <api>",runs:"test:e2e:smoke: the critical cases, against the API its setup starts in the job, on a disposable <api>_e2e database"},{job:"E2E Tests · <spa>",runs:"test:e2e:smoke: the @smoke cases, project local-smoke, against the API's local target and every site built"},{job:"App Build · <app>",runs:"The build of each affected app, after Package Build and every check; nothing is published"},{job:"Infra Preview",runs:"With infra/infra.ts: comments turystack-infra preview and nestjs-events diff; skipped for forks"},{job:"Pull Request Result",runs:"The one required check: fails when any job failed or was cancelled"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Workflows"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Pull Request"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"pull-request.yml runs on every pull request into the base branch, and only for the projects it touches."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Jobs"}),e.jsx("div",{className:"overflow-hidden rounded-lg border border-border",children:a.map((s,n)=>e.jsxs("div",{className:`flex flex-col gap-1 px-4 py-3 text-sm lg:flex-row lg:gap-6 ${n<a.length-1?"border-border border-b":""}`,children:[e.jsx("code",{className:"shrink-0 text-lib lg:w-[16rem]",children:s.job}),e.jsx("span",{className:"text-muted-foreground",children:s.runs})]},s.job))}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A per-project job the change does not reach is skipped, not queued: a change to one app costs that app's jobs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Names"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground",children:["Every name is English, every word capitalised, E2E always upper case. A job for one project ends in"," ",e.jsx("code",{className:"whitespace-nowrap",children:"· <project>"}),"."]}),e.jsx(t,{code:`Unit Tests · console
Unit Tests · iam
E2E Tests · api
E2E Tests · console
App Build · api
App Build · console`,filename:"GitHub Actions",language:"bash"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The tests hold every generated name to NAME_RULE, the same rule as a pattern."}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Two projects whose job would carry one name, domains/billing and packages/billing, are refused: rename one folder."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The file"}),e.jsx(t,{code:`# generated — do not edit
# Source: pipeline/pipeline.ts, rendered by @turystack/pipeline.
# Change the declaration and run pnpm pipeline:generate; pnpm pipeline:check
# fails on any difference between this file and what the declaration renders.

name: Pull Request

on:
  pull_request:
    branches:
      - main

concurrency:
  group: pull-request-\${{ github.event.pull_request.number }}
  cancel-in-progress: true

permissions:
  contents: read`,filename:".github/workflows/pull-request.yml",language:"yaml"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"concurrency cancels the previous run of the same pull request. The token reads the repository and nothing else."})]})]})}export{c as component};
