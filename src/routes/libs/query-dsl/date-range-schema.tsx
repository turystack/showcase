import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/date-range-schema')({
	component: Page,
})

const resolveOptions = [
	{
		description: 'Reference instant for now',
		name: 'now',
		required: true,
		type: 'Date',
	},
	{
		description: 'IANA zone for days and calendar math; use query.tz',
		name: 'timeZone',
		required: true,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					DateRangeSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The range grammar for dates: calendar days, instants with offset, and
					relative <code>now</code> math. Parsed unresolved.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?created_at=>=2024-01-01;<=2024-12-31   calendar days, whole day in tz
?created_at=>=2024-06-15T10:30:00-03:00  instant; offset required
?created_at=>=now-30d                    shift: m h d w M y
?created_at=>=now/M                      round: d w M y (this month)
?created_at==now/d                       today
?created_at=empty                        column IS NULL
?created_at=present                      column IS NOT NULL`}
					filename="grammar"
					language="text"
				/>
				<p className="text-muted-foreground">
					A space is read as <code>+</code>: a hand-written <code>now+7d</code>{' '}
					arrives as <code>now 7d</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { DateRangeSchema } from '@turystack/query-dsl'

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

DateRangeSchema.parse('empty') // { operator: 'empty' }`}
					filename="example.ts"
					language="ts"
				/>
				<CodeBlock
					code={`type DateRange = BoundsFilter<DateValue>

type DateValue =
  | { kind: 'date'; date: string } // YYYY-MM-DD, zone-free
  | { kind: 'instant'; at: Date }
  | {
      kind: 'relative'
      shift?: { amount: number; unit: 'm' | 'h' | 'd' | 'w' | 'M' | 'y' }
      round?: 'd' | 'w' | 'M' | 'y'
    }`}
					filename="date-range.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`'yesterday'                // date_range_invalid_format
'>=2024-06-15T10:30:00'    // date_range_invalid_format (no offset)
'=2024-02-30'              // date_invalid
'>=now-36700d'             // date_invalid (shift over ~100 years)
'>2024-01-01;>2024-02-01'  // date_range_duplicated_operator
'>2024-01-01;>=2024-02-01' // date_range_conflicting_bounds
'>2025-01-01;<2024-01-01'  // date_range_empty
'>=now-1d;<now-2d'         // date_range_empty
'<now/d;>=now/d'           // date_range_empty (same period)
'x'.repeat(101)            // date_range_too_long (max 100)
'>=now-1M;<now-30d'        // accepted: comparable only once resolved`}
					filename="errors.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">resolveDateRange</h2>
				<p className="text-muted-foreground">
					The database layer turns a parsed range into instants, with the
					request's <code>tz</code> from <code>TimezoneSchema</code>.
				</p>
				<PropsTable props={resolveOptions} />
				<CodeBlock
					code={`import { DateRangeSchema, resolveDateRange } from '@turystack/query-dsl'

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
// throws RangeError: Invalid time zone specified: Mars/Base`}
					filename="resolve.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Days and rounded <code>now</code> are periods: <code>{'<='}</code>{' '}
					ends at the next midnight. Weeks start Monday; <code>equal</code>{' '}
					never survives.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Helpers</h2>
				<CodeBlock
					code={`import { dateRangeToQuery, queryToDateRange } from '@turystack/query-dsl'

dateRangeToQuery({ operator: 'range', greaterThanOrEqual: { kind: 'relative', round: 'M' } }) // '>=now/M'
dateRangeToQuery({
  operator: 'range',
  greaterThanOrEqual: { kind: 'instant', at: new Date('2024-06-15T13:30:00Z') },
  lessThanOrEqual: { kind: 'date', date: '2024-12-31' },
}) // '>=2024-06-15T13:30:00.000Z;<=2024-12-31'

queryToDateRange('>=2024-01-01')            // { operator: 'range', greaterThanOrEqual: { date: '2024-01-01', kind: 'date' } }
queryToDateRange('>2025-01-01;<2024-01-01') // undefined`}
					filename="helpers.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
