import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/query-dsl/timezone-schema')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					TimezoneSchema
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The request's time zone, conventionally <code>tz</code>: an IANA name,
					canonicalised, <code>UTC</code> when absent.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">URL grammar</h2>
				<CodeBlock
					code={`?tz=America/Sao_Paulo   IANA Area/Location name
?tz=UTC                 bare names too (UTC, EST5EDT)
(absent)                UTC`}
					filename="grammar"
					language="text"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					URL → parsed output
				</h2>
				<CodeBlock
					code={`import { defaultTimezone, TimezoneSchema } from '@turystack/query-dsl'

TimezoneSchema.parse('America/Sao_Paulo') // 'America/Sao_Paulo'
TimezoneSchema.parse('america/sao_paulo') // 'America/Sao_Paulo'
TimezoneSchema.parse('EST5EDT')           // 'America/New_York' (Node 22 ICU)
TimezoneSchema.parse('')                  // 'UTC'
TimezoneSchema.parse(undefined)           // 'UTC'

defaultTimezone // 'UTC'

type Timezone = string`}
					filename="example.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Canonical names come from the runtime's <code>Intl</code>; pass the
					result to <code>resolveDateRange</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error codes</h2>
				<CodeBlock
					code={`'-03:00'    // timezone_invalid (raw offsets are not zones)
'Mars/Base' // timezone_invalid
'x'.repeat(65) // timezone_too_long (max 64)`}
					filename="errors.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
