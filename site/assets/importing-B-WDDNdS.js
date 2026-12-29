import{j as e}from"./index-B-IOMC_S.js";import{C as r}from"./CodeBlock-BrRouT4T.js";import{P as o}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const a=[{description:"The file: a presigned GET or any https link.",name:"fromUrl",required:!0,type:"(url: string, options: UrlSourceOptions) => this"},{description:"Column → file header. Without it, rows come by header.",name:"columns",required:!1,type:"(mapping: Readonly<Record<string, string>>) => this"},{description:"Turns each row into a RowResult.",name:"transform",required:!0,type:"<U>(transform: RowTransform<SourceValues, U>) => ImportJob<U>"},{description:"Where the succeeded rows go, once per batch.",name:"to",required:!0,type:"(sink: DataSink<T>) => this"},{description:"Where every row goes, once per batch.",name:"trail",required:!0,type:"(sink: TrailSink<T>) => this"},{description:"Continues a previous invocation.",name:"resumeFrom",required:!1,type:"(position: ResumePosition | number | undefined) => this"},{description:"Stops between batches once this instant passed.",name:"deadline",required:!1,type:"(at: Date | number) => this"},{description:"Rows per batch, over the module default.",name:"batchSize",required:!1,type:"(size: number) => this"},{description:"Fails the read with FileTooLargeError above it.",name:"maxFileSize",required:!1,type:"(bytes: number) => this"},{description:"A split chunk's row_offset.",name:"rowOffset",required:!1,type:"(rows: number) => this"},{description:"Called after every batch.",name:"onProgress",required:!1,type:"(listener: ProgressListener) => this"}],s=["Read — rows come in stream, by the mapping when columns is set","Transform — a row the parser could not read is failed with its code","Apply — the succeeded rows go to the DataSink; refused ones turn failed","Record — every row of the batch goes to the TrailSink","Deadline — past it, the import stops here with completed: false"];function p(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Importing"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"FileTransferService.import runs an ImportJob: it reads a file from a URL, transforms each row and records every one."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(r,{code:`import { Injectable } from '@nestjs/common'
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
}`,filename:"import-contacts.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Each batch, in order:"}),e.jsx("ol",{className:"list-decimal space-y-2 pl-6 text-muted-foreground",children:s.map(t=>e.jsx("li",{children:t},t))}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The sink is idempotent per row, keyed by <data_transfer_job_id>:<row_number>: a batch cut by a crash lands the same rows again."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ImportJob"}),e.jsx(o,{props:a})]})]})}export{p as component};
