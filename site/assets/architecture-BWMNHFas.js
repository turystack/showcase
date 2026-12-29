import{j as e}from"./index-B-IOMC_S.js";import{A as n}from"./ArchitectureSection-B9RT0ih4.js";import"./CodeBlock-BrRouT4T.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";import"./PropsTable-C3kAvQ6I.js";function l(){return e.jsx(n,{library:"@turystack/nestjs-database",notes:["A summary: the Data Modelling keeps every column rule and index.","The subpath imports drizzle-orm; a project without it reads the section as absent."],sections:[{example:`{
  "columns": [
    {
      "name": "product_follow_id",
      "nullable": false,
      "type": "text COLLATE \\"C\\""
    },
    {
      "name": "product_id",
      "nullable": false,
      "type": "text COLLATE \\"C\\""
    },
    {
      "name": "user_id",
      "nullable": false,
      "type": "text COLLATE \\"C\\""
    }
  ],
  "id": "catalog_product_follow",
  "key": "catalog_product_follow",
  "primaryKey": [
    "product_follow_id"
  ],
  "registered": true,
  "relations": [
    {
      "kind": "one",
      "name": "product",
      "to": "catalog_product"
    },
    {
      "kind": "one",
      "name": "user",
      "to": "iam_user"
    }
  ],
  "entity": "ProductFollow"
}`,fields:[{description:"The SQL table",name:"id",type:"string"},{description:"Its key in the schema",name:"key",type:"string"},{description:"Every column",name:"columns",type:"{ name, type, nullable }[]"},{description:"The key columns",name:"primaryKey",type:"string[]"},{description:"One/many relations",name:"relations",type:"{ name, kind, to }[]"},{description:"Registered as an entity",name:"registered",type:"boolean"},{description:"The entity class and its soft-delete column",name:"entity? / softDelete?",type:"string"}],name:"database",recordedBy:"defineDatabaseTables / defineDatabaseRelations"}]})}export{l as component};
