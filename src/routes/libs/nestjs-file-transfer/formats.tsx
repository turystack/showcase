import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/formats')({
	component: Page,
})

const csvRead = [
	{
		description: "One character: ',' ';' tab or '|'. Detected.",
		name: 'delimiter',
		required: false,
		type: 'string',
	},
	{
		description: 'Detected from the BOM and the first 64 KB.',
		name: 'encoding',
		required: false,
		type: "'utf-8' | 'utf-16le' | 'windows-1252'",
	},
]

const csvWrite = [
	{
		default: 'true',
		description: 'A UTF-8 BOM first, so Excel reads the accents.',
		name: 'bom',
		required: false,
		type: 'boolean',
	},
	{
		default: "','",
		description: 'The field separator.',
		name: 'delimiter',
		required: false,
		type: 'string',
	},
	{
		default: 'true',
		description: "Prefixes ' to text starting with = + - @ tab CR.",
		name: 'escapeFormulas',
		required: false,
		type: 'boolean',
	},
]

const transforms = [
	{
		description: 'Valid → succeeded with the parsed data; else failed.',
		name: 'rowFromSchema',
		required: false,
		type: '(schema, map?) => RowTransform<I, z.output<S>>',
	},
	{
		description: 'A succeeded row, built by hand.',
		name: 'rowSucceeded',
		required: false,
		type: '(data: T, context: TransformContext) => RowResult<T>',
	},
	{
		description: 'A failed row: at least one error, data null.',
		name: 'rowFailed',
		required: false,
		type: '(errors: [DataTransferRowError, ...], context) => RowResult<T>',
	},
	{
		description: 'A value as a record stores it.',
		name: 'toCell',
		required: false,
		type: '(value: unknown) => DataTransferCell',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Formats and mapping
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					CSV, JSONL and JSON, one subpath each, each pulling only its own
					parser. XLSX is not a format.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Subpaths</h2>
				<CodeBlock
					code={`import { csvFormat } from '@turystack/nestjs-file-transfer/csv' // csv-parse · csv-stringify
import { jsonFormat } from '@turystack/nestjs-file-transfer/json' // stream-json
import { jsonlFormat } from '@turystack/nestjs-file-transfer/jsonl' // no dependency

export const formats = [csvFormat(), jsonlFormat(), jsonFormat()]`}
					filename="formats.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A job in a format the module was not given fails with
					FileFormatNotSupportedError.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Reading and writing
				</h2>
				<CodeBlock
					code={`format  reads                                           writes
csv     BOM, encoding, delimiter detected; quoted breaks;   quotes as needed, CRLF, BOM,
        wrong field count = failed row                      columns as header, formulas defused
jsonl   one object per line, UTF-8, blank lines skipped;    one object per line
        a bad line = failed row
json    a top-level array, one element at a time;           an array, one element per line
        a non-object element = failed row`}
					filename="formats"
					language="bash"
				/>
				<p className="text-muted-foreground">
					Detection is the worker's. Pass csv options only for a format you
					fixed yourself, never the browser's guess.
				</p>
				<PropsTable props={csvRead} />
				<PropsTable props={csvWrite} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Mapping: column → file header
				</h2>
				<p className="text-muted-foreground">
					columns reads each row by the job's mapping, keyed by column with the
					file's header as value. Without it, rows come by header.
				</p>
				<CodeBlock
					code={`// the file says "nome;e-mail"; the transform receives { name, email }
transfer.columns({ name: 'nome', email: 'e-mail' })`}
					filename="mapping"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">rowFromSchema</h2>
				<p className="text-muted-foreground">
					safeParse decides. Each broken rule becomes {'{ column, code }'}, once
					per column and code — never Zod's message.
				</p>
				<CodeBlock
					code={`import { rowFromSchema, type SourceValues } from '@turystack/nestjs-file-transfer'
import { z } from 'zod'

const productRowSchema = z.object({
  sku: z.string().regex(/^[A-Z0-9-]+$/), // invalid_format
  email: z.email(), // invalid_email
  price: z.number().refine((price) => price > 0, { params: { code: 'price_missing' } }),
})

function mapProduct(values: SourceValues): z.input<typeof productRowSchema> {
  return {
    sku: String(values.sku ?? ''),
    email: String(values.email ?? ''),
    price: Number(values.price),
  }
}

export const toProduct = rowFromSchema(productRowSchema, mapProduct)`}
					filename="product.transform.ts"
					language="ts"
				/>
				<CodeBlock
					code={`issue                                  code
any rule broken by a blank value       required
invalid_format (z.email(), z.uuid())   invalid_<format>; a regex: invalid_format
refine with params: { code }           that code
refine without it                      invalid
any other                              Zod's code: invalid_type, too_small, …`}
					filename="codes"
					language="bash"
				/>
				<p className="text-muted-foreground text-sm">
					Parser codes: column_count_mismatch, invalid_encoding, invalid_json,
					invalid_row, row_too_large. The resource's come from the sink.
				</p>
				<PropsTable props={transforms} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Formula injection
				</h2>
				<p className="text-muted-foreground">
					A number is written as is (-2); the text "-2" becomes '-2. A split
					never escapes: it copies bytes.
				</p>
			</div>
		</div>
	)
}
