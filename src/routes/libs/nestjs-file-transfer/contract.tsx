import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-file-transfer/contract')({
	component: Page,
})

const closedSets = [
	{
		description: 'The formats a job reads or writes.',
		name: 'dataTransferFormatSchema',
		required: false,
		type: "'csv' | 'json' | 'jsonl'",
	},
	{
		description: 'Where a whole job stands.',
		name: 'dataTransferJobStatusSchema',
		required: false,
		type: "'queued' | 'running' | 'succeeded' | 'failed'",
	},
	{
		description: 'Where one row stands.',
		name: 'dataTransferRecordStatusSchema',
		required: false,
		type: "'pending' | 'succeeded' | 'failed'",
	},
	{
		description: 'Why a whole job failed.',
		name: 'dataTransferFailureCodeSchema',
		required: false,
		type: "'file_too_large' | 'processing_error'",
	},
	{
		description: 'column null = the whole row. A code, never a message.',
		name: 'dataTransferRowErrorSchema',
		required: false,
		type: '{ column: string | null; code: string }',
	},
	{
		description: 'One value of row_values.',
		name: 'dataTransferCellSchema',
		required: false,
		type: 'string | number | boolean | null',
	},
	{
		description: "The browser's preview of the first 64 KB.",
		name: 'dataTransferPreviewSchema',
		required: false,
		type: '{ headers, rows, delimiter?, encoding }',
	},
]

const places = [
	'nestjs-file-transfer — the Zod schemas above, and the types inferred from them',
	'modeling — data_transfer_job and data_transfer_record, same columns and sets',
	'react-ui — DataTransferImport, DataTransferExport and the records list',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Data-transfer contract
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One contract in snake_case, shared by the model, this lib and
					react-ui. A record the worker writes reaches the screen untouched.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Closed sets</h2>
				<p className="text-muted-foreground">
					Each set is a Zod schema exported beside its type, so a route can
					validate with the same set the worker writes.
				</p>
				<PropsTable props={closedSets} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The record</h2>
				<CodeBlock
					code={`type DataTransferRecord<T> = {
  row_number: number // 1 = the first row under the header
  row_values: Partial<Record<keyof T & string, DataTransferCell>>
  status: DataTransferRecordStatus
  errors: DataTransferRowError[] // [] unless failed
}

// a transformed row: never pending; data lives only in the lib
type RowResult<T> = Omit<DataTransferRecord<T>, 'status'> &
  ({ status: 'succeeded'; data: T } | { status: 'failed'; data: null })`}
					filename="file-transfer.types.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Import row_values are the row as received; export row_values are the
					cells as written, formulas defused.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Row errors and failure_code
				</h2>
				<p className="text-muted-foreground">
					A row fails with codes; the frontend translates them. A job fails with
					one failure_code, from failureCodeOf(error).
				</p>
				<CodeBlock
					code={`import {
  dataTransferRowErrorSchema,
  type DataTransferFailureCode,
  failureCodeOf,
} from '@turystack/nestjs-file-transfer'

const error = dataTransferRowErrorSchema.parse({ column: 'email', code: 'invalid_email' })

export function failureOf(cause: unknown): DataTransferFailureCode {
  return failureCodeOf(cause) // 'file_too_large' for FileTooLargeError, else 'processing_error'
}

export const wholeRow = { ...error, column: null } // column: null = the whole row`}
					filename="row-errors.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One contract, three places
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					{places.map((place) => (
						<li
							className="flex items-start gap-2"
							key={place}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{place}</span>
						</li>
					))}
				</ul>
				<p className="text-muted-foreground">
					They cannot import each other. A repo script reads each closed set
					from its source and fails on any value missing in one place.
				</p>
				<CodeBlock
					code="node scripts/check-data-transfer-contract.mjs"
					filename="repo root"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Counters</h2>
				<p className="text-muted-foreground">
					A result's counters cover one invocation; rows rerun after a stop
					count again. The job's counts come from its records.
				</p>
			</div>
		</div>
	)
}
