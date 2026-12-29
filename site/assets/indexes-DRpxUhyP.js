import{j as e}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import{P as n}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const s=[{description:"Zod object: the indexed document",name:"schema",required:!0,type:"z.ZodObject"},{description:"The column that scopes every query and write",name:"tenant",required:!0,type:"string"},{description:"How each column is searched, filtered or faceted",name:"fields",required:!0,type:"Record<string, SearchFieldDefinition>"},{description:"Analyzer of the text fields",name:"language",required:!0,type:"'pt-br' | 'simple'"},{default:"<name>_id",description:"The document key",name:"id",type:"string"}],i=[{description:"Searched; boost weighs it against the others",name:"text",type:"{ type, boost? }"},{description:"Filter with List · sort · facet",name:"keyword",type:"string"},{description:"Filter with Range · sort",name:"number",type:"number"},{description:"Filter with DateRange · sort",name:"date",type:"Date | string"},{description:"Filter with a boolean · sort",name:"boolean",type:"boolean"}],r=[{description:"Extensions; both are on RDS",name:"unaccent · pg_trgm",type:"extension"},{description:"An immutable unaccent, for generated columns",name:"turystack_search_unaccent",type:"function"},{description:"Text fields weighted by boost",name:"search_document",type:"tsvector"},{description:"Unaccented text, for typo matching",name:"search_text",type:"text"},{description:"Term and trigram lookups",name:"two GIN indexes",type:"index"}];function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Indexes"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"An index lives in the domain that owns the data, like an event. Every rule is checked at declaration, so a mistake fails the boot."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineIndex"}),e.jsx(t,{code:`import { defineIndex } from '@turystack/nestjs-search'
import { z } from 'zod'

export const productDocument = z.object({
  brand: z.string(),
  created_at: z.date(),
  description: z.string().nullable(),
  name: z.string(),
  organization_id: z.string(),
  price_cents: z.number(),
  product_id: z.string(),
  status: z.string(),
})

export const productIndex = defineIndex('product', {
  schema: productDocument,
  tenant: 'organization_id',
  fields: {
    name: { type: 'text', boost: 3 },
    description: 'text',
    brand: 'keyword',
    status: 'keyword',
    price_cents: 'number',
    created_at: 'date',
  },
  language: 'pt-br',
})`,filename:"domains/catalog/src/search/product.index.ts",language:"ts"}),e.jsx(n,{props:s})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Field types"}),e.jsx(n,{props:i}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsx("li",{children:"The name is lower snake_case: it is also the table."}),e.jsx("li",{children:"The tenant is never a field: it comes from the token only."}),e.jsx("li",{children:"An index needs at least one text field."})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PostgreSQL migration"}),e.jsx("p",{className:"text-muted-foreground",children:"On PostgreSQL the index is two generated columns on the table. searchIndexSql returns the statements for a custom migration."}),e.jsx(t,{code:`import { searchIndexSql } from '@turystack/nestjs-search/postgres'

searchIndexSql(productIndex).join(';\\n--> statement-breakpoint\\n')`,filename:"migration.ts",language:"ts"}),e.jsx(n,{props:r}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A field change is a new migration: dropSearchIndexSql, then searchIndexSql. The CLI writes this step for you:"}),e.jsx(t,{code:"pnpm --filter @acme/catalog database:search-index product",language:"bash"})]})]})}export{m as component};
