import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/booleans')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Booleans and consent
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A browser does not send <code>true</code>. It sends <code>'on'</code>,
					or it sends nothing at all.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					An unchecked box is absent
				</h2>
				<p className="text-muted-foreground">
					An unchecked box is not submitted, so <code>z.boolean()</code> says{' '}
					<code>required</code>. <code>CheckboxSchema</code> reads it as{' '}
					<code>false</code>.
				</p>
				<CodeBlock
					code={`import {
  BooleanInputSchema,
  CheckboxSchema,
  MustAcceptSchema,
  TriStateSchema,
} from '@turystack/fields'

Boolean('false')                          // true — the coercion to avoid
BooleanInputSchema().parse('false')       // false
BooleanInputSchema().parse('Sim')         // true
BooleanInputSchema().safeParse('yep')     // invalid_value

CheckboxSchema().parse(undefined)         // false
MustAcceptSchema().safeParse(false)       // must_accept
TriStateSchema().parse('')                // null`}
					filename="boolean.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Schemas</h2>
				<PropsTable
					props={[
						{
							description:
								"Reads 'on', '1', 'sim', 'true'; rejects anything else.",
							name: 'BooleanInputSchema',
							type: '() => ZodType<boolean>',
						},
						{
							description:
								'Missing or blank means false, as an unchecked box does.',
							name: 'CheckboxSchema',
							type: '() => ZodType<boolean>',
						},
						{
							description: 'Consent that must be granted; reports must_accept.',
							name: 'MustAcceptSchema',
							type: '() => ZodType<true>',
						},
						{
							description: 'Yes, no, or unanswered — unanswered is not no.',
							name: 'TriStateSchema',
							type: '() => ZodType<boolean | null>',
						},
					]}
				/>
			</div>
		</div>
	)
}
