import{j as e}from"./index-B-IOMC_S.js";import{C as a}from"./CodeBlock-BrRouT4T.js";import{P as s}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const t=[{default:"—",description:"Allowed tags; omit for free-form tags",name:"values",type:"readonly [T, ...T[]]"},{default:"20",description:"Most tags one request may carry",name:"max",type:"number"},{default:"64",description:"Longest accepted tag",name:"maxLength",type:"number"}];function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"TagsSchema"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A filter for an array column: has any, all, or none of the tags, or test whether the array is empty."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Options"}),e.jsx(a,{code:`const TagsSchema: <const T extends string = string>(options?: {
  values?: readonly [T, ...T[]]
  max?: number
  maxLength?: number
}) => z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<Tags<T> | undefined, string | undefined>>`,filename:"tags.d.ts",language:"ts"}),e.jsx(s,{props:t})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?labels=vip,late       has any of them
?labels=all:vip,late   has all of them (+ decodes as a space)
?labels=!vip           has none of them
?labels=empty          null or empty array
?labels=present        at least one tag`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { TagsSchema } from '@turystack/query-dsl'

const LabelsSchema = TagsSchema()

LabelsSchema.parse('vip,late')     // { operator: 'any', values: [ 'vip', 'late' ] }
LabelsSchema.parse('all:vip,late') // { operator: 'all', values: [ 'vip', 'late' ] }
LabelsSchema.parse('!vip')         // { operator: 'none', values: [ 'vip' ] }
LabelsSchema.parse('empty')        // { operator: 'empty' }
LabelsSchema.parse('present')      // { operator: 'present' }
LabelsSchema.parse(undefined)      // undefined`,filename:"example.ts",language:"ts"}),e.jsx(a,{code:`type Tags<T extends string = string> =
  | { operator: 'any'; values: T[] }
  | { operator: 'all'; values: T[] }
  | { operator: 'none'; values: T[] }
  | { operator: 'empty' }
  | { operator: 'present' }`,filename:"tags.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`TagsSchema({ values: ['vip', 'late'] }).parse('gold')
// params: { allowed: [ 'vip', 'late' ], code: 'tags_invalid_value', max_length: 64 }

LabelsSchema.parse('vip,all:x')   // item reads differently alone
LabelsSchema.parse('x'.repeat(65))
// params: { allowed: undefined, code: 'tags_invalid_value', max_length: 64 }

TagsSchema({ max: 2 }).parse('a,b,c')
// params: { code: 'tags_too_many', max: 2 }

TagsSchema({ max: 2 }).parse('a,'.repeat(200))
// params: { code: 'tags_too_long', max: 268 } — twice 'all:' plus 2 tags

TagsSchema({ values: ['present'] })
// throws Error: TagsSchema: "present" cannot be an allowed value — it is reserved,
//   starts with a prefix (! all:), holds a comma, or is blank`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsx(a,{code:`import { tagsToQuery } from '@turystack/query-dsl'

tagsToQuery({ operator: 'all', values: ['vip', 'late'] }) // 'all:vip,late'
tagsToQuery({ operator: 'none', values: ['vip'] })        // '!vip'`,filename:"helpers.ts",language:"ts"})]})]})}export{i as component};
