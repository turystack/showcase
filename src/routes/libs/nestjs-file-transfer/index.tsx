import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/')({
	component: Page,
})

const features = [
	'Streams CSV, JSON and JSONL from a URL, in constant memory',
	'Every row is recorded, succeeded or failed — none is filtered out',
	'Writes exports to a multipart upload, cut at row boundaries',
	'Stops between batches at a deadline and resumes by byte range',
	'Zod rows through rowFromSchema: error codes, never messages',
	'One snake_case contract shared with the model and react-ui',
]

const service = [
	{
		description: 'Reads a file and records every row.',
		name: 'import',
		required: true,
		type: '(configure: (job: ImportJob) => void) => Promise<ImportResult>',
	},
	{
		description: 'Writes rows to a multipart upload, recording each.',
		name: 'export',
		required: true,
		type: '(configure: (job: ExportJob) => void) => Promise<ExportResult>',
	},
	{
		description: 'Cuts a file into chunks, one upload each.',
		name: 'split',
		required: true,
		type: '(configure: (job: SplitJob) => void) => Promise<SplitResult>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-file-transfer
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Bulk import and export in stream. Reads a file from a URL, writes one
					to a multipart upload, records every row and resumes.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-file-transfer',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-file-transfer',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-file-transfer',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-file-transfer',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Each format is a subpath with its own parser: /csv needs csv-parse and
					csv-stringify, /json needs stream-json, /jsonl nothing.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					Three libs, one loop
				</h2>
				<p className="text-muted-foreground">
					The storage signs, the http client carries the bytes, this lib runs
					the loop. It takes URLs and ports and knows no S3.
				</p>
				<CodeBlock
					code={`lib                              role
@turystack/nestjs-storage        signs the download URL and the four multipart calls
@turystack/nestjs-http           carries: stream(url) with Range, PUT of a part, retry
@turystack/nestjs-file-transfer  reads, transforms, writes, records, stops, resumes`}
					filename="roles"
					language="bash"
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					FileTransferService
				</h2>
				<p className="text-muted-foreground">
					One injectable, three loops. Each method takes a callback that
					configures a fluent job; each job has its page under Jobs.
				</p>
				<PropsTable props={service} />
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { Injectable, Module } from '@nestjs/common'
import {
  type DataSink,
  FileTransferModule,
  FileTransferService,
  type ImportJob,
  type ImportResult,
  rowFromSchema,
  type TrailSink,
} from '@turystack/nestjs-file-transfer'
import { csvFormat } from '@turystack/nestjs-file-transfer/csv'
import { jsonlFormat } from '@turystack/nestjs-file-transfer/jsonl'
import { z } from 'zod'

const contactRowSchema = z.object({ name: z.string().min(1), email: z.email() })
type ContactRow = z.output<typeof contactRowSchema>

@Injectable()
export class ImportContacts {
  private readonly toContact = rowFromSchema(contactRowSchema)

  constructor(private readonly fileTransferService: FileTransferService) {}

  run(url: string, sink: DataSink<ContactRow>, trail: TrailSink<ContactRow>): Promise<ImportResult> {
    return this.fileTransferService.import(this.configure.bind(this, url, sink, trail))
  }

  private configure(url: string, sink: DataSink<ContactRow>, trail: TrailSink<ContactRow>, job: ImportJob) {
    job
      .fromUrl(url, { format: 'csv' }) // a presigned GET, or any https link
      .columns({ name: 'nome', email: 'e-mail' }) // column → file header
      .transform(this.toContact)
      .to(sink) // the succeeded rows, once per batch
      .trail(trail) // every row, once per batch
  }
}

@Module({
  imports: [FileTransferModule.register({ formats: [csvFormat(), jsonlFormat()] })],
  providers: [ImportContacts],
})
export class WorkerModule {}`}
					filename="worker.module.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
