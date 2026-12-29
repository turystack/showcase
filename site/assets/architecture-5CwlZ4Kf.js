import{j as e}from"./index-BONnMOjz.js";import{A as n}from"./ArchitectureSection-D7FiOPru.js";import"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";import"./PropsTable-D_JPZaUX.js";function p(){return e.jsx(n,{library:"@turystack/infra",notes:["Secret names appear; values never do. Bucket names depend on the account and are left out."],sections:[{example:`{
  "app": "api",
  "id": "api",
  "kind": "service",
  "stages": {
    "prd": {
      "count": {
        "cpuTarget": 60,
        "maximum": 6,
        "minimum": 2
      },
      "cpu": 512,
      "health": "/health",
      "logRetentionDays": 30,
      "memory": 1024,
      "port": 3000,
      "service": "prd-acme-api"
    }
  }
}`,fields:[{description:"api, workers, database, network, site:<app>…",name:"id",type:"string"},{description:"service, site, amplify, workers, postgres, redis, network, email",name:"kind",type:"string"},{description:"The app it runs",name:"app?",type:"string"},{description:"What the declaration sets on each stage",name:"stages",type:"Record<stage, Record<string, unknown>>"}],meta:"project, region, stages, secrets (names), baseBranch, domainZone",name:"infra",recordedBy:"defineInfra"}]})}export{p as component};
