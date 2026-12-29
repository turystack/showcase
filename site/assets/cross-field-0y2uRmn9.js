import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import{P as n}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Cross-field rules"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Rules that involve two fields, reported on the field the user has to fix."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Where the error lands"}),e.jsxs("p",{className:"text-muted-foreground",children:["A bare ",e.jsx("code",{children:".refine()"})," reports on the object root, so the message floats above the form. Every refinement here writes a path."]}),e.jsx(t,{code:`import {
  AtLeastOneOfRefine,
  DateOrderRefine,
  MatchFieldRefine,
  MutuallyExclusiveRefine,
  RequiredIfRefine,
  SumEqualsRefine,
} from '@turystack/fields'

const Booking = z
  .object({
    contact: z.enum(['email', 'phone']),
    email: OptionalStringSchema(),
    endsOn: DateOnlySchema(),
    phone: OptionalStringSchema(),
    startsOn: DateOnlySchema(),
  })
  .superRefine(RequiredIfRefine('phone', (value) => value.contact === 'phone'))
  .superRefine(AtLeastOneOfRefine(['email', 'phone']))
  .superRefine(DateOrderRefine('startsOn', 'endsOn'))`,filename:"booking.schema.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Refinements"}),e.jsx(n,{props:[{description:"Field required under a condition, reported on that field.",name:"RequiredIfRefine",type:"(field, when) => Refinement"},{description:"One of a group required; reported on every field in it.",name:"AtLeastOneOfRefine",type:"(fields) => Refinement"},{description:"Allows at most one of a group to be filled in.",name:"MutuallyExclusiveRefine",type:"(fields) => Refinement"},{description:"Two fields must match; reported on the confirmation.",name:"MatchFieldRefine",type:"(field, confirmation, code?) => Refinement"},{description:"Start no later than end (string or Date); on the end field.",name:"DateOrderRefine",type:"(start, end) => Refinement"},{description:"Parts must sum to the total, compared as integers.",name:"SumEqualsRefine",type:"(items, total, amountOf) => Refinement"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Password confirmation"}),e.jsx(t,{code:`const SignUp = z
  .object({
    password: PasswordSchema({ context: [input.email] }),
    passwordConfirmation: z.string(),
  })
  .superRefine(MatchFieldRefine('password', 'passwordConfirmation'))

// { passwordConfirmation: { code: 'password_mismatch', ... } }`,filename:"sign-up.schema.ts",language:"ts"})]})]})}export{d as component};
