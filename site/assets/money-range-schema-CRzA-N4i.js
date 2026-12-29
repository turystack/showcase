import{j as e}from"./index-Bf8pBqTW.js";import{C as a}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";function r(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"MoneyRangeSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["The ",e.jsx("code",{children:"RangeSchema"})," grammar for money: integer cents only, up to ",e.jsx("code",{children:"Number.MAX_SAFE_INTEGER"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?amount=>=1000;<5000   R$ 10,00 up to (not incl.) R$ 50,00
?amount==1990          exactly R$ 19,90
?amount=empty          column IS NULL
?amount=present        column IS NOT NULL`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { MoneyRangeSchema } from '@turystack/query-dsl'

MoneyRangeSchema.parse('>=1000;<5000') // { operator: 'range', greaterThanOrEqual: 1000, lessThan: 5000 }
MoneyRangeSchema.parse('=1990')        // { operator: 'equal', value: 1990 }
MoneyRangeSchema.parse('present')      // { operator: 'present' }

type MoneyRange = Range // same BoundsFilter<number>, in cents`,filename:"example.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`'>=10.5'            // money_range_invalid_format
'=9007199254740993' // money_range_invalid_format
'>1;>2'             // money_range_duplicated_operator
'>5;>=6'            // money_range_conflicting_bounds
'>5;<6'             // money_range_empty (no whole cent in between)
'>=5;<5'            // money_range_empty
'1'.repeat(65)      // money_range_too_long (max 64)`,filename:"errors.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Serialize with ",e.jsx("code",{children:"rangeToQuery"}),"; the output is a plain"," ",e.jsx("code",{children:"Range"}),"."]})]})]})}export{r as component};
