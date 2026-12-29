import{j as e}from"./index-DLPMOQAV.js";import{A as n}from"./ArchitectureSection-Dc80GBE6.js";import"./CodeBlock-CsJ9h26p.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";import"./PropsTable-BK6iYM6c.js";function d(){return e.jsx(n,{library:"@turystack/nestjs-search",sections:[{example:`{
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
