import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/resuming')({
	component: Page,
})

const importResult = [
	{
		description: 'Rows processed in this invocation.',
		name: 'total',
		required: true,
		type: 'number',
	},
	{
		description: 'Succeeded rows in this invocation.',
		name: 'succeeded',
		required: true,
		type: 'number',
	},
	{
		description: 'Failed rows in this invocation.',
		name: 'failed',
		required: true,
		type: 'number',
	},
	{
		description: 'false = stopped at the deadline.',
		name: 'completed',
		required: true,
		type: 'boolean',
	},
	{
		description: 'The next row number to process.',
		name: 'resume_from',
		required: false,
		type: 'number',
	},
	{
		description: 'CSV/JSONL: the byte offset where that row starts.',
		name: 'resume_offset',
		required: false,
		type: 'number',
	},
]

const uploadState = [
	{
		description: 'The object key the port created.',
		name: 'key',
		required: true,
		type: 'string',
	},
	{
		description: 'The open multipart upload.',
		name: 'upload_id',
		required: true,
		type: 'string',
	},
	{
		description: 'Uploaded parts with their ETags.',
		name: 'parts',
		required: true,
		type: '{ part_number, etag }[]',
	},
	{
		description: 'Bytes inside the uploaded parts.',
		name: 'size_bytes',
		required: true,
		type: 'number',
	},
	{
		description: 'Data rows inside the uploaded parts.',
		name: 'rows_written',
		required: true,
		type: 'number',
	},
	{
		description: 'Source row number of the last row uploaded.',
		name: 'last_row_number',
		required: true,
		type: 'number',
	},
	{
		description: 'The upload was completed.',
		name: 'completed',
		required: true,
		type: 'boolean',
	},
	{
		description: 'Invocations in a row without a part; 3 fails it.',
		name: 'stalls',
		required: true,
		type: 'number',
	},
]

const port = [
	{
		description: 'Opens the upload; the storage builds the key.',
		name: 'create',
		required: true,
		type: '({ content_type, file_name? }) => Promise<{ key, upload_id }>',
	},
	{
		description: 'Signs one part, just before its PUT.',
		name: 'signPart',
		required: true,
		type: '({ key, upload_id, part_number }) => Promise<{ url }>',
	},
	{
		description: 'Completes the upload with its parts.',
		name: 'complete',
		required: true,
		type: '({ key, upload_id, parts }) => Promise<{ size_bytes? }>',
	},
	{
		description: 'Drops the upload and its parts.',
		name: 'abort',
		required: true,
		type: '({ key, upload_id }) => Promise<void>',
	},
]

const importRules = [
	'CSV and JSONL resume with Range: bytes=<offset>-, always at a row boundary',
	'A CSV resume reads the header first, with a GET that stops right after it',
	'A source that ignores Range sends the whole file; the bytes before are dropped',
	'A number alone reads from the start and skips the rows before it — slower',
	'JSON cannot seek: it re-reads and skips; a byte_offset for JSON fails',
]

const exportRules = [
	'Only what reached the storage counts; a buffer under 5 MiB is dropped',
	'resume_from is then the row after the last uploaded; those rows run again',
	'Each part URL is signed just before its PUT, so none outlives the invocation',
	'A terminal failure aborts the upload; any other leaves it open for a retry',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Resuming across invocations
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A job outlives one invocation. It stops at a deadline, the job keeps
					the position, and the next invocation continues from it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The deadline</h2>
				<p className="text-muted-foreground">
					Checked between batches only: the batch in hand is applied and
					recorded, then the job returns completed: false.
				</p>
				<p className="text-muted-foreground">
					A 15-minute Lambda runs with a deadline of about 13, leaving the last
					batch two minutes to finish.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Import: resume_from and resume_offset
				</h2>
				<CodeBlock
					code={`import type { ImportJob, ImportResult, ResumePosition } from '@turystack/nestjs-file-transfer'

type ImportPosition = { resume_from: number | null; resume_offset: number | null }

// after an invocation: keep where it stopped on the job
export function positionOf(result: ImportResult): ImportPosition {
  return { resume_from: result.resume_from ?? null, resume_offset: result.resume_offset ?? null }
}

// the next invocation: read it back from the job
export function resumeOf(job: ImportPosition): ResumePosition | undefined {
  if (job.resume_from === null) return undefined
  return {
    row_number: job.resume_from,
    ...(job.resume_offset !== null && { byte_offset: job.resume_offset }),
  }
}

export function continueImport(transfer: ImportJob, job: ImportPosition) {
  transfer.resumeFrom(resumeOf(job)).deadline(Date.now() + 13 * 60_000)
}`}
					filename="import-position.ts"
					language="ts"
				/>
				<PropsTable props={importResult} />
				<ul className="space-y-2 text-muted-foreground">
					{importRules.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
				<p className="text-muted-foreground text-sm">
					A 416 at the file's exact size means the end was reached. Any other
					mismatch fails with FileRangeNotSupportedError.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Export: ExportResult.upload
				</h2>
				<p className="text-muted-foreground">
					The multipart upload stays open between invocations. ExportResult
					carries its UploadState; the job keeps it and passes it back.
				</p>
				<CodeBlock
					code={`import type { ExportJob, ExportResult, UploadState } from '@turystack/nestjs-file-transfer'

type ExportPosition = { result_upload: UploadState | null }

// after an invocation
export function keep(job: ExportPosition, result: ExportResult) {
  job.result_upload = result.upload // completed: false → ask for the next invocation
}

// the next invocation
export function continueExport(transfer: ExportJob, job: ExportPosition) {
  transfer.resumeFrom(job.result_upload ?? undefined).deadline(Date.now() + 13 * 60_000)
}`}
					filename="export-position.ts"
					language="ts"
				/>
				<PropsTable props={uploadState} />
				<ul className="space-y-2 text-muted-foreground">
					{exportRules.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
				<p className="text-muted-foreground text-sm">
					Three invocations in a row without a part fail the export with
					FileExportStalledError instead of looping forever.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ObjectUploadPort</h2>
				<p className="text-muted-foreground">
					The export's destination is a port, not the storage. The app binds it
					to nestjs-storage's four multipart calls, per job.
				</p>
				<PropsTable props={port} />
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import type { ObjectUploadPort, UploadedPart } from '@turystack/nestjs-file-transfer'
import { StorageService } from '@turystack/nestjs-storage'

type CreateInput = Parameters<ObjectUploadPort['create']>[0]
type PartInput = Parameters<ObjectUploadPort['signPart']>[0]
type CompleteInput = Parameters<ObjectUploadPort['complete']>[0]
type AbortInput = Parameters<ObjectUploadPort['abort']>[0]

type ExportJobRef = { organization_id: string; data_transfer_job_id: string }

@Injectable()
export class StorageObjectUploads {
  constructor(private readonly storageService: StorageService) {}

  for(job: ExportJobRef): ObjectUploadPort {
    return new JobObjectUpload(this.storageService, 'DATA_TRANSFER_RESULT', job)
  }
}

class JobObjectUpload implements ObjectUploadPort {
  constructor(
    private readonly storageService: StorageService,
    private readonly context: string,
    private readonly job: ExportJobRef,
  ) {}

  // every call carries the targets: the storage refuses a key built for others
  private get targets() {
    return { targetId: this.job.organization_id, secondaryTargetId: this.job.data_transfer_job_id }
  }

  async create({ content_type, file_name }: CreateInput) {
    const { key, uploadId } = await this.storageService.createMultipartUpload({
      context: this.context,
      contentType: content_type,
      fileName: file_name ?? 'export',
      ...this.targets,
    })
    return { key, upload_id: uploadId }
  }

  signPart({ key, upload_id, part_number }: PartInput) {
    return this.storageService.signUploadPart({
      context: this.context,
      key,
      uploadId: upload_id,
      partNumber: part_number,
      ...this.targets,
    })
  }

  async complete({ key, upload_id, parts }: CompleteInput) {
    const { sizeBytes } = await this.storageService.completeMultipartUpload({
      context: this.context,
      key,
      uploadId: upload_id,
      parts: parts.map(toStoragePart),
      ...this.targets,
    })
    return { size_bytes: sizeBytes }
  }

  abort({ key, upload_id }: AbortInput) {
    return this.storageService.abortMultipartUpload({
      context: this.context,
      key,
      uploadId: upload_id,
      ...this.targets,
    })
  }
}

function toStoragePart(part: UploadedPart) {
  return { partNumber: part.part_number, etag: part.etag }
}`}
					filename="job-object-upload.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					With typed storage contexts, narrow content_type to the context's
					allowed types before create, and refuse any other.
				</p>
			</div>
		</div>
	)
}
