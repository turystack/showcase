import { CodeBlock } from './CodeBlock'
import { PropsTable } from './PropsTable'

type Field = {
	description: string
	name: string
	type: string
}

export type ArchitectureSectionDoc = {
	/** A real item, as `describeArchitecture` returns it. */
	example: string
	fields: Field[]
	/** The section's name: `storage`, `whatsapp`… */
	name: string
	/** The `define*` (or decorator) that records it. */
	recordedBy: string
	/** What the section's `meta` holds, when it has one. */
	meta?: string
}

/**
 * The "Architecture" page of a library: what its `define*` records, the
 * subpath that describes it, and each section it returns.
 */
export function ArchitectureSection({
	library,
	notes = [],
	sections,
}: {
	library: string
	notes?: string[]
	sections: ArchitectureSectionDoc[]
}) {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Architecture
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Each declaration records a plain-data summary of itself in the library
					when it runs; <code>{library}/architecture</code> describes it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Describing</h2>
				<CodeBlock
					code={`import { describeArchitecture } from '${library}/architecture'

// After the app's modules ran their declarations:
describeArchitecture({ appDir, root })
// → [{ section: '${sections[0]?.name ?? ''}', source: '${library}', version: 1, items: [...] }]`}
					language="ts"
				/>
				<ul className="list-disc space-y-1 pl-5 text-muted-foreground text-sm">
					<li>
						The record lives on <code>globalThis</code> under{' '}
						<code>Symbol.for('{library}:architecture')</code>: every copy of the
						library in <code>node_modules</code> writes to the same one.
					</li>
					<li>
						Only what the app imports when it boots is recorded. A declaration
						no module imports is not part of the running system, and is left out
						— on purpose.
					</li>
					<li>
						Plain JSON, sorted by id. Never a value of an environment variable,
						never a secret: names only.
					</li>
					<li>
						The public API of the <code>define*</code> does not change: it
						returns what it always returned.
					</li>
					{notes.map((note) => (
						<li key={note}>{note}</li>
					))}
				</ul>
			</div>

			{sections.map((section) => (
				<div
					className="space-y-4"
					key={section.name}
				>
					<h2 className="font-display font-semibold text-xl">
						Section <code>{section.name}</code>
					</h2>
					<p className="text-muted-foreground">
						Recorded by <code>{section.recordedBy}</code>. One item per id.
					</p>
					<PropsTable
						props={section.fields.map((field) => ({
							...field,
							required: true,
						}))}
					/>
					{section.meta ? (
						<p className="text-muted-foreground text-sm">
							<code>meta</code>: {section.meta}
						</p>
					) : null}
					<CodeBlock
						code={section.example}
						language="json"
					/>
				</div>
			))}
		</div>
	)
}
