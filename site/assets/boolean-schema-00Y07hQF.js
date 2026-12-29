import{j as e}from"./index-BESOQmC5.js";import{C as a}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";function t(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"BooleanSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["Reads ",e.jsx("code",{children:"true"})," / ",e.jsx("code",{children:"false"})," into a boolean; absent or blank is ",e.jsx("code",{children:"undefined"}),". No ",e.jsx("code",{children:"empty"})," /"," ",e.jsx("code",{children:"present"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?archived=true
?archived=false`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { BooleanSchema } from '@turystack/query-dsl'

BooleanSchema.parse('true')    // true
BooleanSchema.parse('false')   // false
BooleanSchema.parse('')        // undefined
BooleanSchema.parse(undefined) // undefined

type Boolean = boolean | undefined`,filename:"example.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`BooleanSchema.parse('yes') // native Zod issue: { code: 'invalid_type', path: [] }
BooleanSchema.parse('x'.repeat(17))
// params: { code: 'boolean_too_long', max: 16 }`,filename:"errors.ts",language:"ts"})]})]})}export{t as component};
