import{j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as r}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const s=[{description:"'csv' · 'json' · 'jsonl'.",name:"format",required:!0,type:"DataTransferFormat"},{description:"Only for a format you fixed; the worker detects.",name:"csv",required:!1,type:"{ delimiter?, encoding? }"},{description:"Above this size the read fails.",name:"maxFileSize",required:!1,type:"number"},{default:"1 MiB",description:"A row above this size is not held in memory.",name:"maxRowBytes",required:!1,type:"number"},{description:"Row number and byte offset to resume from.",name:"resume",required:!1,type:"ResumePosition"}],o=[{description:"Rows from the resume position on.",name:"stream",required:!0,type:"() => AsyncGenerator<ParsedRow>"},{description:"Head, encoding and size; null before the first row.",name:"metadata",required:!0,type:"() => FileMetadata | null"},{description:"Bytes received so far, read-ahead included.",name:"bytesRead",required:!0,type:"() => number"}],a=[{description:"'csv' · 'json' · 'jsonl'.",name:"format",required:!0,type:"DataTransferFormat"},{description:"The columns in order: the CSV header.",name:"columns",required:!1,type:"readonly string[]"},{description:"bom, delimiter, escapeFormulas.",name:"csv",required:!1,type:"CsvWriteOptions"},{description:"Passed to the port's create.",name:"file_name",required:!1,type:"string"},{description:"Above this size the write fails.",name:"maxFileSize",required:!1,type:"number"},{default:"8 MiB",description:"Bytes per part, at least 5 MiB.",name:"partSize",required:!1,type:"number"},{description:"The upload a previous invocation left open.",name:"resume",required:!1,type:"UploadState"}],i=[{description:"Encodes rows; uploads a part once the buffer is full.",name:"write",required:!0,type:"(rows: readonly WriterRow[]) => Promise<void>"},{description:"Keeps the upload open for the next invocation.",name:"pause",required:!0,type:"(through: number) => Promise<UploadState>"},{description:"Writes the tail and completes the upload.",name:"close",required:!0,type:"(through: number) => Promise<UploadState>"},{description:"Drops the upload.",name:"abort",required:!0,type:"() => Promise<void>"},{description:"Where the upload stands — what the job keeps.",name:"state",required:!0,type:"() => UploadState"}];function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"FileReaderService & FileWriterService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The two halves the service loops over, for a job that needs its own loop. Both hold constant memory, whatever the file's size."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Reading a file"}),e.jsx("p",{className:"text-muted-foreground",children:"open fetches nothing; stream() does. Each row carries its errors and the byte offset right after it."}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
import { FileReaderService } from '@turystack/nestjs-file-transfer'

@Injectable()
export class CountRows {
  constructor(private readonly fileReaderService: FileReaderService) {}

  async count(url: string) {
    const file = this.fileReaderService.open(url, { format: 'csv', maxFileSize: 50 * 1024 * 1024 })
    let failed = 0

    for await (const row of file.stream()) {
      // row.row_number · row.values · row.errors · row.end_offset
      if (row.errors.length > 0) failed += 1
    }

    const metadata = file.metadata() // encoding, bom, delimiter, headers, size_bytes, status
    return { failed, headers: metadata?.headers ?? [], bytes: file.bytesRead() }
  }
}`,filename:"count-rows.ts",language:"ts"}),e.jsx(r,{props:s}),e.jsx(r,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Writing a file"}),e.jsx("p",{className:"text-muted-foreground",children:"open creates the upload, or reopens resume. A new file starts with its head: BOM and header for CSV, [ for JSON."}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
import {
  FileWriterService,
  type ObjectUploadPort,
  type UploadState,
  type WriterRow,
} from '@turystack/nestjs-file-transfer'

@Injectable()
export class WriteTotals {
  constructor(private readonly fileWriterService: FileWriterService) {}

  async write(port: ObjectUploadPort, rows: readonly WriterRow[]): Promise<UploadState> {
    const file = await this.fileWriterService.open(port, { format: 'jsonl', file_name: 'totals.jsonl' })

    try {
      await file.write(rows) // [{ row_number: 1, values: { id: 'a', total: 3 } }]
      return await file.close(rows.length)
    } catch (error) {
      await file.abort()
      throw error
    }
  }
}`,filename:"write-totals.ts",language:"ts"}),e.jsx(r,{props:a}),e.jsx(r,{props:i}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Parts are cut at row boundaries; every part but the last is at least 5 MiB. A part without an ETag fails the write."})]})]})}export{m as component};
