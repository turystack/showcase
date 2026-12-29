import{j as e}from"./index-CTlDq7Xf.js";import{C as a}from"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";function t(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"RangeSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["A numeric filter in one param: bounds joined by ",e.jsx("code",{children:";"}),", an exact value, or ",e.jsx("code",{children:"empty"})," / ",e.jsx("code",{children:"present"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?price=>=10;<=50   lower and upper bound (>, >=, <, <=)
?price=>-1.5       one bound; plain decimal notation only
?price==42         exact value; alone, never with a bound
?price=empty       column IS NULL
?price=present     column IS NOT NULL`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { RangeSchema } from '@turystack/query-dsl'

RangeSchema.parse('>=10;<=50') // { operator: 'range', greaterThanOrEqual: 10, lessThanOrEqual: 50 }
RangeSchema.parse('>-1.5')     // { operator: 'range', greaterThan: -1.5 }
RangeSchema.parse('=42')       // { operator: 'equal', value: 42 }
RangeSchema.parse('=-0')       // { operator: 'equal', value: 0 }
RangeSchema.parse('>=5;<=5')   // { operator: 'range', greaterThanOrEqual: 5, lessThanOrEqual: 5 }
RangeSchema.parse('empty')     // { operator: 'empty' }
RangeSchema.parse('present')   // { operator: 'present' }
RangeSchema.parse('')          // undefined
RangeSchema.parse(undefined)   // undefined`,filename:"example.ts",language:"ts"}),e.jsx(a,{code:`type Range = BoundsFilter<number>

type BoundsFilter<T> =
  | ({ operator: 'range' } & { greaterThan?: T; greaterThanOrEqual?: T; lessThan?: T; lessThanOrEqual?: T })
  | { operator: 'equal'; value: T }
  | { operator: 'empty' }
  | { operator: 'present' }`,filename:"number-range.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsxs("p",{className:"text-muted-foreground",children:["Each issue is a Zod ",e.jsx("code",{children:"custom"})," issue with an empty message; the code is in ",e.jsx("code",{children:"params.code"}),"."]}),e.jsx(a,{code:`'abc'                    // range_invalid_format
'>=1e3'                  // range_invalid_format
'=1000000000000000000000' // range_invalid_format (prints as 1e21)
'>1;>2'                  // range_duplicated_operator
'>5;>=6'                 // range_conflicting_bounds
'=5;>1'                  // range_conflicting_bounds
'>5;<3'                  // range_empty
'>5;<5'                  // range_empty
'x'.repeat(101)          // range_too_long (max 100)`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsx(a,{code:`import { queryToRange, rangeToQuery } from '@turystack/query-dsl'

rangeToQuery({ operator: 'range', greaterThanOrEqual: 10, lessThanOrEqual: 50 }) // '>=10;<=50'
rangeToQuery({ operator: 'equal', value: 42 })           // '=42'

queryToRange('>=10;<=50') // { operator: 'range', greaterThanOrEqual: 10, lessThanOrEqual: 50 }
queryToRange('>5;<3')     // undefined
queryToRange(null)        // undefined`,filename:"helpers.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"queryToRange"})," runs the schema and returns"," ",e.jsx("code",{children:"undefined"})," on invalid input instead of throwing."]})]})]})}export{t as component};
