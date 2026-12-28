import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/text')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">Text</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Free-text fields that are sanitized before they are measured, so a
					length rule applies to the value that actually reaches the database.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The empty problem
				</h2>
				<p className="text-muted-foreground">
					<code>z.string().min(1)</code> passes three "empty" inputs: whitespace
					before <code>.trim()</code>, a zero-width space, a byte order mark.
				</p>
				<CodeBlock
					code={`import { RequiredStringSchema } from '@turystack/fields'

// Zod, in the order most people write it
z.string().min(1).trim().parse('   ')       // passes
z.string().trim().min(1).safeParse('   ')   // fails as 'too_small'

RequiredStringSchema().safeParse('   ')     // fails as 'required'
RequiredStringSchema().safeParse('\\u200B') // fails as 'required'
RequiredStringSchema().parse('  Ana   Maria ')  // 'Ana Maria'`}
					filename="required.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Schemas</h2>
				<PropsTable
					props={[
						{
							description:
								'Blank/invisible-only is required; bounds count code points.',
							name: 'RequiredStringSchema',
							type: '(options?: TextOptions) => ZodString',
						},
						{
							description: 'Blank becomes undefined, not an empty string.',
							name: 'OptionalStringSchema',
							type: '(options?: TextOptions) => ZodType<string | undefined>',
						},
						{
							description: 'Blank becomes null for nullable columns.',
							name: 'NullableStringSchema',
							type: '(options?: TextOptions) => ZodType<string | null>',
						},
						{
							description:
								'Single line: rejects line breaks instead of folding them.',
							name: 'SingleLineSchema',
							type: '(options?: TextOptions) => ZodString',
						},
						{
							description:
								'Multiline: normalizes CRLF, trims, caps lines and length.',
							name: 'MultilineSchema',
							type: '(options?: MultilineOptions) => ZodString',
						},
						{
							description:
								'Builds or validates a URL slug; blocks route names.',
							name: 'SlugSchema',
							type: '(options?: SlugOptions) => ZodString',
						},
						{
							description:
								'Handle: letter first, reserved names blocked, case folded.',
							name: 'UsernameSchema',
							type: '(options?: UsernameOptions) => ZodString',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Shared options</h2>
				<PropsTable
					props={[
						{
							default: '1',
							description: 'Minimum length, in code points.',
							name: 'min',
							type: 'number',
						},
						{
							default: '255',
							description: 'Maximum length, in code points.',
							name: 'max',
							type: 'number',
						},
						{
							default: "'collapse'",
							description:
								"How whitespace is handled: 'collapse', 'trim' or 'preserve'.",
							name: 'whitespace',
							type: "'collapse' | 'preserve' | 'trim'",
						},
						{
							default: "'NFC'",
							description:
								'Unicode normalization form, so one name is one row.',
							name: 'unicode',
							type: "'NFC' | 'NFD' | 'NFKC' | 'NFKD' | false",
						},
						{
							default: 'false',
							description: 'Keeps zero-width and bidi-override characters.',
							name: 'allowInvisible',
							type: 'boolean',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Slug and username
				</h2>
				<CodeBlock
					code={`import { SlugSchema, UsernameSchema } from '@turystack/fields'

SlugSchema().parse('  Ação   Rápida! ')          // 'acao-rapida'
SlugSchema().safeParse('admin')                  // reserved_value
SlugSchema({ strict: true }).safeParse('Ola')    // invalid_slug

UsernameSchema().parse(' Ana.Maria ')            // 'ana.maria'
UsernameSchema().safeParse('ana__maria')         // invalid_username
UsernameSchema().safeParse('_ana')               // invalid_username`}
					filename="slug-username.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
