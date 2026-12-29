import{j as e}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Testing"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The doubles a worker's tests need: a local S3 multipart, a trail in memory and http options that reach them."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import {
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

LOCAL_HTTP_OPTIONS: HttpClientOptions         // http and loopback allowed`,filename:"testing.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { Test } from '@nestjs/testing'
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

await storage.close()`,filename:"export.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"complete applies S3's rules: parts sorted, ETags matched, every part but the last at least 5 MiB."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"keepBytes: false keeps sizes only, for a file of hundreds of MB."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Silencing the client's logs"}),e.jsx("p",{className:"text-muted-foreground",children:"Override the lib's client with nestjs-http's testing client, letting the real network through for the local servers."}),e.jsx(t,{code:`import { Test } from '@nestjs/testing'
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
  .compile()`,filename:"quiet.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A resumed read needs a server that honours Range. MockAgent answers in one piece, so use a real socket."})]})]})}export{i as component};
