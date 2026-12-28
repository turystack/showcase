import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/splitting')({
	component: Page,
})

const splitJob = [
	{
		description: 'The file to cut.',
		name: 'fromUrl',
		required: true,
		type: '(url: string, options: UrlSourceOptions) => this',
	},
	{
		description: 'Rows per chunk.',
		name: 'rows',
		required: true,
		type: '(count: number) => this',
	},
	{
		description: 'Where each chunk goes: one upload per chunk.',
		name: 'toUpload',
		required: true,
		type: '(target: ObjectUploadPort, options?: SplitTargetOptions) => this',
	},
	{
		description: 'Fails the read with FileTooLargeError above it.',
		name: 'maxFileSize',
		required: false,
		type: '(bytes: number) => this',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Splitting
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					FileTransferService.split runs a SplitJob: it cuts one file into
					chunks, each written to its own upload.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="text-muted-foreground">
					For a fan-out: the file is cut into chunks, each imported by its own
					invocation with rowOffset, keeping the original row numbers.
				</p>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import {
  FileTransferService,
  type ObjectUploadPort,
  type SplitJob,
  type SplitResult,
} from '@turystack/nestjs-file-transfer'

@Injectable()
export class SplitContacts {
  constructor(private readonly fileTransferService: FileTransferService) {}

  run(url: string, upload: ObjectUploadPort): Promise<SplitResult> {
    return this.fileTransferService.split(this.configure.bind(this, url, upload))
  }

  private configure(url: string, upload: ObjectUploadPort, split: SplitJob) {
    split
      .fromUrl(url, { format: 'csv' })
      .rows(100_000)
      .toUpload(upload, { file_name: chunkName })
  }
}

function chunkName(index: number): string {
  return \`chunk-\${index}.csv\`
}

// SplitResult = { chunks: { key, row_offset, rows, size_bytes }[]; total }
// each chunk: fileTransfer.import(job => job.fromUrl(…).rowOffset(chunk.row_offset)…)`}
					filename="split-contacts.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							CSV and JSONL chunks are the original bytes; a CSV chunk keeps the
							BOM and header
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A JSON chunk is an array of the original elements, re-serialized
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							No deadline, no resume: a failure aborts the chunk in hand and
							rethrows
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">SplitJob</h2>
				<PropsTable props={splitJob} />
			</div>
		</div>
	)
}
