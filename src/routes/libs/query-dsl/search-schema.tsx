import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/query-dsl/search-schema')({
	component: Page,
})

const searchOptions = [
	{
		description: 'API names the term matches; the use-case maps columns',
		name: 'fields',
		required: true,
		type: 'readonly [F, ...F[]]',
	},
	{
		default: 'all three',
		description: 'Modes this endpoint allows',
		name: 'modes',
		type: 'readonly SearchMode[]',
	},
	{
		default: '100',
		description: 'Longest accepted search, after trimming',
		name: 'maxLength',
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					SearchSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Text search over declared fields, in two params: <code>search</code>{' '}
					with a mode, <code>search_in</code> to narrow to one field.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<CodeBlock
					code={`const SearchSchema: <const F extends string>(options: {
  fields: readonly [F, ...F[]]
  modes?: readonly ('contains' | 'starts_with' | 'exact')[]
  maxLength?: number
}) => z.ZodPipe<z.ZodObject<{ search; search_in }>, z.ZodTransform<Search<F> | undefined, …>>

type Search<F extends string> = {
  fields: F[]
  mode: 'contains' | 'starts_with' | 'exact'
  term: string
}`}
					filename="search.d.ts"
					language="ts"
				/>
				<PropsTable props={searchOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?search=ana                   contains
?search=ana*                  starts with
?search==ana                  exact
?search=ana&search_in=email   one declared field only`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { SearchSchema } from '@turystack/query-dsl'

const CustomerSearchSchema = SearchSchema({ fields: ['name', 'email'] })

CustomerSearchSchema.parse({ search: 'ana' })
// { fields: [ 'name', 'email' ], mode: 'contains', term: 'ana' }
CustomerSearchSchema.parse({ search: 'ana*' })
// { fields: [ 'name', 'email' ], mode: 'starts_with', term: 'ana' }
CustomerSearchSchema.parse({ search: '=ana' })
// { fields: [ 'name', 'email' ], mode: 'exact', term: 'ana' }
CustomerSearchSchema.parse({ search: ' ana* ', search_in: 'email' })
// { fields: [ 'email' ], mode: 'starts_with', term: 'ana' }
CustomerSearchSchema.parse({ search: '   ' }) // undefined
CustomerSearchSchema.parse({})                // undefined`}
					filename="example.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					<code>term</code> is raw text: escape <code>%</code> and{' '}
					<code>_</code> before a <code>LIKE</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`SearchSchema({ fields: ['name'], maxLength: 5 }).parse({ search: 'anabela' })
// path: [ 'search' ], params: { code: 'search_too_long', max: 5 }

CustomerSearchSchema.parse({ search: '*' }) // or '='
// path: [ 'search' ], params: { code: 'search_empty_term' }

SearchSchema({ fields: ['name'], modes: ['contains'] }).parse({ search: 'ana*' })
// path: [ 'search' ], params: { allowed: [ 'contains' ], code: 'search_mode_not_allowed' }

CustomerSearchSchema.parse({ search: 'ana', search_in: 'phone' })
// path: [ 'search_in' ], params: { allowed: [ 'name', 'email' ], code: 'search_invalid_field' }`}
					filename="errors.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Helpers</h2>
				<CodeBlock
					code={`import { searchModes, searchToQuery } from '@turystack/query-dsl'

searchToQuery({ fields: ['email'], mode: 'exact', term: 'ana' }, ['name', 'email'])
// { search: '=ana', search_in: 'email' }
searchToQuery({ fields: ['name', 'email'], mode: 'starts_with', term: 'ana' }, ['name', 'email'])
// { search: 'ana*', search_in: undefined }

searchModes // [ 'contains', 'starts_with', 'exact' ]`}
					filename="helpers.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
