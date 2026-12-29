import{j as e}from"./index-DDdT-VUl.js";import{C as s}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const a=["One contract: PostgreSQL, OpenSearch, Elasticsearch, memory","Indexes declared in the domain, checked at boot","Every query and write scoped by a required tenant","Filters, sort and pagination from @turystack/query-dsl","Disjunctive facets on keyword fields","Several indexes in one query, merged by score","Reindex into a new version behind an alias"];function o(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-search"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Full-text search behind one contract. PostgreSQL is the default: no new service, the index lives on the domain's own table."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"npm install @turystack/nestjs-search",label:"npm"},{code:"pnpm add @turystack/nestjs-search",label:"pnpm"},{code:"yarn add @turystack/nestjs-search",label:"yarn"},{code:"bun add @turystack/nestjs-search",label:"bun"}]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"In a Turystack repository, the CLI writes the index, its test and the registration."}),e.jsx(s,{code:"turystack add search-index catalog product",language:"bash"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(t=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:t})]},t))})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick Usage"}),e.jsx(s,{code:`import { defineIndex, SearchModule } from '@turystack/nestjs-search'

export const productIndex = defineIndex('product', {
  schema: productDocument,
  tenant: 'organization_id',
  fields: {
    name: { type: 'text', boost: 3 },
    description: 'text',
    brand: 'keyword',
  },
  language: 'pt-br',
})

@Module({
  imports: [
    SearchModule.register((config) => ({
      adapter: 'postgres',
      postgres: { url: config.get('DATABASE_URL') },
      indexes: [productIndex],
    })),
  ],
})
export class AppModule {}

const page = await this.searchService.query(productIndex, {
  tenant: scope.organization_id,
  search: query.search,
  facets: ['brand'],
})`,filename:"app.module.ts",language:"ts"})]})]})}export{o as component};
