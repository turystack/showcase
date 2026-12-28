import{j as e}from"./index-BGY4iCel.js";import{A as n}from"./ArchitectureSection-CQ1VqjOx.js";import"./CodeBlock-CHiW7IQ8.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";import"./PropsTable-Gn_64syu.js";function p(){return e.jsx(n,{library:"@turystack/pipeline",sections:[{example:`{
  "file": "main.yml",
  "id": "workflow:main",
  "kind": "workflow",
  "name": "Main",
  "projects": "affected",
  "requires": "infra",
  "stages": [
    "Setup",
    "Affected Projects",
    "Package Build",
    "Static Checks",
    "Pattern Gates",
    "Unit Tests",
    "E2E Tests",
    "App Build",
    "Deploy",
    "E2E Smoke"
  ],
  "trigger": "a push to the base branch, deployed to dev"
}`,fields:[{description:"workflow:<id>, app:<n>, domain:<n>, package:<n>",name:"id",type:"string"},{description:"What it is",name:"kind",type:"'workflow' | 'app' | 'domain' | 'package'"},{description:"Its name",name:"name",type:"string"},{description:"For a workflow: what starts it and its stages",name:"trigger / stages",type:"string / string[]"},{description:"For a project: what CI runs",name:"unitTests / e2eTests",type:"boolean"}],meta:"project, baseBranch, node, pnpm, services",name:"pipeline",recordedBy:"definePipeline"}]})}export{p as component};
