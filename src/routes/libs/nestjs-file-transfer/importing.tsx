import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/importing')({
	component: Page,
})

const importJob = [
	{
		description: 'The file: a presigned GET or any https link.',
		name: 'fromUrl',
		required: true,
		type: '(url: string, options: UrlSourceOptions) => this',
	},
	{
		description: 'Column → file header. Without it, rows come by header.',
		name: 'columns',
		required: false,
		type: '(mapping: Readonly<Record<string, string>>) => this',
	},
	{
		description: 'Turns each row into a RowResult.',
		name: 'transform',
		required: true,
		type: '<U>(transform: RowTransform<SourceValues, U>) => ImportJob<U>',
	},
	{
		description: 'Where the succeeded rows go, once per batch.',
		name: 'to',
		required: true,
		type: '(sink: DataSink<T>) => this',
	},
	{
		description: 'Where every row goes, once per batch.',
		name: 'trail',
		required: true,
		type: '(sink: TrailSink<T>) => this',
	},
	{
		description: 'Continues a previous invocation.',
		name: 'resumeFrom',
		required: false,
		type: '(position: ResumePosition | number | undefined) => this',
	},
	{
		description: 'Stops between batches once this instant passed.',
		name: 'deadline',
		required: false,
		type: '(at: Date | number) => this',
	},
	{
		description: 'Rows per batch, over the module default.',
		name: 'batchSize',
		required: false,
		type: '(size: number) => this',
	},
	{
		description: 'Fails the read with FileTooLargeError above it.',
		name: 'maxFileSize',
		required: false,
		type: '(bytes: number) => this',
	},
	{
		description: "A split chunk's row_offset.",
		name: 'rowOffset',
		required: false,
		type: '(rows: number) => this',
	},
	{
		description: 'Called after every batch.',
		name: 'onProgress',
		required: false,
		type: '(listener: ProgressListener) => this',
	},
]

const importSteps = [
	'Read — rows come in stream, by the mapping when columns is set',
	'Transform — a row the parser could not read is failed with its code',
	'Apply — the succeeded rows go to the DataSink; refused ones turn failed',
	'Record — every row of the batch goes to the TrailSink',
	'Deadline — past it, the import stops here with completed: false',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Importing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					FileTransferService.import runs an ImportJob: it reads a file from a
					URL, transforms each row and records every one.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import {
  type DataSink,
  FileTransferService,
  type ImportJob,
  type ImportResult,
  type ResumePosition,
  rowFromSchema,
  type SourceValues,
  type TrailSink,
} from '@turystack/nestjs-file-transfer'
import { z } from 'zod'

const contactRowSchema = z.object({ name: z.string().min(1), email: z.email() })
type ContactRow = z.output<typeof contactRowSchema>

type ImportTarget = {
  url: string
  sink: DataSink<ContactRow> // the resource's port
  trail: TrailSink<ContactRow> // data_transfer_record, bound to the job
  resume?: ResumePosition // undefined = first invocation
}

@Injectable()
export class ImportContacts {
  private readonly toContact = rowFromSchema(contactRowSchema, mapContact)

  constructor(private readonly fileTransferService: FileTransferService) {}

  run(target: ImportTarget): Promise<ImportResult> {
    return this.fileTransferService.import(this.configure.bind(this, target))
  }

  private configure(target: ImportTarget, transfer: ImportJob) {
    transfer
      .fromUrl(target.url, { format: 'csv' })
      .columns({ name: 'nome', email: 'e-mail' })
      .transform(this.toContact)
      .to(target.sink)
      .trail(target.trail)
      .resumeFrom(target.resume)
      .deadline(Date.now() + 13 * 60_000)
      .batchSize(500)
      .maxFileSize(50 * 1024 * 1024)
  }
}

// module-private and named — never an inline lambda in the chain
function mapContact(values: SourceValues): z.input<typeof contactRowSchema> {
  return { name: String(values.name ?? ''), email: String(values.email ?? '') }
}`}
					filename="import-contacts.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">Each batch, in order:</p>
				<ol className="list-decimal space-y-2 pl-6 text-muted-foreground">
					{importSteps.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
				<p className="text-muted-foreground text-sm">
					The sink is idempotent per row, keyed by
					&lt;data_transfer_job_id&gt;:&lt;row_number&gt;: a batch cut by a
					crash lands the same rows again.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ImportJob</h2>
				<PropsTable props={importJob} />
			</div>
		</div>
	)
}
