import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-file-transfer/testing')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The doubles a worker's tests need: a local S3 multipart, a trail in
					memory and http options that reach them.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import {
  createMemoryTrail,
  LOCAL_HTTP_OPTIONS,
  startObjectUploadServer,
} from '@turystack/nestjs-file-transfer/testing'

startObjectUploadServer(options?: { keepBytes?: boolean }): Promise<{
  port: ObjectUploadPort                     // signPart gives a URL on 127.0.0.1
  uploads: Map<string, FakeUpload>           // by upload_id
  objects: Map<string, { bytes?; size }>     // completed, by key
  url: string
  close(): Promise<void>
}>

createMemoryTrail<T>(): {
  sink: TrailSink<T>                          // upserts by row_number
  records: Map<number, RowResult<T>>          // the last write wins
  writes: number[]                            // each batch's size
}

LOCAL_HTTP_OPTIONS: HttpClientOptions         // http and loopback allowed`}
					filename="testing.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Test } from '@nestjs/testing'
import { FileTransferModule, FileTransferService } from '@turystack/nestjs-file-transfer'
import { csvFormat } from '@turystack/nestjs-file-transfer/csv'
import {
  createMemoryTrail,
  LOCAL_HTTP_OPTIONS,
  startObjectUploadServer,
} from '@turystack/nestjs-file-transfer/testing'

type ContactRow = { name: string; email: string }

const storage = await startObjectUploadServer() // a local S3 multipart
const trail = createMemoryTrail<ContactRow>()

const moduleRef = await Test.createTestingModule({
  imports: [FileTransferModule.register({ formats: [csvFormat()], http: LOCAL_HTTP_OPTIONS })],
}).compile()

const fileTransfer = moduleRef.get(FileTransferService)
// … run an export to storage.port with trail.sink, then:
// storage.objects — the file; trail.records — every row; trail.writes — batches

await storage.close()`}
					filename="export.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					complete applies S3's rules: parts sorted, ETags matched, every part
					but the last at least 5 MiB.
				</p>
				<p className="text-muted-foreground text-sm">
					keepBytes: false keeps sizes only, for a file of hundreds of MB.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Silencing the client's logs
				</h2>
				<p className="text-muted-foreground">
					Override the lib's client with nestjs-http's testing client, letting
					the real network through for the local servers.
				</p>
				<CodeBlock
					code={`import { Test } from '@nestjs/testing'
import {
  FILE_TRANSFER_HTTP_CLIENT,
  FileTransferModule,
} from '@turystack/nestjs-file-transfer'
import { csvFormat } from '@turystack/nestjs-file-transfer/csv'
import { LOCAL_HTTP_OPTIONS } from '@turystack/nestjs-file-transfer/testing'
import { getHttpClientToken } from '@turystack/nestjs-http'
import { createHttpTestingModule } from '@turystack/nestjs-http/testing'

const http = createHttpTestingModule({ file_transfer: { ...LOCAL_HTTP_OPTIONS } })
http.agent.enableNetConnect()

const moduleRef = await Test.createTestingModule({
  imports: [FileTransferModule.register({ formats: [csvFormat()], http: LOCAL_HTTP_OPTIONS })],
})
  .overrideProvider(getHttpClientToken(FILE_TRANSFER_HTTP_CLIENT))
  .useValue(http.client(FILE_TRANSFER_HTTP_CLIENT))
  .compile()`}
					filename="quiet.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A resumed read needs a server that honours Range. MockAgent answers in
					one piece, so use a real socket.
				</p>
			</div>
		</div>
	)
}
