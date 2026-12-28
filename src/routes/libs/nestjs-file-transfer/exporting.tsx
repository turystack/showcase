import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/exporting')({
	component: Page,
})

const exportJob = [
	{
		description: 'The rows to export, in a stable order.',
		name: 'from',
		required: true,
		type: '<S2>(source: DataSource<S2>) => ExportJob<S2, T>',
	},
	{
		description: 'Item → row written, or a failed row left out.',
		name: 'transform',
		required: true,
		type: '<U extends ExportRow>(transform: RowTransform<S, U>) => ExportJob<S, U>',
	},
	{
		description: 'The multipart upload, and how the file is written.',
		name: 'toUpload',
		required: true,
		type: '(target: ObjectUploadPort, options: UploadTargetOptions) => this',
	},
	{
		description: 'Continues the upload a previous invocation returned.',
		name: 'resumeFrom',
		required: false,
		type: '(upload: UploadState | undefined) => this',
	},
	{
		description: 'Fails once the file passes this many bytes.',
		name: 'maxFileSize',
		required: false,
		type: '(bytes: number) => this',
	},
	{
		description: 'Where every row goes, once per batch.',
		name: 'trail',
		required: true,
		type: '(sink: TrailSink<T>) => this',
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
		description: 'Called after every batch.',
		name: 'onProgress',
		required: false,
		type: '(listener: ProgressListener) => this',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Exporting
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					FileTransferService.export runs an ExportJob: it streams rows from a
					DataSource into a multipart upload.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="text-muted-foreground">
					Each batch: transform every item, record every row, write the
					succeeded ones. A failed row is in the trail, not in the file.
				</p>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import {
  type DataSource,
  type ExportJob,
  type ExportResult,
  FileTransferService,
  type ObjectUploadPort,
  type RowResult,
  rowFailed,
  rowSucceeded,
  type TrailSink,
  type TransformContext,
  type UploadState,
} from '@turystack/nestjs-file-transfer'

type Product = { id: string; name: string; price: number | null }
type ProductRow = { id: string; name: string; price: number }

type ExportTarget = {
  source: DataSource<Product> // stream({ resume_from }) in a stable order
  upload: ObjectUploadPort // bound to the storage's multipart calls
  trail: TrailSink<ProductRow>
  resume?: UploadState // the job's result_upload
}

@Injectable()
export class ExportProducts {
  constructor(private readonly fileTransferService: FileTransferService) {}

  run(target: ExportTarget): Promise<ExportResult> {
    return this.fileTransferService.export(this.configure.bind(this, target))
  }

  private configure(target: ExportTarget, transfer: ExportJob) {
    transfer
      .from(target.source)
      .transform(toProductRow)
      .toUpload(target.upload, {
        format: 'csv',
        columns: ['id', 'name', 'price'], // the CSV header, required for CSV
        file_name: 'products.csv',
      })
      .resumeFrom(target.resume)
      .trail(target.trail)
      .deadline(Date.now() + 13 * 60_000)
  }
}

function toProductRow(product: Product, context: TransformContext): RowResult<ProductRow> {
  if (product.price === null) {
    return rowFailed([{ column: 'price', code: 'price_missing' }], context)
  }
  return rowSucceeded({ id: product.id, name: product.name, price: product.price }, context)
}`}
					filename="export-products.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					DataSource.count(), when given, is reported as Progress.total.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ExportJob</h2>
				<PropsTable props={exportJob} />
			</div>
		</div>
	)
}
