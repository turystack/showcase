import{j as e}from"./index-DLPMOQAV.js";import{C as a}from"./CodeBlock-CsJ9h26p.js";import{P as t}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Dates and time"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A calendar date is not an instant. Keeping the two apart is what removes the off-by-one-day bug for good."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The day that moves"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"z.coerce.date()"})," reads ",e.jsx("code",{children:"'2026-01-01'"})," as midnight UTC — 31 December in São Paulo. The birth date shifts a day."]}),e.jsx(a,{code:`import { DateOnlySchema } from '@turystack/fields'

new Date('2026-01-01').toLocaleDateString('en-CA', {
  timeZone: 'America/Sao_Paulo',
})                                        // '2025-12-31'

DateOnlySchema().parse('2026-01-01')      // '2026-01-01'
DateOnlySchema().parse('28/02/2026')      // '2026-02-28'
DateOnlySchema().safeParse('2026-02-30')  // invalid_date`,filename:"date-only.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The last line matters on its own: ",e.jsx("code",{children:"new Date('2026-02-30')"})," ","does not throw, it rolls over to 2 March."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Schemas"}),e.jsx(t,{props:[{description:"Date as a YYYY-MM-DD string; impossible days rejected.",name:"DateOnlySchema",type:"(options?: DateOnlyOptions) => ZodType<string>"},{description:"Birth date with an age range in full years.",name:"BirthDateSchema",type:"(options?: BirthDateOptions) => ZodType<string>"},{description:"Instant as a Date; ISO strings need an offset.",name:"DateTimeSchema",type:"(options?: DateTimeOptions) => ZodType<Date>"},{description:"HH:mm time with real hour and minute ranges.",name:"TimeSchema",type:"(options?: TimeOptions) => ZodType<string>"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The clock is injectable"}),e.jsxs("p",{className:"text-muted-foreground",children:["Every relative rule reads ",e.jsx("code",{children:"now"})," and ",e.jsx("code",{children:"timeZone"})," ","from options. Without that, a test written against"," ",e.jsx("code",{children:"new Date()"})," starts failing on a birthday."]}),e.jsx(a,{code:`import { BirthDateSchema, DateTimeSchema } from '@turystack/fields'

const now = () => new Date('2026-08-18T12:00:00Z')

BirthDateSchema({ minAge: 18, now }).safeParse('2008-08-19')  // age_too_low
BirthDateSchema({ minAge: 18, now }).parse('2008-08-18')      // exactly 18 today

DateTimeSchema().safeParse('2026-01-01T10:00:00')       // missing_timezone
DateTimeSchema().parse('2026-01-01T10:00:00-03:00')     // Date`,filename:"clock.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Civil date helpers"}),e.jsx("p",{className:"text-muted-foreground",children:"The date arithmetic is exported on its own, for the places a schema is not what you need."}),e.jsx(a,{code:`import {
  civilOf,
  compareCivil,
  formatCivil,
  fullYearsBetween,
  isRealDate,
  parseCivil,
} from '@turystack/fields'

civilOf(new Date('2026-01-01T00:00:00Z'), 'America/Sao_Paulo')
// { year: 2025, month: 12, day: 31 }`,filename:"civil.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PlannedDateTimeSchema"}),e.jsx("p",{className:"text-muted-foreground",children:"The date and time of a plan. More than yearsAhead ahead (5 by default) is refused; the recent past passes."}),e.jsx(a,{code:`import { PlannedDateTimeSchema } from '@turystack/fields'

PlannedDateTimeSchema({ yearsAhead: 2 }) // a mistyped 2126 → out_of_range`,filename:"schedule.ts",language:"ts"})]})]})}export{l as component};
