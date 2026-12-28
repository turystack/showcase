import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-storage/multipart')({
	component: Page,
})

const methods = [
	{
		description: 'Starts the upload at the final key; store both ids.',
		name: 'createMultipartUpload',
		required: true,
		type: '(CreateMultipartUploadInput<C>) => Promise<CreateMultipartUploadOutput>',
	},
	{
		description: 'Presigned UploadPart URL for one part.',
		name: 'signUploadPart',
		required: true,
		type: '(SignUploadPartInput<C>) => Promise<SignUploadPartOutput>',
	},
	{
		description: 'Checks the ceiling, sorts, assembles; safe to repeat.',
		name: 'completeMultipartUpload',
		required: true,
		type: '(CompleteMultipartUploadInput<C>) => Promise<CompleteMultipartUploadOutput>',
	},
	{
		description: 'Drops the upload and its parts; idempotent.',
		name: 'abortMultipartUpload',
		required: true,
		type: '(AbortMultipartUploadInput<C>) => Promise<void>',
	},
]

const inputProblems = [
	{
		description: 'A part number outside 1–10,000.',
		name: 'part_number_out_of_range',
		required: false,
		type: 'StorageMultipartInputInvalidError',
	},
	{
		description: 'A part URL TTL outside 1–3,600 s.',
		name: 'expires_in_out_of_range',
		required: false,
		type: 'StorageMultipartInputInvalidError',
	},
	{
		description: 'complete got an empty part list.',
		name: 'parts_empty',
		required: false,
		type: 'StorageMultipartInputInvalidError',
	},
	{
		description: 'A part number listed twice.',
		name: 'parts_duplicated',
		required: false,
		type: 'StorageMultipartInputInvalidError',
	},
	{
		description: 'buildFinalKey does not build this key for the targets.',
		name: 'key_outside_context',
		required: false,
		type: 'StorageMultipartInputInvalidError',
	},
]

const rejections = [
	{
		description: 'A part but the last is under 5 MiB (EntityTooSmall).',
		name: 'part_too_small',
		required: false,
		type: 'StorageMultipartRejectedError',
	},
	{
		description: 'A part not uploaded, or its etag differs (InvalidPart).',
		name: 'part_not_found',
		required: false,
		type: 'StorageMultipartRejectedError',
	},
	{
		description: 'Parts reached S3 out of order (InvalidPartOrder).',
		name: 'part_order_invalid',
		required: false,
		type: 'StorageMultipartRejectedError',
	},
	{
		description: 'The upload is gone and no matching object is there.',
		name: 'upload_not_found',
		required: false,
		type: 'StorageMultipartRejectedError',
	},
	{
		description: 'S3 started an upload but returned no id.',
		name: 'upload_id_missing',
		required: false,
		type: 'StorageMultipartRejectedError',
	},
	{
		description: 'S3 reported no size for a part or the object.',
		name: 'size_unknown',
		required: false,
		type: 'StorageMultipartRejectedError',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Multipart uploads
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A server-produced file of GBs, in parts. The lib only signs and moves
					metadata; the bytes go to presigned URLs.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Methods</h2>
				<PropsTable props={methods} />
				<p className="text-muted-foreground text-sm">
					No route: key and uploadId live on the job row, never in a request.
					The adapter's listParts has no passthrough.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The flow</h2>
				<CodeBlock
					code={`import type { MultipartUploadPart } from '@turystack/nestjs-storage'

const context = 'DATA_TRANSFER_RESULT_ORDERS'
const targets = { targetId: job.organization_id, secondaryTargetId: job.data_transfer_job_id }

// 1. create: content type checked, key built by buildFinalKey, name kept
const { key, uploadId } = await this.storageService.createMultipartUpload({
  context,
  contentType: 'text/csv',
  fileName: \`orders-\${job.data_transfer_job_id}.csv\`,
  ...targets,
})
await this.job.updateById(job.data_transfer_job_id, { result_storage_key: key, result_upload_id: uploadId })

try {
  const parts: MultipartUploadPart[] = []
  for (const [index, chunk] of chunks.entries()) {
    // 2. sign one part (1..10,000; TTL 900 s by default, 3,600 s at most)
    const { url } = await this.storageService.signUploadPart({ context, key, uploadId, partNumber: index + 1, ...targets })
    // 3. PUT the bytes with nestjs-http; the ETag header is the part's etag
    const response = await this.httpClient.put(url, { body: chunk })
    const etag = response.headers.get('etag')
    if (!etag) throw new Error(\`part \${index + 1} answered without an ETag\`)
    parts.push({ partNumber: index + 1, etag })
  }
  // 4. complete: ceiling checked on the parts, parts sorted, size read back
  const { sizeBytes } = await this.storageService.completeMultipartUpload({ context, key, uploadId, parts, ...targets })
} catch (error) {
  // 4'. abort: drops every part sent; safe to call again
  await this.storageService.abortMultipartUpload({ context, key, uploadId, ...targets })
  throw error
}`}
					filename="export-orders.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Each call after create takes the same targets and refuses a key the
					context does not build from them.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Shapes</h2>
				<CodeBlock
					code={`type CreateMultipartUploadOutput = { key: string; uploadId: string; fileName: string }
type SignUploadPartOutput = { url: string; expiresIn: number }
type MultipartUploadPart = { partNumber: number; etag: string } // etag as sent, quotes included
type CompleteMultipartUploadOutput = {
  key: string
  sizeBytes: number // read back after assembly
  etag?: string     // the multipart etag: "<hash>-<parts>"
}`}
					filename="storage.types.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The ceiling, checked twice
				</h2>
				<p className="text-muted-foreground">
					Before: ListParts sums the given parts' sizes. Above maxSizeBytes the
					upload is aborted and the object never exists.
				</p>
				<p className="text-muted-foreground">
					After, as a net: the assembled size is read back. Above the ceiling
					the object is deleted. Both throw StorageObjectTooLargeError.
				</p>
				<p className="text-muted-foreground text-sm">
					Exactly at the ceiling passes.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">S3's rules</h2>
				<CodeBlock
					code={`part size     every part but the last ≥ 5 MiB, any part ≤ 5 GiB
              checked by S3 at completion, not at the PUT
part numbers  1 to 10,000
part URL TTL  900 s by default, 3,600 s at most: sign just before the PUT
order         any; complete sorts them ascending
ETag          a browser PUT reads it only if the bucket's CORS exposes it`}
					filename="rules"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Complete and abort are safe to repeat
				</h2>
				<p className="text-muted-foreground">
					A retried complete whose first answer was lost finds the object with a
					multipart etag of as many parts, and returns it.
				</p>
				<p className="text-muted-foreground text-sm">
					Abort on an upload already aborted, completed or never started
					resolves without error.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Two errors, two reactions
				</h2>
				<p className="text-muted-foreground">
					Input invalid is a bug in the caller: do not retry. Rejected means S3
					refused the upload: abort and write the file again.
				</p>
				<CodeBlock
					code={`storage.multipart_input_invalid   500  StorageMultipartInputInvalidError
                                       problem: StorageMultipartInputProblem
storage.multipart_rejected        500  StorageMultipartRejectedError
                                       problem: StorageMultipartRejection, context?`}
					filename="codes"
					language="bash"
				/>
				<PropsTable props={inputProblems} />
				<PropsTable props={rejections} />
				<p className="text-muted-foreground text-sm">
					Any other error, such as throttling or network, passes through
					untouched.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Orphan parts cost money
				</h2>
				<p className="text-muted-foreground">
					Whoever creates the upload must complete or abort it. As a backstop,
					give the bucket a lifecycle rule; the lib does not set it.
				</p>
				<CodeBlock
					code={`{
  "Rules": [
    {
      "ID": "abort-incomplete-multipart-uploads",
      "Status": "Enabled",
      "Filter": {},
      "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 1 }
    }
  ]
}`}
					filename="lifecycle.json"
					language="json"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The part URL signs only host
				</h2>
				<p className="text-muted-foreground">
					The S3 client uses checksums WHEN_REQUIRED. The SDK default would sign
					an empty-body checksum and S3 would refuse every part.
				</p>
				<p className="text-muted-foreground text-sm">
					PutObject keeps its integrity check, and a download URL also accepts a
					Range header.
				</p>
			</div>
		</div>
	)
}
