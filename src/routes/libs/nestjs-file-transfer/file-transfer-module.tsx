import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-file-transfer/file-transfer-module',
)({
	component: Page,
})

const options = [
	{
		description: 'The handlers this app reads and writes.',
		name: 'formats',
		required: true,
		type: 'readonly FileFormatHandler[]',
	},
	{
		default: '500',
		description: "Rows per batch. A job's batchSize wins.",
		name: 'batchSize',
		required: false,
		type: 'number',
	},
	{
		default: '8 MiB',
		description: 'Bytes per uploaded part, at least 5 MiB.',
		name: 'partSize',
		required: false,
		type: 'number',
	},
	{
		default: '1 MiB',
		description: 'Ceiling of one row held in memory.',
		name: 'maxRowBytes',
		required: false,
		type: 'number',
	},
	{
		description: "Over the client's defaults, top-level key by key.",
		name: 'http',
		required: false,
		type: 'HttpClientOptions',
	},
]

const exportsList = [
	{
		description: 'Runs import, export and split jobs.',
		name: 'FileTransferService',
		required: false,
		type: 'injectable',
	},
	{
		description: 'Reads a file from a URL, row by row.',
		name: 'FileReaderService',
		required: false,
		type: 'injectable',
	},
	{
		description: 'Writes rows to a multipart upload.',
		name: 'FileWriterService',
		required: false,
		type: 'injectable',
	},
	{
		description: 'Name of the http client the module registers.',
		name: 'FILE_TRANSFER_HTTP_CLIENT',
		required: false,
		type: "'file_transfer'",
	},
	{
		description: 'S3 refuses a smaller part, except the last.',
		name: 'MIN_PART_SIZE',
		required: false,
		type: '5 MiB',
	},
	{
		description: 'Invocations in a row without a part before a fail.',
		name: 'MAX_STALLS',
		required: false,
		type: '3',
	},
]

const bootChecks = [
	'No format, or the same format registered twice',
	'A batchSize or maxRowBytes that is not a positive integer',
	'A partSize under 5 MiB',
	'The factory form without ConfigModule registered',
	"Another forFeature('file_transfer') in the same app",
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					FileTransferModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Registered once, in the worker's root. It is global: the three
					services are injectable anywhere after it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Register</h2>
				<CodeBlock
					code={`import { Module } from '@nestjs/common'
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
export class WorkerModule {}`}
					filename="worker.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Factory form</h2>
				<p className="text-muted-foreground">
					A function of ConfigService is the async form; there is no
					registerAsync. It needs ConfigModule, or the boot fails.
				</p>
				<CodeBlock
					code={`import { ConfigService } from '@turystack/nestjs-config'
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

export const fileTransfer = FileTransferModule.register(fileTransferOptions)`}
					filename="file-transfer.options.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Its own http client
				</h2>
				<p className="text-muted-foreground">
					The module registers the client file_transfer with
					HttpModule.forFeature, inside itself. http replaces its defaults
					section by section.
				</p>
				<CodeBlock
					code={`absoluteUrls   https only, private hosts blocked
retry          GET (until the headers) and PUT (a part is idempotent by number)
timeout        60 s per attempt (a part is 8 MiB)
idle timeout   nestjs-http's body default (30 s)`}
					filename="file_transfer client defaults"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Boot checks</h2>
				<ul className="space-y-2 text-muted-foreground">
					{bootChecks.map((check) => (
						<li
							className="flex items-start gap-2"
							key={check}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{check}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Exports</h2>
				<PropsTable props={exportsList} />
			</div>
		</div>
	)
}
