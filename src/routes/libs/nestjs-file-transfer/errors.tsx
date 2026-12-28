import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/errors')({
	component: Page,
})

const errors = [
	{
		description: "The job's format has no handler in the module.",
		name: 'FileFormatNotSupportedError',
		required: false,
		type: 'HTTP 422 · file_transfer.format_not_supported',
	},
	{
		description: 'The source or the export passes maxFileSize.',
		name: 'FileTooLargeError',
		required: false,
		type: 'HTTP 422 · file_transfer.file_too_large',
	},
	{
		description: 'A resume range starts elsewhere; the file changed.',
		name: 'FileRangeNotSupportedError',
		required: false,
		type: 'HTTP 502 · file_transfer.range_not_supported',
	},
	{
		description: 'Reading cannot go on.',
		name: 'FileMalformedError',
		required: false,
		type: 'HTTP 422 · file_transfer.file_malformed',
	},
	{
		description: 'Three invocations in a row without a part.',
		name: 'FileExportStalledError',
		required: false,
		type: 'HTTP 500 · file_transfer.export_stalled',
	},
	{
		description: "The calling code broke the job's contract.",
		name: 'FileTransferInvalidJobError',
		required: false,
		type: 'HTTP 500 · file_transfer.invalid_job',
	},
	{
		description: "A part's PUT answered no ETag.",
		name: 'FileUploadEtagMissingError',
		required: false,
		type: 'HTTP 502 · file_transfer.etag_missing',
	},
	{
		description: 'An export failed and its abort failed too.',
		name: 'FileUploadAbortFailedError',
		required: false,
		type: 'HTTP 500 · file_transfer.upload_abort_failed',
	},
]

const helpers = [
	{
		description: "'file_too_large' for FileTooLargeError, else processing.",
		name: 'failureCodeOf',
		required: false,
		type: '(error: unknown) => DataTransferFailureCode',
	},
	{
		description: 'Ends the job for good; the lib aborts the upload.',
		name: 'isTerminalFailure',
		required: false,
		type: '(error: unknown) => boolean',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Errors
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Every failure is an AppError with a stable file_transfer.* code and a
					fixed human message.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Codes</h2>
				<PropsTable props={errors} />
				<p className="text-muted-foreground text-sm">
					The body is {'{ status_code, code, message }'}. Plain fields reach the
					log line only; transport errors stay nestjs-http's.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Problems</h2>
				<p className="text-muted-foreground">
					Three errors carry a problem on the error, for the log. It never
					reaches the body.
				</p>
				<CodeBlock
					code={`FileRangeNotSupportedError   range_mismatch · offset_beyond_size
FileMalformedError           unclosed_quote · invalid_json · no_header · duplicate_header
                             row_too_large · encoding_not_supported · invalid_csv
FileTransferInvalidJobError  source_missing · transform_missing · sink_missing · trail_missing
                             columns_missing · batch_size_invalid · part_size_invalid
                             max_file_size_invalid · resume_invalid · format_unseekable
                             rejection_unknown_row · row_number_mismatch · errors_empty
                             rows_invalid · upload_completed · parts_exhausted`}
					filename="problem"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Giving a job up</h2>
				<p className="text-muted-foreground">
					The lib runs in a worker, not behind a route. When the worker gives
					up, it closes the job failed with failureCodeOf(error).
				</p>
				<CodeBlock
					code={`import {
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
}`}
					filename="give-up.ts"
					language="ts"
				/>
				<PropsTable props={helpers} />
				<p className="text-muted-foreground text-sm">
					For an export whose failure was not terminal, the worker aborts the
					upload itself, from the UploadState it kept.
				</p>
			</div>
		</div>
	)
}
