import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import{P as s}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const r=[{description:"The file to cut.",name:"fromUrl",required:!0,type:"(url: string, options: UrlSourceOptions) => this"},{description:"Rows per chunk.",name:"rows",required:!0,type:"(count: number) => this"},{description:"Where each chunk goes: one upload per chunk.",name:"toUpload",required:!0,type:"(target: ObjectUploadPort, options?: SplitTargetOptions) => this"},{description:"Fails the read with FileTooLargeError above it.",name:"maxFileSize",required:!1,type:"(bytes: number) => this"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Splitting"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"FileTransferService.split runs a SplitJob: it cuts one file into chunks, each written to its own upload."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx("p",{className:"text-muted-foreground",children:"For a fan-out: the file is cut into chunks, each imported by its own invocation with rowOffset, keeping the original row numbers."}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
import {
  FileTransferService,
  type ObjectUploadPort,
  type SplitJob,
  type SplitResult,
} from '@turystack/nestjs-file-transfer'

@Injectable()
export class SplitContacts {
  constructor(private readonly fileTransferService: FileTransferService) {}

  run(url: string, upload: ObjectUploadPort): Promise<SplitResult> {
    return this.fileTransferService.split(this.configure.bind(this, url, upload))
  }

  private configure(url: string, upload: ObjectUploadPort, split: SplitJob) {
    split
      .fromUrl(url, { format: 'csv' })
      .rows(100_000)
      .toUpload(upload, { file_name: chunkName })
  }
}

function chunkName(index: number): string {
  return \`chunk-\${index}.csv\`
}

// SplitResult = { chunks: { key, row_offset, rows, size_bytes }[]; total }
// each chunk: fileTransfer.import(job => job.fromUrl(…).rowOffset(chunk.row_offset)…)`,filename:"split-contacts.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"CSV and JSONL chunks are the original bytes; a CSV chunk keeps the BOM and header"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"A JSON chunk is an array of the original elements, re-serialized"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"No deadline, no resume: a failure aborts the chunk in hand and rethrows"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"SplitJob"}),e.jsx(s,{props:r})]})]})}export{c as component};
