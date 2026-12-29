import{j as e}from"./index-DDdT-VUl.js";import{C as s}from"./CodeBlock-Dj0zvIU3.js";import{P as a}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Booleans and consent"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["A browser does not send ",e.jsx("code",{children:"true"}),". It sends ",e.jsx("code",{children:"'on'"}),", or it sends nothing at all."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"An unchecked box is absent"}),e.jsxs("p",{className:"text-muted-foreground",children:["An unchecked box is not submitted, so ",e.jsx("code",{children:"z.boolean()"})," says"," ",e.jsx("code",{children:"required"}),". ",e.jsx("code",{children:"CheckboxSchema"})," reads it as"," ",e.jsx("code",{children:"false"}),"."]}),e.jsx(s,{code:`import {
  BooleanInputSchema,
  CheckboxSchema,
  MustAcceptSchema,
  TriStateSchema,
} from '@turystack/fields'

Boolean('false')                          // true — the coercion to avoid
BooleanInputSchema().parse('false')       // false
BooleanInputSchema().parse('Sim')         // true
BooleanInputSchema().safeParse('yep')     // invalid_value

CheckboxSchema().parse(undefined)         // false
MustAcceptSchema().safeParse(false)       // must_accept
TriStateSchema().parse('')                // null`,filename:"boolean.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Schemas"}),e.jsx(a,{props:[{description:"Reads 'on', '1', 'sim', 'true'; rejects anything else.",name:"BooleanInputSchema",type:"() => ZodType<boolean>"},{description:"Missing or blank means false, as an unchecked box does.",name:"CheckboxSchema",type:"() => ZodType<boolean>"},{description:"Consent that must be granted; reports must_accept.",name:"MustAcceptSchema",type:"() => ZodType<true>"},{description:"Yes, no, or unanswered — unanswered is not no.",name:"TriStateSchema",type:"() => ZodType<boolean | null>"}]})]})]})}export{l as component};
