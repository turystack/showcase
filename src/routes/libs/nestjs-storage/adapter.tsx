import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-storage/adapter')({
	component: Page,
})

const tokens = [
	{
		description: 'The StorageAdapter in use; bind a provider here.',
		name: 'STORAGE_ADAPTER',
		required: false,
		type: 'symbol',
	},
	{
		description: 'The S3Client the aws-s3 adapter is built on.',
		name: 'STORAGE_ADAPTER_AWS_S3',
		required: false,
		type: 'symbol',
	},
	{
		description: 'The resolved StorageModuleOptions.',
		name: 'STORAGE_OPTIONS',
		required: false,
		type: 'symbol',
	},
	{
		description: 'The context catalogue passed to register.',
		name: 'STORAGE_CONTEXTS',
		required: false,
		type: 'symbol',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Adapter
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Storage sits behind StorageAdapter. aws-s3 is built in; another
					provider implements it and binds to STORAGE_ADAPTER.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">StorageAdapter</h2>
				<CodeBlock
					code={`import type { StorageAdapter } from '@turystack/nestjs-storage'

interface StorageAdapter {
  createPresignedPost(input: CreatePresignedPostInput): Promise<CreatePresignedPostOutput>
  getPresignedDownloadUrl(input: GetPresignedDownloadUrlInput): Promise<string>
  getObject(bucket: string, key: string): Promise<GetObjectOutput>
  headObject(bucket: string, key: string): Promise<HeadObjectOutput>
  // ranged GET: fewer bytes at the end of the object, none past it
  readObjectRange(input: AdapterReadObjectRangeInput): Promise<Uint8Array>
  copyObject(bucket: string, sourceKey: string, destinationKey: string): Promise<void>
  putObject(input: PutObjectInput): Promise<void>
  deleteObject(bucket: string, key: string): Promise<void>

  // multipart: metadata only, no bytes pass through
  createMultipartUpload(
    input: AdapterCreateMultipartUploadInput,
  ): Promise<AdapterCreateMultipartUploadOutput>
  signUploadPart(input: AdapterSignUploadPartInput): Promise<AdapterSignUploadPartOutput>
  // every page: { parts: AdapterUploadedPart[] }
  listParts(input: AdapterListPartsInput): Promise<AdapterListPartsOutput>
  completeMultipartUpload(
    input: AdapterCompleteMultipartUploadInput,
  ): Promise<AdapterCompleteMultipartUploadOutput>
  // an upload already gone is not an error
  abortMultipartUpload(input: AdapterAbortMultipartUploadInput): Promise<void>
}`}
					filename="storage.adapter.interface.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A multipart refusal is a StorageMultipartRejectedError; any other
					error passes through.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">aws-s3</h2>
				<p className="text-muted-foreground">
					Presigned POST, GET and UploadPart, plus the multipart calls and
					ListParts. The client uses checksums WHEN_REQUIRED.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Tokens</h2>
				<PropsTable props={tokens} />
				<CodeBlock
					code={`import { STORAGE_ADAPTER } from '@turystack/nestjs-storage'

const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
  .overrideProvider(STORAGE_ADAPTER)
  .useValue(fakeAdapter) // an StorageAdapter
  .compile()`}
					filename="storage.test.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
