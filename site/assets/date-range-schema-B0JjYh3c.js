import{j as e}from"./index-BESOQmC5.js";import{C as a}from"./CodeBlock-j_0jTQfM.js";import{P as r}from"./PropsTable-ClzM40a4.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const t=[{description:"Reference instant for now",name:"now",required:!0,type:"Date"},{description:"IANA zone for days and calendar math; use query.tz",name:"timeZone",required:!0,type:"string"}];function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"DateRangeSchema"}),e.jsxs("p",{className:"mt-3 text-lg text-muted-foreground",children:["The range grammar for dates: calendar days, instants with offset, and relative ",e.jsx("code",{children:"now"})," math. Parsed unresolved."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL grammar"}),e.jsx(a,{code:`?created_at=>=2024-01-01;<=2024-12-31   calendar days, whole day in tz
?created_at=>=2024-06-15T10:30:00-03:00  instant; offset required
?created_at=>=now-30d                    shift: m h d w M y
?created_at=>=now/M                      round: d w M y (this month)
?created_at==now/d                       today
?created_at=empty                        column IS NULL
?created_at=present                      column IS NOT NULL`,filename:"grammar",language:"text"}),e.jsxs("p",{className:"text-muted-foreground",children:["A space is read as ",e.jsx("code",{children:"+"}),": a hand-written ",e.jsx("code",{children:"now+7d"})," ","arrives as ",e.jsx("code",{children:"now 7d"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"URL → parsed output"}),e.jsx(a,{code:`import { DateRangeSchema } from '@turystack/query-dsl'

DateRangeSchema.parse('>=2024-01-01;<=2024-12-31')
// { operator: 'range', greaterThanOrEqual: { date: '2024-01-01', kind: 'date' }, lessThanOrEqual: { date: '2024-12-31', kind: 'date' } }

DateRangeSchema.parse('>=2024-06-15T10:30:00-03:00')
// { operator: 'range', greaterThanOrEqual: { at: 2024-06-15T13:30:00.000Z, kind: 'instant' } }

DateRangeSchema.parse('>=now-30d')
// { operator: 'range', greaterThanOrEqual: { kind: 'relative', shift: { amount: -30, unit: 'd' } } }

DateRangeSchema.parse('>=now 7d')
// { operator: 'range', greaterThanOrEqual: { kind: 'relative', shift: { amount: 7, unit: 'd' } } }

DateRangeSchema.parse('>=now/M')
// { operator: 'range', greaterThanOrEqual: { kind: 'relative', round: 'M' } }

DateRangeSchema.parse('=now/d')
// { operator: 'equal', value: { kind: 'relative', round: 'd' } }

DateRangeSchema.parse('empty') // { operator: 'empty' }`,filename:"example.ts",language:"ts"}),e.jsx(a,{code:`type DateRange = BoundsFilter<DateValue>

type DateValue =
  | { kind: 'date'; date: string } // YYYY-MM-DD, zone-free
  | { kind: 'instant'; at: Date }
  | {
      kind: 'relative'
      shift?: { amount: number; unit: 'm' | 'h' | 'd' | 'w' | 'M' | 'y' }
      round?: 'd' | 'w' | 'M' | 'y'
    }`,filename:"date-range.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error codes"}),e.jsx(a,{code:`'yesterday'                // date_range_invalid_format
'>=2024-06-15T10:30:00'    // date_range_invalid_format (no offset)
'=2024-02-30'              // date_invalid
'>=now-36700d'             // date_invalid (shift over ~100 years)
'>2024-01-01;>2024-02-01'  // date_range_duplicated_operator
'>2024-01-01;>=2024-02-01' // date_range_conflicting_bounds
'>2025-01-01;<2024-01-01'  // date_range_empty
'>=now-1d;<now-2d'         // date_range_empty
'<now/d;>=now/d'           // date_range_empty (same period)
'x'.repeat(101)            // date_range_too_long (max 100)
'>=now-1M;<now-30d'        // accepted: comparable only once resolved`,filename:"errors.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"resolveDateRange"}),e.jsxs("p",{className:"text-muted-foreground",children:["The database layer turns a parsed range into instants, with the request's ",e.jsx("code",{children:"tz"})," from ",e.jsx("code",{children:"TimezoneSchema"}),"."]}),e.jsx(r,{props:t}),e.jsx(a,{code:`import { DateRangeSchema, resolveDateRange } from '@turystack/query-dsl'

const options = { now: new Date('2026-10-23T15:00:00Z'), timeZone: 'America/Sao_Paulo' }
const resolve = (query: string) => resolveDateRange(DateRangeSchema.parse(query)!, options)

resolve('<=2024-12-31')   // { operator: 'range', lessThan: 2025-01-01T03:00:00.000Z }
resolve('>2024-12-31')    // { operator: 'range', greaterThanOrEqual: 2025-01-01T03:00:00.000Z }
resolve('=2024-12-31')    // { greaterThanOrEqual: 2024-12-31T03:00:00.000Z, lessThan: 2025-01-01T03:00:00.000Z, operator: 'range' }
resolve('>=now-30d')      // { operator: 'range', greaterThanOrEqual: 2026-09-23T15:00:00.000Z }
resolve('>=now-90m')      // { operator: 'range', greaterThanOrEqual: 2026-10-23T13:30:00.000Z }
resolve('>=now/M')        // { operator: 'range', greaterThanOrEqual: 2026-10-01T03:00:00.000Z }
resolve('>=now/w;<now/d') // { operator: 'range', greaterThanOrEqual: 2026-10-19T03:00:00.000Z, lessThan: 2026-10-23T03:00:00.000Z }
resolve('=now/d')         // { greaterThanOrEqual: 2026-10-23T03:00:00.000Z, lessThan: 2026-10-24T03:00:00.000Z, operator: 'range' }
resolve('empty')          // { operator: 'empty' }

resolveDateRange(DateRangeSchema.parse('>=now/d')!, { ...options, timeZone: 'Mars/Base' })
// throws RangeError: Invalid time zone specified: Mars/Base`,filename:"resolve.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Days and rounded ",e.jsx("code",{children:"now"})," are periods: ",e.jsx("code",{children:"<="})," ","ends at the next midnight. Weeks start Monday; ",e.jsx("code",{children:"equal"})," ","never survives."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Helpers"}),e.jsx(a,{code:`import { dateRangeToQuery, queryToDateRange } from '@turystack/query-dsl'

dateRangeToQuery({ operator: 'range', greaterThanOrEqual: { kind: 'relative', round: 'M' } }) // '>=now/M'
dateRangeToQuery({
  operator: 'range',
  greaterThanOrEqual: { kind: 'instant', at: new Date('2024-06-15T13:30:00Z') },
  lessThanOrEqual: { kind: 'date', date: '2024-12-31' },
}) // '>=2024-06-15T13:30:00.000Z;<=2024-12-31'

queryToDateRange('>=2024-01-01')            // { operator: 'range', greaterThanOrEqual: { date: '2024-01-01', kind: 'date' } }
queryToDateRange('>2025-01-01;<2024-01-01') // undefined`,filename:"helpers.ts",language:"ts"})]})]})}export{i as component};
