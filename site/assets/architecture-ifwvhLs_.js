import{j as e}from"./index-DDdT-VUl.js";import{A as n}from"./ArchitectureSection-Ck5887UK.js";import"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";import"./PropsTable-BdQzxnXR.js";function p(){return e.jsx(n,{library:"@turystack/pipeline",sections:[{example:`{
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
