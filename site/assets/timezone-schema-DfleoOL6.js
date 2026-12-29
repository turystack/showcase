import{j as e}from"./index-BESOQmC5.js";import{C as a}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"TimezoneSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["The request's time zone, conventionally ",e.jsx("code",{children:"tz"}),": an IANA name, canonicalised, ",e.jsx("code",{children:"UTC"})," when absent."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?tz=America/Sao_Paulo   IANA Area/Location name
?tz=UTC                 bare names too (UTC, EST5EDT)
(absent)                UTC`,filename:"grammar",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { defaultTimezone, TimezoneSchema } from '@turystack/query-dsl'

TimezoneSchema.parse('America/Sao_Paulo') // 'America/Sao_Paulo'
TimezoneSchema.parse('america/sao_paulo') // 'America/Sao_Paulo'
TimezoneSchema.parse('EST5EDT')           // 'America/New_York' (Node 22 ICU)
TimezoneSchema.parse('')                  // 'UTC'
TimezoneSchema.parse(undefined)           // 'UTC'

defaultTimezone // 'UTC'

type Timezone = string`,filename:"example.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Canonical names come from the runtime's ",e.jsx("code",{children:"Intl"}),"; pass the result to ",e.jsx("code",{children:"resolveDateRange"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`'-03:00'    // timezone_invalid (raw offsets are not zones)
'Mars/Base' // timezone_invalid
'x'.repeat(65) // timezone_too_long (max 64)`,filename:"errors.ts",language:"ts"})]})]})}export{i as component};
