import{j as e}from"./index-DDdT-VUl.js";import{C as r}from"./CodeBlock-Dj0zvIU3.js";import{P as o}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const t=[{description:"The job's format has no handler in the module.",name:"FileFormatNotSupportedError",required:!1,type:"HTTP 422 · file_transfer.format_not_supported"},{description:"The source or the export passes maxFileSize.",name:"FileTooLargeError",required:!1,type:"HTTP 422 · file_transfer.file_too_large"},{description:"A resume range starts elsewhere; the file changed.",name:"FileRangeNotSupportedError",required:!1,type:"HTTP 502 · file_transfer.range_not_supported"},{description:"Reading cannot go on.",name:"FileMalformedError",required:!1,type:"HTTP 422 · file_transfer.file_malformed"},{description:"Three invocations in a row without a part.",name:"FileExportStalledError",required:!1,type:"HTTP 500 · file_transfer.export_stalled"},{description:"The calling code broke the job's contract.",name:"FileTransferInvalidJobError",required:!1,type:"HTTP 500 · file_transfer.invalid_job"},{description:"A part's PUT answered no ETag.",name:"FileUploadEtagMissingError",required:!1,type:"HTTP 502 · file_transfer.etag_missing"},{description:"An export failed and its abort failed too.",name:"FileUploadAbortFailedError",required:!1,type:"HTTP 500 · file_transfer.upload_abort_failed"}],a=[{description:"'file_too_large' for FileTooLargeError, else processing.",name:"failureCodeOf",required:!1,type:"(error: unknown) => DataTransferFailureCode"},{description:"Ends the job for good; the lib aborts the upload.",name:"isTerminalFailure",required:!1,type:"(error: unknown) => boolean"}];function f(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Errors"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Every failure is an AppError with a stable file_transfer.* code and a fixed human message."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Codes"}),e.jsx(o,{props:t}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The body is ","{ status_code, code, message }",". Plain fields reach the log line only; transport errors stay nestjs-http's."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Problems"}),e.jsx("p",{className:"text-muted-foreground",children:"Three errors carry a problem on the error, for the log. It never reaches the body."}),e.jsx(r,{code:`FileRangeNotSupportedError   range_mismatch · offset_beyond_size
FileMalformedError           unclosed_quote · invalid_json · no_header · duplicate_header
                             row_too_large · encoding_not_supported · invalid_csv
FileTransferInvalidJobError  source_missing · transform_missing · sink_missing · trail_missing
                             columns_missing · batch_size_invalid · part_size_invalid
                             max_file_size_invalid · resume_invalid · format_unseekable
                             rejection_unknown_row · row_number_mismatch · errors_empty
                             rows_invalid · upload_completed · parts_exhausted`,filename:"problem",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Giving a job up"}),e.jsx("p",{className:"text-muted-foreground",children:"The lib runs in a worker, not behind a route. When the worker gives up, it closes the job failed with failureCodeOf(error)."}),e.jsx(r,{code:`import {
  type DataTransferFailureCode,
  FileMalformedError,
  FileRangeNotSupportedError,
  failureCodeOf,
  isTerminalFailure,
} from '@turystack/nestjs-file-transfer'

/** An import cannot outlive these: the file itself, or a file that changed. */
export function endsTheImport(error: unknown): boolean {
  const terminal = isTerminalFailure(error)
  return (
    terminal ||
    error instanceof FileMalformedError ||
    error instanceof FileRangeNotSupportedError
  )
}

export function failureOf(error: unknown, lastAttempt: boolean): DataTransferFailureCode | undefined {
  const ended = endsTheImport(error)
  if (!ended && !lastAttempt) {
    return undefined // rethrow: the queue delivers the invocation again
  }
  return failureCodeOf(error)
}`,filename:"give-up.ts",language:"ts"}),e.jsx(o,{props:a}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"For an export whose failure was not terminal, the worker aborts the upload itself, from the UploadState it kept."})]})]})}export{f as component};
