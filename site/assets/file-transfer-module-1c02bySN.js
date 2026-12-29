import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import{P as r}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const i=[{description:"The handlers this app reads and writes.",name:"formats",required:!0,type:"readonly FileFormatHandler[]"},{default:"500",description:"Rows per batch. A job's batchSize wins.",name:"batchSize",required:!1,type:"number"},{default:"8 MiB",description:"Bytes per uploaded part, at least 5 MiB.",name:"partSize",required:!1,type:"number"},{default:"1 MiB",description:"Ceiling of one row held in memory.",name:"maxRowBytes",required:!1,type:"number"},{description:"Over the client's defaults, top-level key by key.",name:"http",required:!1,type:"HttpClientOptions"}],a=[{description:"Runs import, export and split jobs.",name:"FileTransferService",required:!1,type:"injectable"},{description:"Reads a file from a URL, row by row.",name:"FileReaderService",required:!1,type:"injectable"},{description:"Writes rows to a multipart upload.",name:"FileWriterService",required:!1,type:"injectable"},{description:"Name of the http client the module registers.",name:"FILE_TRANSFER_HTTP_CLIENT",required:!1,type:"'file_transfer'"},{description:"S3 refuses a smaller part, except the last.",name:"MIN_PART_SIZE",required:!1,type:"5 MiB"},{description:"Invocations in a row without a part before a fail.",name:"MAX_STALLS",required:!1,type:"3"}],o=["No format, or the same format registered twice","A batchSize or maxRowBytes that is not a positive integer","A partSize under 5 MiB","The factory form without ConfigModule registered","Another forFeature('file_transfer') in the same app"];function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"FileTransferModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registered once, in the worker's root. It is global: the three services are injectable anywhere after it."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Register"}),e.jsx(t,{code:`import { Module } from '@nestjs/common'
import { FileTransferModule } from '@turystack/nestjs-file-transfer'
import { csvFormat } from '@turystack/nestjs-file-transfer/csv'
import { jsonFormat } from '@turystack/nestjs-file-transfer/json'
import { jsonlFormat } from '@turystack/nestjs-file-transfer/jsonl'

@Module({
  imports: [
    FileTransferModule.register({
      formats: [csvFormat(), jsonlFormat(), jsonFormat()],
      batchSize: 500, // default; a job's batchSize wins
    }),
  ],
})
export class WorkerModule {}`,filename:"worker.module.ts",language:"ts"}),e.jsx(r,{props:i})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Factory form"}),e.jsx("p",{className:"text-muted-foreground",children:"A function of ConfigService is the async form; there is no registerAsync. It needs ConfigModule, or the boot fails."}),e.jsx(t,{code:`import { ConfigService } from '@turystack/nestjs-config'
import {
  FileTransferModule,
  type FileTransferModuleOptions,
} from '@turystack/nestjs-file-transfer'
import { csvFormat } from '@turystack/nestjs-file-transfer/csv'
import { jsonlFormat } from '@turystack/nestjs-file-transfer/jsonl'

function fileTransferOptions(config: ConfigService): FileTransferModuleOptions {
  return {
    formats: [csvFormat(), jsonlFormat()],
    http: { timeout: Number(config.get('FILE_TRANSFER_TIMEOUT_MILLISECONDS')) },
  }
}

export const fileTransfer = FileTransferModule.register(fileTransferOptions)`,filename:"file-transfer.options.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Its own http client"}),e.jsx("p",{className:"text-muted-foreground",children:"The module registers the client file_transfer with HttpModule.forFeature, inside itself. http replaces its defaults section by section."}),e.jsx(t,{code:`absoluteUrls   https only, private hosts blocked
retry          GET (until the headers) and PUT (a part is idempotent by number)
timeout        60 s per attempt (a part is 8 MiB)
idle timeout   nestjs-http's body default (30 s)`,filename:"file_transfer client defaults",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Boot checks"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:o.map(s=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:s})]},s))})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Exports"}),e.jsx(r,{props:a})]})]})}export{m as component};
