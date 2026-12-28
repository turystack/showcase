import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/libs/utils/edge-cases')({
	component: Page,
})

const cases = [
	{
		answer: 'sum and sumBy give 0; minBy and maxBy, undefined.',
		name: 'Empty list',
	},
	{
		answer: 'keyBy keeps the last item; uniqueBy, the first.',
		name: 'Repeated key',
	},
	{
		answer: 'sortBy puts it last, ascending or descending.',
		name: 'null, undefined, NaN',
	},
	{
		answer: 'By character code. For names, use Intl.Collator.',
		name: 'Order of texts',
	},
	{
		answer: 'The order and the repeats of the first list stay.',
		name: 'difference, intersection',
	},
	{
		answer: 'chunk and mapWithConcurrency below 1.',
		name: 'RangeError',
	},
	{
		answer: 'clamp with the limits swapped; range with step 0.',
		name: 'RangeError, numbers',
	},
	{
		answer: 'isEqual: an instance is equal only to itself.',
		name: 'Class instances',
	},
	{
		answer: 'isEqual: it differs from an absent key.',
		name: 'Key that holds undefined',
	},
	{
		answer: 'once runs again; a rejected promise is kept.',
		name: 'First call throws',
	},
	{
		answer: 'mapWithConcurrency rejects and starts nothing else.',
		name: 'First failure',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Edge cases
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What each function does where two answers were possible.
				</p>
			</div>

			<div className="overflow-x-auto rounded-lg border border-border">
				<table className="w-full text-sm">
					<tbody>
						{cases.map((entry, index) => (
							<tr
								className={
									index < cases.length - 1 ? 'border-border border-b' : ''
								}
								key={entry.name}
							>
								<td className="px-4 py-3 align-top font-medium">
									{entry.name}
								</td>
								<td className="px-4 py-3 align-top text-muted-foreground">
									{entry.answer}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
