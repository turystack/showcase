import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/ids-schema')({
	component: Page,
})

const idsOptions = [
	{
		default: '100',
		description: 'Most ids one request may carry',
		name: 'max',
		type: 'number',
	},
	{
		default: '—',
		description:
			"The table's prefix ('usr'): only its ids pass, typed PrefixedId<prefix>",
		name: 'prefix',
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					IdsSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The list grammar for table ids (<code>usr_…</code>). No allow-list, so
					the count is capped; ids are kept as sent, case included.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<CodeBlock
					code={`const IdsSchema: <P extends string = string>(options?: { max?: number; prefix?: P }) =>
  z.ZodPipe<z.ZodOptional<z.ZodString>, z.ZodTransform<Ids<P> | undefined, string | undefined>>`}
					filename="ids.d.ts"
					language="ts"
				/>
				<PropsTable props={idsOptions} />
				<p className="text-muted-foreground text-sm">
					An id is the prefixed id <code>@turystack/fields/id</code> makes:{' '}
					<code>{'<prefix>_<24 base62>'}</code>. Without <code>prefix</code>, a
					well-formed id of any table passes.
				</p>
				<p className="text-muted-foreground text-sm">
					A prefix that is not 2 to 4 lowercase letters throws when the schema
					is built.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?assignee_id=usr_…,usr_…   any of these
?assignee_id=!usr_…        none of these
?assignee_id=empty         IS NULL (no assignee)
?assignee_id=present       IS NOT NULL`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { IdsSchema } from '@turystack/query-dsl'

const AssigneeSchema = IdsSchema({ max: 2, prefix: 'usr' })

AssigneeSchema.parse('usr_00VXBUclf5R2ady1T1eMQdJf, usr_00VXBUclf5R2ady1T1eMQdJg')
// { operator: 'in', values: [ 'usr_00VXBUclf5R2ady1T1eMQdJf', 'usr_00VXBUclf5R2ady1T1eMQdJg' ] }

AssigneeSchema.parse('usr_00VXBUclf5R2ady1T1eMQdJf,usr_00VXBUclf5R2ady1T1eMQdJf')
// { operator: 'in', values: [ 'usr_00VXBUclf5R2ady1T1eMQdJf' ] }

AssigneeSchema.parse('!usr_00VXBUclf5R2ady1T1eMQdJf')
// { operator: 'not_in', values: [ 'usr_00VXBUclf5R2ady1T1eMQdJf' ] }

AssigneeSchema.parse('empty')   // { operator: 'empty' }
AssigneeSchema.parse(undefined) // undefined

type Ids<P extends string = string> = List<PrefixedId<P>> // values: PrefixedId<'usr'>[]`}
					filename="example.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`AssigneeSchema.parse('abc')
// params: { code: 'ids_invalid_value' } — also a UUID, or USR_… in capitals

AssigneeSchema.parse('org_00VWWYwexUSLZcrgmbXBqMuw')
// params: { code: 'ids_wrong_prefix', expected: 'usr' } — another table's id

AssigneeSchema.parse('usr_…,usr_…,usr_…')
// params: { code: 'ids_too_many', max: 2 }

AssigneeSchema.parse('a,'.repeat(100))
// params: { code: 'ids_too_long', max: 118 } — twice '!' plus 2 ids`}
					filename="errors.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Serialize with <code>listToQuery</code>; parse loosely with{' '}
					<code>queryToList</code>.
				</p>
			</div>
		</div>
	)
}
