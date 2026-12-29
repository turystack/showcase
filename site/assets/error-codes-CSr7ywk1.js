import{j as e}from"./index-BESOQmC5.js";import{C as s}from"./CodeBlock-j_0jTQfM.js";import{P as o}from"./PropsTable-ClzM40a4.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Error codes"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The half of the contract a form consumes: one stable code per failure, never a message to match on."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Why the code is normalized"}),e.jsxs("p",{className:"text-muted-foreground",children:["Zod puts ",e.jsx("code",{children:"params"})," only on ",e.jsx("code",{children:"custom"})," issues."," ",e.jsx("code",{children:"issueCode"})," maps the rest into the taxonomy; absent always reads ",e.jsx("code",{children:"required"}),"."]}),e.jsx(s,{code:`import { formatErrors, issueCode } from '@turystack/fields'

issueCode({ code: 'custom', params: { code: 'invalid_cpf' } }) // 'invalid_cpf'
issueCode({ code: 'invalid_type', input: undefined })          // 'required'
issueCode({ code: 'too_big', origin: 'number' })               // 'out_of_range'`,filename:"issue-code.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"formatErrors"}),e.jsxs("p",{className:"text-muted-foreground",children:["Flattens a ",e.jsx("code",{children:"ZodError"})," into one entry per failing field, keyed by dotted path — the shape a form library expects."]}),e.jsx(s,{code:`import { formatErrors } from '@turystack/fields'

const messages: Record<string, string> = {
  invalid_cpf: 'CPF inválido',
  required: 'Campo obrigatório',
  too_short: 'Muito curto',
}

const errors = formatErrors(result.error, (error) => messages[error.code] ?? error.code)

// {
//   'profile.name': {
//     code: 'too_short', message: 'Muito curto',
//     params: { min: 3 }, path: 'profile.name',
//   },
//   'tags.1': { code: 'required', ... },
// }`,filename:"format.ts",language:"ts"}),e.jsx(o,{props:[{description:"First failure per field — one message per input.",name:"formatErrors",type:"(error, resolve?) => Record<string, FieldError>"},{description:"Every failure of every field, e.g. all password rules.",name:"formatAllErrors",type:"(error, resolve?) => Record<string, FieldError[]>"},{description:"Resolves one issue to a stable code.",name:"issueCode",type:"(issue) => FieldIssueCode"},{description:"Every code this package raises; types translation tables.",name:"FieldIssueCode",type:"type"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"An exhaustive table"}),e.jsx(s,{code:`import type { FieldIssueCode } from '@turystack/fields'

// Missing a code is a compile error, not a blank message in production
export const messages: Record<FieldIssueCode, string> = {
  age_too_high: 'Data de nascimento improvável',
  age_too_low: 'Idade mínima não atingida',
  required: 'Campo obrigatório',
  // ...
}`,filename:"messages.pt-BR.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Building your own field"}),e.jsx("p",{className:"text-muted-foreground",children:"The sanitizer and the issue builders are exported, so a project-specific field joins the same taxonomy."}),e.jsx(s,{code:`import { check, isBlank, sanitize } from '@turystack/fields'

const BookingCode = z
  .string()
  .overwrite((value) => sanitize(value).toUpperCase())
  .refine((value) => !isBlank(value), { ...check('required'), abort: true })
  .refine((value) => /^[A-Z]{2}\\d{6}$/.test(value), check('invalid_value'))`,filename:"booking-code.ts",language:"ts"})]})]})}export{n as component};
