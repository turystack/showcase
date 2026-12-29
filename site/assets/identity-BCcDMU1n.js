import{j as e}from"./index-BONnMOjz.js";import{C as a}from"./CodeBlock-Bfbn3ig9.js";import{P as s}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Identity"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Name, email and password — the three fields every sign-up form has and the three that a shape check is least able to validate."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PersonNameSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["Accepts accents, apostrophes and hyphens; rejects what"," ",e.jsx("code",{children:"z.string().min(2)"})," lets through. Can require a full name and title-case."]}),e.jsx(a,{code:`import { PersonNameSchema } from '@turystack/fields'

PersonNameSchema().parse('  Ana   Maria ')                    // 'Ana Maria'
PersonNameSchema().safeParse('Ana 123')                       // invalid_person_name
PersonNameSchema({ requireFullName: true }).safeParse('Ana')  // full_name_required
PersonNameSchema({ capitalize: true }).parse('ANA DE SOUZA')  // 'Ana de Souza'`,filename:"name.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"EmailSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"z.email()"})," checks the shape. This adds RFC length caps, dot rules, case folding, and optional sub-address and throwaway blocks."]}),e.jsx(a,{code:`import { EmailSchema } from '@turystack/fields'

EmailSchema().parse('  Ana@Example.COM ')                    // 'ana@example.com'
EmailSchema().safeParse('ana..maria@example.com')            // invalid_email
EmailSchema({ blockAlias: true }).safeParse('a+x@e.com')     // email_alias_not_allowed
EmailSchema({ blockDisposable: true }).safeParse('a@mailinator.com')
// disposable_email`,filename:"email.ts",language:"ts"}),e.jsx(s,{props:[{default:"true",description:"Lowercases the whole address.",name:"lowercase",type:"boolean"},{default:"false",description:"Rejects sub-addressing such as ana+promo@x.com.",name:"blockAlias",type:"boolean"},{default:"false",description:"Rejects known throwaway providers.",name:"blockDisposable",type:"boolean"},{description:"Extra domains rejected as disposable_email.",name:"blockedDomains",type:"readonly string[]"},{description:"Domain allowlist, e.g. a corporate sign-up.",name:"allowedDomains",type:"readonly string[]"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PasswordSchema"}),e.jsxs("p",{className:"text-muted-foreground",children:["Length alone accepts ",e.jsx("code",{children:"Senha@123"}),". This measures entropy, rejects walks, runs and the user's own data, and caps at bcrypt's 72 bytes."]}),e.jsx("p",{className:"text-muted-foreground",children:"Whitespace at the edges is rejected rather than trimmed: trimming changes the secret, and the user cannot see what was removed."}),e.jsx(a,{code:`import { PasswordSchema } from '@turystack/fields'

const Password = PasswordSchema({
  context: [input.email, input.name],  // rejects a password built from these
  strength: (value) => zxcvbn(value).score,
})

Password.safeParse(' abc ')          // password_has_whitespace
Password.safeParse('abcdefghijkl')   // password_sequential
Password.safeParse('a1B!'.repeat(20))  // password_too_long (72-byte bcrypt limit)`,filename:"password.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Normalization must match between sign-up and sign-in, so keep this schema as the single definition of both."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"OtpCodeSchema"}),e.jsx("p",{className:"text-muted-foreground",children:"A code sent by email or SMS. Trims what a paste brings along and accepts digits only, so a typo fails here, not as a wrong code."}),e.jsx(s,{props:[{default:"6",description:"Number of digits.",name:"length",type:"number"}]}),e.jsx(a,{code:`import { OtpCodeSchema } from '@turystack/fields'

const OtpCode = OtpCodeSchema()

OtpCode.parse(' 123456 ')    // '123456'
OtpCode.safeParse('12a456')  // invalid_value
OtpCode.safeParse('12345')   // too_short`,filename:"otp-code.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["It publishes pattern ",e.jsxs("code",{children:["^\\d","{6}","$"]})," with minLength and maxLength in the JSON Schema."]})]})]})}export{l as component};
