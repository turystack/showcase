import{j as e}from"./index-B-IOMC_S.js";import{C as a}from"./CodeBlock-BrRouT4T.js";import{P as s}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const r=[{description:"API names the term matches; the use-case maps columns",name:"fields",required:!0,type:"readonly [F, ...F[]]"},{default:"all three",description:"Modes this endpoint allows",name:"modes",type:"readonly SearchMode[]"},{default:"100",description:"Longest accepted search, after trimming",name:"maxLength",type:"number"}];function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"SearchSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Text search over declared fields, in two params: ",e.jsx("code",{children:"search"})," ","with a mode, ",e.jsx("code",{children:"search_in"})," to narrow to one field."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsx(a,{code:`const SearchSchema: <const F extends string>(options: {
  fields: readonly [F, ...F[]]
  modes?: readonly ('contains' | 'starts_with' | 'exact')[]
  maxLength?: number
}) => z.ZodPipe<z.ZodObject<{ search; search_in }>, z.ZodTransform<Search<F> | undefined, …>>

type Search<F extends string> = {
  fields: F[]
  mode: 'contains' | 'starts_with' | 'exact'
  term: string
}`,filename:"search.d.ts",language:"ts"}),e.jsx(s,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?search=ana                   contains
?search=ana*                  starts with
?search==ana                  exact
?search=ana&search_in=email   one declared field only`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { SearchSchema } from '@turystack/query-dsl'

const CustomerSearchSchema = SearchSchema({ fields: ['name', 'email'] })

CustomerSearchSchema.parse({ search: 'ana' })
// { fields: [ 'name', 'email' ], mode: 'contains', term: 'ana' }
CustomerSearchSchema.parse({ search: 'ana*' })
// { fields: [ 'name', 'email' ], mode: 'starts_with', term: 'ana' }
CustomerSearchSchema.parse({ search: '=ana' })
// { fields: [ 'name', 'email' ], mode: 'exact', term: 'ana' }
CustomerSearchSchema.parse({ search: ' ana* ', search_in: 'email' })
// { fields: [ 'email' ], mode: 'starts_with', term: 'ana' }
CustomerSearchSchema.parse({ search: '   ' }) // undefined
CustomerSearchSchema.parse({})                // undefined`,filename:"example.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"term"})," is raw text: escape ",e.jsx("code",{children:"%"})," and"," ",e.jsx("code",{children:"_"})," before a ",e.jsx("code",{children:"LIKE"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`SearchSchema({ fields: ['name'], maxLength: 5 }).parse({ search: 'anabela' })
// path: [ 'search' ], params: { code: 'search_too_long', max: 5 }

CustomerSearchSchema.parse({ search: '*' }) // or '='
// path: [ 'search' ], params: { code: 'search_empty_term' }

SearchSchema({ fields: ['name'], modes: ['contains'] }).parse({ search: 'ana*' })
// path: [ 'search' ], params: { allowed: [ 'contains' ], code: 'search_mode_not_allowed' }

CustomerSearchSchema.parse({ search: 'ana', search_in: 'phone' })
// path: [ 'search_in' ], params: { allowed: [ 'name', 'email' ], code: 'search_invalid_field' }`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsx(a,{code:`import { searchModes, searchToQuery } from '@turystack/query-dsl'

searchToQuery({ fields: ['email'], mode: 'exact', term: 'ana' }, ['name', 'email'])
// { search: '=ana', search_in: 'email' }
searchToQuery({ fields: ['name', 'email'], mode: 'starts_with', term: 'ana' }, ['name', 'email'])
// { search: 'ana*', search_in: undefined }

searchModes // [ 'contains', 'starts_with', 'exact' ]`,filename:"helpers.ts",language:"ts"})]})]})}export{i as component};
