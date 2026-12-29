import{j as e}from"./index-B-IOMC_S.js";import{A as n}from"./ArchitectureSection-B9RT0ih4.js";import"./CodeBlock-BrRouT4T.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";import"./PropsTable-C3kAvQ6I.js";function d(){return e.jsx(n,{library:"@turystack/nestjs-search",sections:[{example:`{
  "id": "product",
  "idField": "product_id",
  "tenant": "organization_id",
  "language": "pt-br",
  "fields": [
    {
      "name": "name",
      "type": "text",
      "boost": 2
    },
    {
      "name": "status",
      "type": "keyword"
    }
  ]
}`,fields:[{description:"The index name",name:"id",type:"string"},{description:"The document key",name:"idField",type:"string"},{description:"The column that scopes it",name:"tenant",type:"string"},{description:"Analyzer of the text fields",name:"language",type:"'pt-br' | 'simple'"},{description:"Each field, in declaration order",name:"fields",type:"{ name, type, boost? }[]"}],name:"search",recordedBy:"defineIndex"}]})}export{d as component};
