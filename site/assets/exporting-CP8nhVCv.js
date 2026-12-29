import{j as e}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import{P as r}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const o=[{description:"The rows to export, in a stable order.",name:"from",required:!0,type:"<S2>(source: DataSource<S2>) => ExportJob<S2, T>"},{description:"Item → row written, or a failed row left out.",name:"transform",required:!0,type:"<U extends ExportRow>(transform: RowTransform<S, U>) => ExportJob<S, U>"},{description:"The multipart upload, and how the file is written.",name:"toUpload",required:!0,type:"(target: ObjectUploadPort, options: UploadTargetOptions) => this"},{description:"Continues the upload a previous invocation returned.",name:"resumeFrom",required:!1,type:"(upload: UploadState | undefined) => this"},{description:"Fails once the file passes this many bytes.",name:"maxFileSize",required:!1,type:"(bytes: number) => this"},{description:"Where every row goes, once per batch.",name:"trail",required:!0,type:"(sink: TrailSink<T>) => this"},{description:"Stops between batches once this instant passed.",name:"deadline",required:!1,type:"(at: Date | number) => this"},{description:"Rows per batch, over the module default.",name:"batchSize",required:!1,type:"(size: number) => this"},{description:"Called after every batch.",name:"onProgress",required:!1,type:"(listener: ProgressListener) => this"}];function p(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Exporting"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"FileTransferService.export runs an ExportJob: it streams rows from a DataSource into a multipart upload."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx("p",{className:"text-muted-foreground",children:"Each batch: transform every item, record every row, write the succeeded ones. A failed row is in the trail, not in the file."}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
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
}`,filename:"export-products.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"DataSource.count(), when given, is reported as Progress.total."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ExportJob"}),e.jsx(r,{props:o})]})]})}export{p as component};
