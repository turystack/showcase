import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/query-dsl/money-range-schema')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					MoneyRangeSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The <code>RangeSchema</code> grammar for money: integer cents only, up
					to <code>Number.MAX_SAFE_INTEGER</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?amount=>=1000;<5000   R$ 10,00 up to (not incl.) R$ 50,00
?amount==1990          exactly R$ 19,90
?amount=empty          column IS NULL
?amount=present        column IS NOT NULL`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { MoneyRangeSchema } from '@turystack/query-dsl'

MoneyRangeSchema.parse('>=1000;<5000') // { operator: 'range', greaterThanOrEqual: 1000, lessThan: 5000 }
MoneyRangeSchema.parse('=1990')        // { operator: 'equal', value: 1990 }
MoneyRangeSchema.parse('present')      // { operator: 'present' }

type MoneyRange = Range // same BoundsFilter<number>, in cents`}
					filename="example.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`'>=10.5'            // money_range_invalid_format
'=9007199254740993' // money_range_invalid_format
'>1;>2'             // money_range_duplicated_operator
'>5;>=6'            // money_range_conflicting_bounds
'>5;<6'             // money_range_empty (no whole cent in between)
'>=5;<5'            // money_range_empty
'1'.repeat(65)      // money_range_too_long (max 64)`}
					filename="errors.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Serialize with <code>rangeToQuery</code>; the output is a plain{' '}
					<code>Range</code>.
				</p>
			</div>
		</div>
	)
}
