import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/query-dsl/boolean-schema')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					BooleanSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Reads <code>true</code> / <code>false</code> into a boolean; absent or
					blank is <code>undefined</code>. No <code>empty</code> /{' '}
					<code>present</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?archived=true
?archived=false`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { BooleanSchema } from '@turystack/query-dsl'

BooleanSchema.parse('true')    // true
BooleanSchema.parse('false')   // false
BooleanSchema.parse('')        // undefined
BooleanSchema.parse(undefined) // undefined

type Boolean = boolean | undefined`}
					filename="example.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`BooleanSchema.parse('yes') // native Zod issue: { code: 'invalid_type', path: [] }
BooleanSchema.parse('x'.repeat(17))
// params: { code: 'boolean_too_long', max: 16 }`}
					filename="errors.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
