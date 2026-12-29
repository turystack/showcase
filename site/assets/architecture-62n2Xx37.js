import{j as e}from"./index-F7w5fGnK.js";import{A as n}from"./ArchitectureSection-peSuab2o.js";import"./CodeBlock-D9zHDkNF.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";import"./PropsTable-bDDYiRSb.js";function p(){return e.jsx(n,{library:"@turystack/pipeline",sections:[{example:`{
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
