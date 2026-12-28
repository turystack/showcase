import{j as e}from"./index-BGY4iCel.js";import{C as s}from"./CodeBlock-CHiW7IQ8.js";import{P as a}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const r=[{default:"100",description:"Most ids one request may carry",name:"max",type:"number"},{default:"—",description:"The table's prefix ('usr'): only its ids pass, typed PrefixedId<prefix>",name:"prefix",type:"string"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"IdsSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["The list grammar for table ids (",e.jsx("code",{children:"usr_…"}),"). No allow-list, so the count is capped; ids are kept as sent, case included."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsx(s,{code:`const IdsSchema: <P extends string = string>(options?: { max?: number; prefix?: P }) =>
  z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<Ids<P> | undefined, string | undefined>>`,filename:"ids.d.ts",language:"ts"}),e.jsx(a,{props:r}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["An id is the prefixed id ",e.jsx("code",{children:"@turystack/fields/id"})," makes:"," ",e.jsx("code",{children:"<prefix>_<24 base62>"}),". Without ",e.jsx("code",{children:"prefix"}),", a well-formed id of any table passes."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A prefix that is not 2 to 4 lowercase letters throws when the schema is built."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(s,{code:`?assignee_id=usr_…,usr_…   any of these
?assignee_id=!usr_…        none of these
?assignee_id=empty         IS NULL (no assignee)
?assignee_id=present       IS NOT NULL`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(s,{code:`import { IdsSchema } from '@turystack/query-dsl'

const AssigneeSchema = IdsSchema({ max: 2, prefix: 'usr' })

AssigneeSchema.parse('usr_00VXBUclf5R2ady1T1eMQdJf, usr_00VXBUclf5R2ady1T1eMQdJg')
// { operator: 'in', values: [ 'usr_00VXBUclf5R2ady1T1eMQdJf', 'usr_00VXBUclf5R2ady1T1eMQdJg' ] }

AssigneeSchema.parse('usr_00VXBUclf5R2ady1T1eMQdJf,usr_00VXBUclf5R2ady1T1eMQdJf')
// { operator: 'in', values: [ 'usr_00VXBUclf5R2ady1T1eMQdJf' ] }

AssigneeSchema.parse('!usr_00VXBUclf5R2ady1T1eMQdJf')
// { operator: 'not_in', values: [ 'usr_00VXBUclf5R2ady1T1eMQdJf' ] }

AssigneeSchema.parse('empty')   // { operator: 'empty' }
AssigneeSchema.parse(undefined) // undefined

type Ids<P extends string = string> = List<PrefixedId<P>> // values: PrefixedId<'usr'>[]`,filename:"example.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(s,{code:`AssigneeSchema.parse('abc')
// params: { code: 'ids_invalid_value' } — also a UUID, or USR_… in capitals

AssigneeSchema.parse('org_00VWWYwexUSLZcrgmbXBqMuw')
// params: { code: 'ids_wrong_prefix', expected: 'usr' } — another table's id

AssigneeSchema.parse('usr_…,usr_…,usr_…')
// params: { code: 'ids_too_many', max: 2 }

AssigneeSchema.parse('a,'.repeat(100))
// params: { code: 'ids_too_long', max: 118 } — twice '!' plus 2 ids`,filename:"errors.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Serialize with ",e.jsx("code",{children:"listToQuery"}),"; parse loosely with"," ",e.jsx("code",{children:"queryToList"}),"."]})]})]})}export{l as component};
