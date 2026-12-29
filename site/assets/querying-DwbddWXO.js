import{j as e}from"./index-Bf8pBqTW.js";import{C as t}from"./CodeBlock-YmrWK1Ye.js";import{P as s}from"./PropsTable-FJozHD2d.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const r=[{description:"From the token's scope, never the body",name:"tenant",required:!0,type:"string"},{description:"The term, or a query-dsl Search",name:"search",type:"SearchTerm"},{description:"query-dsl values per declared field",name:"filters",type:"SearchFilters"},{description:"Then relevance, then the key",name:"sort",type:"Sort"},{default:"page 1 of 10",description:"Page or cursor; limit ≤ maxLimit (100)",name:"pagination",type:"Pagination"},{description:"Keyword fields to count",name:"facets",type:"string[]"},{default:"20",description:"Most buckets per facet",name:"facetLimit",type:"number"}],a=[{description:"Every word must match",name:"red shoes",type:"and"},{description:"Either word",name:"red or blue",type:"or"},{description:"Without the word",name:"shoes -kids",type:"not"},{description:"The words in order",name:'"running shoes"',type:"phrase"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Querying"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A query takes the list's own query-dsl schemas and answers its PaginatedResponse. The frontend does not change."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"query"}),e.jsx(t,{code:`const page = await this.searchService.query(productIndex, {
  tenant: scope.organization_id,
  search: query.search,
  filters: { brand: query.brand, price_cents: query.price },
  sort: query.sort,
  pagination: query.pagination,
  facets: ['brand'],
})
// { data, meta, facets: { brand: [{ value, count }] } }`,filename:"search-products.ts",language:"ts"}),e.jsx(s,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The term"}),e.jsx(s,{props:a}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Accents are ignored. A typo match ranks after every full-text match."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Sort and cursor"}),e.jsx("p",{className:"text-muted-foreground",children:"Order is sort, then relevance, then the key; NULLs last. A cursor resumes after the last hit and is refused on another query."}),e.jsx(t,{code:`const first = await this.searchService.query(productIndex, {
  tenant,
  search: 'shoes',
  sort: [{ field: 'price_cents', direction: 'asc' }],
  pagination: { mode: 'cursor', limit: 20 },
})

const next = await this.searchService.query(productIndex, {
  tenant,
  search: 'shoes',
  sort: [{ field: 'price_cents', direction: 'asc' }],
  pagination: {
    mode: 'cursor',
    limit: 20,
    cursor: { direction: 'next', value: first.meta.next_cursor },
  },
})`,filename:"cursor.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Facets"}),e.jsx("p",{className:"text-muted-foreground",children:"Facets are disjunctive: a field's counts apply every filter but its own, so picking one brand still shows the others."}),e.jsx(t,{code:`await this.searchService.query(productIndex, {
  tenant,
  filters: {
    brand: { operator: 'in', values: ['acme'] },
    status: { operator: 'in', values: ['active'] },
  },
  facets: ['brand', 'status'],
})
// facets.brand  → counts with status=active only
// facets.status → counts with brand=acme only`,filename:"facets.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"queryMany"}),e.jsx("p",{className:"text-muted-foreground",children:"One term over several indexes, merged by score; ties go to the index name, then the key. Filters and facets stay per index."}),e.jsx(t,{code:`const page = await this.searchService.queryMany([productIndex, customerIndex], {
  tenant: scope.organization_id,
  search: query.search,
  pagination: query.pagination,
})
// data: [{ index: 'product', document }, …]`,filename:"search-everything.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"PostgreSQL reads n × limit rows per index for page n: prefer cursors."})]})]})}export{l as component};
