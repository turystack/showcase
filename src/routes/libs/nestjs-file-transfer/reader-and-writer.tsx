import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-file-transfer/reader-and-writer',
)({
	component: Page,
})

const readerOptions = [
	{
		description: "'csv' · 'json' · 'jsonl'.",
		name: 'format',
		required: true,
		type: 'DataTransferFormat',
	},
	{
		description: 'Only for a format you fixed; the worker detects.',
		name: 'csv',
		required: false,
		type: '{ delimiter?, encoding? }',
	},
	{
		description: 'Above this size the read fails.',
		name: 'maxFileSize',
		required: false,
		type: 'number',
	},
	{
		default: '1 MiB',
		description: 'A row above this size is not held in memory.',
		name: 'maxRowBytes',
		required: false,
		type: 'number',
	},
	{
		description: 'Row number and byte offset to resume from.',
		name: 'resume',
		required: false,
		type: 'ResumePosition',
	},
]

const reader = [
	{
		description: 'Rows from the resume position on.',
		name: 'stream',
		required: true,
		type: '() => AsyncGenerator<ParsedRow>',
	},
	{
		description: 'Head, encoding and size; null before the first row.',
		name: 'metadata',
		required: true,
		type: '() => FileMetadata | null',
	},
	{
		description: 'Bytes received so far, read-ahead included.',
		name: 'bytesRead',
		required: true,
		type: '() => number',
	},
]

const writerOptions = [
	{
		description: "'csv' · 'json' · 'jsonl'.",
		name: 'format',
		required: true,
		type: 'DataTransferFormat',
	},
	{
		description: 'The columns in order: the CSV header.',
		name: 'columns',
		required: false,
		type: 'readonly string[]',
	},
	{
		description: 'bom, delimiter, escapeFormulas.',
		name: 'csv',
		required: false,
		type: 'CsvWriteOptions',
	},
	{
		description: "Passed to the port's create.",
		name: 'file_name',
		required: false,
		type: 'string',
	},
	{
		description: 'Above this size the write fails.',
		name: 'maxFileSize',
		required: false,
		type: 'number',
	},
	{
		default: '8 MiB',
		description: 'Bytes per part, at least 5 MiB.',
		name: 'partSize',
		required: false,
		type: 'number',
	},
	{
		description: 'The upload a previous invocation left open.',
		name: 'resume',
		required: false,
		type: 'UploadState',
	},
]

const writer = [
	{
		description: 'Encodes rows; uploads a part once the buffer is full.',
		name: 'write',
		required: true,
		type: '(rows: readonly WriterRow[]) => Promise<void>',
	},
	{
		description: 'Keeps the upload open for the next invocation.',
		name: 'pause',
		required: true,
		type: '(through: number) => Promise<UploadState>',
	},
	{
		description: 'Writes the tail and completes the upload.',
		name: 'close',
		required: true,
		type: '(through: number) => Promise<UploadState>',
	},
	{
		description: 'Drops the upload.',
		name: 'abort',
		required: true,
		type: '() => Promise<void>',
	},
	{
		description: 'Where the upload stands — what the job keeps.',
		name: 'state',
		required: true,
		type: '() => UploadState',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					FileReaderService & FileWriterService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The two halves the service loops over, for a job that needs its own
					loop. Both hold constant memory, whatever the file's size.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Reading a file</h2>
				<p className="text-muted-foreground">
					open fetches nothing; stream() does. Each row carries its errors and
					the byte offset right after it.
				</p>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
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
}`}
					filename="count-rows.ts"
					language="ts"
				/>
				<PropsTable props={readerOptions} />
				<PropsTable props={reader} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Writing a file</h2>
				<p className="text-muted-foreground">
					open creates the upload, or reopens resume. A new file starts with its
					head: BOM and header for CSV, [ for JSON.
				</p>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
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
}`}
					filename="write-totals.ts"
					language="ts"
				/>
				<PropsTable props={writerOptions} />
				<PropsTable props={writer} />
				<p className="text-muted-foreground text-sm">
					Parts are cut at row boundaries; every part but the last is at least 5
					MiB. A part without an ETag fails the write.
				</p>
			</div>
		</div>
	)
}
