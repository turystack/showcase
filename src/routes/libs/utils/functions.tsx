import { createFileRoute } from '@tanstack/react-router'
import {
	chunk,
	clamp,
	compact,
	countBy,
	difference,
	groupBy,
	intersection,
	isEqual,
	isRecord,
	keyBy,
	mapValues,
	maxBy,
	minBy,
	omit,
	omitUndefined,
	partition,
	pick,
	range,
	sortBy,
	sum,
	sumBy,
	toggle,
	unique,
	uniqueBy,
} from '@turystack/utils'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/utils/functions')({
	component: Page,
})

const plans = [
	{
		id: 1,
		price: 0,
		tier: 'free',
	},
	{
		id: 2,
		price: 10,
		tier: 'paid',
	},
	{
		id: 3,
		price: 30,
		tier: 'paid',
	},
]

type Example = {
	call: string
	description: string
	name: string
	result: unknown
}

/** Every result is computed by the package, so the page cannot claim another. */
const GROUPS: {
	examples: Example[]
	title: string
}[] = [
	{
		examples: [
			{
				call: 'unique([1, 2, 1])',
				description: 'Drops repeats; the first one stays.',
				name: 'unique',
				result: unique([
					1,
					2,
					1,
				]),
			},
			{
				call: 'uniqueBy(plans, (plan) => plan.tier)',
				description: 'One item per key; the first one stays.',
				name: 'uniqueBy',
				result: uniqueBy(plans, (plan) => plan.tier),
			},
			{
				call: "compact([0, null, '', undefined])",
				description: 'Drops null and undefined only.',
				name: 'compact',
				result: compact([
					0,
					null,
					'',
					undefined,
				]),
			},
			{
				call: 'groupBy(plans, (plan) => plan.tier)',
				description: 'A Map with the items of each key.',
				name: 'groupBy',
				result: groupBy(plans, (plan) => plan.tier),
			},
			{
				call: 'keyBy(plans, (plan) => plan.id)',
				description: 'A Map with one item per key.',
				name: 'keyBy',
				result: keyBy(plans, (plan) => plan.id),
			},
			{
				call: 'countBy(plans, (plan) => plan.tier)',
				description: 'A Map with how many items each key has.',
				name: 'countBy',
				result: countBy(plans, (plan) => plan.tier),
			},
			{
				call: 'sumBy(plans, (plan) => plan.price)',
				description: 'Adds one number per item.',
				name: 'sumBy',
				result: sumBy(plans, (plan) => plan.price),
			},
			{
				call: 'minBy(plans, (plan) => plan.price)',
				description: 'The item with the smallest value.',
				name: 'minBy',
				result: minBy(plans, (plan) => plan.price),
			},
			{
				call: 'maxBy(plans, (plan) => plan.price)',
				description: 'The item with the largest value.',
				name: 'maxBy',
				result: maxBy(plans, (plan) => plan.price),
			},
			{
				call: "sortBy(plans, { by: (plan) => plan.id, direction: 'desc' })",
				description: 'A sorted copy, by one or several orders.',
				name: 'sortBy',
				result: sortBy(plans, {
					by: (plan) => plan.id,
					direction: 'desc',
				}),
			},
			{
				call: 'partition([1, 2, 3], (value) => value > 1)',
				description: 'The items that pass, then the others.',
				name: 'partition',
				result: partition(
					[
						1,
						2,
						3,
					],
					(value) => value > 1,
				),
			},
			{
				call: 'chunk([1, 2, 3], 2)',
				description: 'Lists of a size; the last holds what is left.',
				name: 'chunk',
				result: chunk(
					[
						1,
						2,
						3,
					],
					2,
				),
			},
			{
				call: 'difference([1, 2, 3], [2])',
				description: 'The items the second list does not have.',
				name: 'difference',
				result: difference(
					[
						1,
						2,
						3,
					],
					[
						2,
					],
				),
			},
			{
				call: 'intersection([1, 2, 3], [2, 3, 4])',
				description: 'The items the second list also has.',
				name: 'intersection',
				result: intersection(
					[
						1,
						2,
						3,
					],
					[
						2,
						3,
						4,
					],
				),
			},
			{
				call: "toggle(['a', 'b'], 'a')",
				description: 'Takes a value out, or adds it at the end.',
				name: 'toggle',
				result: toggle(
					[
						'a',
						'b',
					],
					'a',
				),
			},
			{
				call: 'range(1, 4)',
				description: 'Whole numbers in a row, the end left out.',
				name: 'range',
				result: range(1, 4),
			},
		],
		title: 'Lists',
	},
	{
		examples: [
			{
				call: "omit({ id: 1, name: 'Ana' }, ['id'])",
				description: 'A copy without the keys.',
				name: 'omit',
				result: omit(
					{
						id: 1,
						name: 'Ana',
					},
					[
						'id',
					],
				),
			},
			{
				call: "pick({ id: 1, name: 'Ana' }, ['id'])",
				description: 'A copy with only the keys.',
				name: 'pick',
				result: pick(
					{
						id: 1,
						name: 'Ana',
					},
					[
						'id',
					],
				),
			},
			{
				call: 'mapValues({ a: 1, b: 2 }, (value) => value * 2)',
				description: 'The same keys, with new values.',
				name: 'mapValues',
				result: mapValues(
					{
						a: 1,
						b: 2,
					},
					(value) => value * 2,
				),
			},
			{
				call: 'omitUndefined({ a: undefined, b: null })',
				description: 'Drops the keys that hold undefined.',
				name: 'omitUndefined',
				result: omitUndefined({
					a: undefined,
					b: null,
				}),
			},
			{
				call: 'isEqual({ a: [1] }, { a: [1] })',
				description: 'The same content, at any depth.',
				name: 'isEqual',
				result: isEqual(
					{
						a: [
							1,
						],
					},
					{
						a: [
							1,
						],
					},
				),
			},
			{
				call: "isRecord(JSON.parse('[]'))",
				description: 'Whether an unknown value has keys to read.',
				name: 'isRecord',
				result: isRecord(JSON.parse('[]')),
			},
		],
		title: 'Objects',
	},
	{
		examples: [
			{
				call: 'clamp(12, 0, 10)',
				description: 'Keeps a number between two limits.',
				name: 'clamp',
				result: clamp(12, 0, 10),
			},
			{
				call: 'sum([1, 2, 3])',
				description: 'Adds the numbers.',
				name: 'sum',
				result: sum([
					1,
					2,
					3,
				]),
			},
		],
		title: 'Numbers',
	},
]

function textOf(result: unknown): string {
	return result instanceof Map
		? `Map ${JSON.stringify([
				...result,
			])}`
		: JSON.stringify(result)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Functions
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One example of each. The results below come from the package itself.
				</p>
			</div>

			<CodeBlock
				code={`const plans = [
  { id: 1, price: 0, tier: 'free' },
  { id: 2, price: 10, tier: 'paid' },
  { id: 3, price: 30, tier: 'paid' },
]`}
				filename="plans.ts"
				language="ts"
			/>

			{GROUPS.map((group) => (
				<section
					className="space-y-4"
					key={group.title}
				>
					<h2 className="font-display font-semibold text-xl">{group.title}</h2>
					<div className="overflow-x-auto rounded-lg border border-border">
						<table className="w-full min-w-[40rem] text-sm">
							<thead>
								<tr className="border-border border-b bg-muted/50">
									<th className="w-1/3 px-4 py-3 text-left font-medium text-muted-foreground">
										Function
									</th>
									<th className="px-4 py-3 text-left font-medium text-muted-foreground">
										Example and result
									</th>
								</tr>
							</thead>
							<tbody>
								{group.examples.map((example, index) => (
									<tr
										className={
											index < group.examples.length - 1
												? 'border-border border-b'
												: ''
										}
										key={example.name}
									>
										<td className="px-4 py-3 align-top">
											<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
												{example.name}
											</code>
											<p className="mt-1.5 text-muted-foreground">
												{example.description}
											</p>
										</td>
										<td className="space-y-1.5 px-4 py-3 align-top text-xs">
											<code className="block">{example.call}</code>
											<code className="block break-words text-lib">
												{textOf(example.result)}
											</code>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>
			))}

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Control</h2>
				<CodeBlock
					code={`const search = debounce(load, 300) // runs 300 ms after the last call
search.flush()                     // runs the waiting call now
search.cancel()                    // forgets it

const loadOnce = once(loadMessages) // the first result, every time

switch (status) {
  case 'open': return 'Open'
  default: return assertNever(status) // an unhandled case fails tsc
}

// 4 at a time, results in the order of the files
const urls = await mapWithConcurrency(files, 4, upload)`}
					filename="control.ts"
					language="ts"
				/>
			</section>
		</div>
	)
}
