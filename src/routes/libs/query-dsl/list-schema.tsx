import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/query-dsl/list-schema')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					ListSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					An allow-listed, comma-separated filter: include, exclude with{' '}
					<code>!</code>, or test presence. Trimmed and deduped.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`const ListSchema: <const T extends string>(
  values: readonly [T, ...T[]],
) => z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<List<T> | undefined, string | undefined>>`}
					filename="list.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?status=pending,paid        any of these
?status=!cancelled,pending  none of these (! prefixes the whole list)
?status=empty               column IS NULL
?status=present             column IS NOT NULL`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { ListSchema } from '@turystack/query-dsl'

const StatusSchema = ListSchema(['pending', 'paid', 'cancelled'])

StatusSchema.parse('pending,paid')         // { operator: 'in', values: [ 'pending', 'paid' ] }
StatusSchema.parse(' paid, paid ,pending') // { operator: 'in', values: [ 'paid', 'pending' ] }
StatusSchema.parse('!cancelled')           // { operator: 'not_in', values: [ 'cancelled' ] }
StatusSchema.parse('!cancelled,pending')   // { operator: 'not_in', values: [ 'cancelled', 'pending' ] }
StatusSchema.parse('empty')                // { operator: 'empty' }
StatusSchema.parse('present')              // { operator: 'present' }
StatusSchema.parse(',,')                   // undefined
StatusSchema.parse(undefined)              // undefined`}
					filename="example.ts"
					language="ts"
				/>
				<CodeBlock
					code={`type List<T extends string> =
  | { operator: 'in'; values: T[] }     // never empty, no duplicates
  | { operator: 'not_in'; values: T[] }
  | { operator: 'empty' }
  | { operator: 'present' }`}
					filename="list.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`StatusSchema.parse('refunded')
StatusSchema.parse('paid,!cancelled')
StatusSchema.parse('empty,paid')
// params: { allowed: [ 'pending', 'paid', 'cancelled' ], code: 'list_invalid_value' }

StatusSchema.parse('paid,'.repeat(20))
// params: { code: 'list_too_long', max: 46 } — twice '!pending,paid,cancelled'

ListSchema(['empty'])
// throws Error: ListSchema: "empty" cannot be an allowed value — it is reserved,
//   starts with a prefix (!), holds a comma, or is blank`}
					filename="errors.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Helpers</h2>
				<CodeBlock
					code={`import { listToQuery, queryToList } from '@turystack/query-dsl'

queryToList('!a, b,a') // { operator: 'not_in', values: [ 'a', 'b' ] }
queryToList(',!a')     // undefined
queryToList(null)      // undefined

listToQuery({ operator: 'not_in', values: ['cancelled'] }) // '!cancelled'
listToQuery({ operator: 'empty' })                         // 'empty'`}
					filename="helpers.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					<code>queryToList</code> parses without an allow-list;{' '}
					<code>listToQuery</code> also writes <code>Ids</code>.
				</p>
			</div>
		</div>
	)
}
