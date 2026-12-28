import { createFileRoute, Link } from '@tanstack/react-router'
import { useDataOutcome } from '@turystack/react-hooks'
import type {
	DataTransferImportRequest,
	DataTransferJobAccepted,
	DataTransferJobProgress,
	DataTransferRecord,
	DataTransferRowError,
	DataTransferSurface,
} from '@turystack/react-ui'
import { Button, DataTransferImport, EmptyState } from '@turystack/react-ui'
import { FileUp } from 'lucide-react'
import type { ReactElement } from 'react'
import { useEffect, useState, useSyncExternalStore } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'
import {
	readStoredRows,
	uploadToFakeStorage,
} from '@/data/react-ui-file-transfer'

const importProps = [
	{
		description: 'Columns a row can hold; required ones block mapping.',
		name: 'columns',
		required: true,
		type: 'DataTransferColumn<T>[]',
	},
	{
		description: 'Puts the file in storage; answers its key.',
		name: 'onUpload',
		required: true,
		type: '(file: File) => Promise<{ storage_key: string }>',
	},
	{
		description: 'Opens the job from key, mapping and format.',
		name: 'onImport',
		required: true,
		type: '(request: DataTransferImportRequest<T>) => Promise<DataTransferJobAccepted>',
	},
	{
		description: 'Router link to the import’s own page.',
		name: 'resultLink',
		required: true,
		type: '(job: DataTransferJobAccepted) => React.ReactNode',
	},
	{
		description: 'Result step content, usually Records over the job.',
		name: 'result',
		type: '(job: DataTransferJobAccepted) => React.ReactNode',
	},
	{
		default: '["csv", "json", "jsonl"]',
		description: 'Formats the picker takes, by extension.',
		name: 'formats',
		type: 'DataTransferFormat[]',
	},
	{
		description: 'Bytes; a bigger file is refused before upload.',
		name: 'maxFileSize',
		type: 'number',
	},
	{
		description: 'Warns on the preview rows; the worker decides.',
		name: 'schema',
		type: 'StandardSchema<T>',
	},
	{
		default: '"template.csv"',
		description: 'What the CSV template downloads as.',
		name: 'templateFileName',
		type: 'string',
	},
	{
		description: 'What is being imported; titles the surface.',
		name: 'entity',
		type: '{ plural: string; singular?: string }',
	},
	{
		default: '"sheet"',
		description: 'Where the four steps are shown.',
		name: 'surface',
		type: '"modal" | "sheet"',
	},
	{
		default: '"md"',
		description: 'Surface width, in the Modal and Sheet scale.',
		name: 'size',
		type: '"sm" | "md" | "lg" | "xl"',
	},
	{
		description: 'Overrides what the entity would have said.',
		name: 'title',
		type: 'string',
	},
	{
		description: 'Overrides what the entity would have said.',
		name: 'description',
		type: 'string',
	},
	{
		description: 'What opens it. Its own onClick still fires.',
		name: 'trigger',
		type: 'React.ReactElement',
	},
	{
		description: 'Controlled visibility.',
		name: 'open',
		type: 'boolean',
	},
	{
		description: 'Uncontrolled initial visibility.',
		name: 'defaultOpen',
		type: 'boolean',
	},
	{
		description: 'Fires when it opens or closes.',
		name: 'onOpenChange',
		type: '(open: boolean) => void',
	},
]

const recordsProps = [
	{
		description: 'Columns to show and their labels.',
		name: 'columns',
		required: true,
		type: 'DataTransferColumn<T>[]',
	},
	{
		description: 'The page shown, as a DataOutcome from the query.',
		name: 'outcome',
		required: true,
		type: 'DataOutcome<DataTransferRecord<T>[]>',
	},
	{
		description: 'Required pagination; the list never loads whole.',
		name: 'pagination',
		required: true,
		type: 'PaginationProps',
	},
	{
		description: 'Heads the list with job status and counts.',
		name: 'job',
		type: 'DataTransferJobProgress',
	},
	{
		description: 'Words for the product’s own error codes.',
		name: 'rowErrorLabel',
		type: '(error: DataTransferRowError) => string | undefined',
	},
]

const recordShape = [
	{
		description: 'The file’s row; 1 is the first under the header.',
		name: 'row_number',
		required: true,
		type: 'number',
	},
	{
		description: 'What the row held, keyed by column.',
		name: 'row_values',
		required: true,
		type: 'Partial<Record<keyof T, DataTransferCell>>',
	},
	{
		description: 'Row status; the job has its own.',
		name: 'status',
		required: true,
		type: '"pending" | "succeeded" | "failed"',
	},
	{
		description: 'Codes, never messages; [] unless failed.',
		name: 'errors',
		required: true,
		type: '{ column: string | null; code: string }[]',
	},
]

const usageCode = `import { Link } from '@tanstack/react-router'
import { useDataOutcome } from '@turystack/react-hooks'

import { useState } from 'react'
import { useTranslations } from 'use-intl'
import { Button, DataTransferImport } from '@turystack/react-ui'

import {
  createBookingSchema,
  uploadToStorage,                   // presigned POST → { storage_key }
  useImportJob,
  useImportRecords,
  useStartImport,
} from '@/~sdk/bookings'

const startImport = useStartImport()   // inside the screen's component

<DataTransferImport
  columns={columns}
  entity={{ plural: 'bookings' }}
  maxFileSize={50_000_000}           // the resource's max_file_size
  onUpload={uploadToStorage}
  onImport={(request) =>             // { storage_key, mapping, format }
    startImport.mutateAsync({ resource: 'booking', ...request })
  }
  result={(job) => <ImportRecords id={job.data_transfer_job_id} />}
  resultLink={(job) => (
    <Link params={{ jobId: job.data_transfer_job_id }} to="/imports/$jobId">
      Open the import
    </Link>
  )}
  schema={createBookingSchema}      // warns on the preview rows only
  trigger={<Button>Import</Button>}
/>

// The same component on the Result step and on /imports/$jobId
function ImportRecords({ id }: { id: string }) {
  const t = useTranslations('bookings')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(20)
  // Polls while the worker runs: status and counts, then the records page.
  const job = useImportJob(id, {
    refetchInterval: (query) =>
      query.state.data?.status === 'queued' ||
      query.state.data?.status === 'running'
        ? 2000
        : false,
  })
  const query = useImportRecords({ id, page, perPage })
  const outcome = useDataOutcome({
    // A poll is not a refresh the reader asked for: only a page change is.
    query: { ...query, isFetching: query.isPlaceholderData },
    select: (answer) => answer.records,
  })

  return (
    <DataTransferImport.Records
      columns={columns}
      job={job.data}
      outcome={outcome}
      pagination={{
        mode: 'offset',
        onPageChange: setPage,
        onRowsPerPageChange: (next) => {
          setPerPage(next)
          setPage(1)
        },
        page,
        rowsPerPage: perPage,
        total: query.data?.total ?? 0,
      }}
      // The resource's own codes; the lib's read through the labels.
      rowErrorLabel={(error) =>
        error.code === 'booking_code_taken' ? t('booking_code_taken') : undefined
      }
    />
  )
}`

type Booking = {
	code: string
	guest: string
	price: number
}

const COLUMNS = [
	{
		example: 'TRY-1041',
		key: 'code' as const,
		label: 'Code',
		required: true,
	},
	{
		example: 'Ada Lovelace',
		key: 'guest' as const,
		label: 'Guest',
		required: true,
	},
	{
		example: '128000',
		hint: 'In cents, the way CurrencyInput reads it',
		key: 'price' as const,
		label: 'Price',
	},
]

/**
 * Twelve bookings, four of which the worker fails: one code the API already
 * holds, one code that appears twice in the file, a price that is not a
 * number, and a guest left blank. Enough lines for the records to span three
 * pages.
 */
const SAMPLE_CSV = [
	'Code;Guest;Price',
	'TRY-1041;Ada Lovelace;128000',
	'TRY-1042;Grace Hopper;94000',
	'TRY-1001;Alan Turing;210000',
	'TRY-1043;Katherine Johnson;76000',
	'TRY-1044;Margaret Hamilton;"R$ 1.320,00"',
	'TRY-1045;;132000',
	'TRY-1046;Radia Perlman;88000',
	'TRY-1042;Barbara Liskov;99000',
	'TRY-1047;Frances Allen;154000',
	'TRY-1048;Edsger Dijkstra;67000',
	'TRY-1049;Donald Knuth;112000',
	'TRY-1050;Leslie Lamport;143000',
].join('\n')

const SAMPLE_HREF = `data:text/csv;charset=utf-8,${encodeURIComponent(SAMPLE_CSV)}`

const UPLOAD_MILLISECONDS = 1500 // the file going up to storage
const SEND_MILLISECONDS = 900 // the request that opens the job
const QUEUE_MILLISECONDS = 1200 // the job waiting for a worker
const STEP_MILLISECONDS = 800 // how long the worker takes to reach the next rows
const BATCH = 2 // how many rows it reaches each step
const POLL_MILLISECONDS = 500 // how often the product's query asks again

/** Codes the fake API already holds, so a line of the sample collides with a real booking. */
const TAKEN = new Set([
	'TRY-1001',
])

/** The resource's own codes: the product names them, the labels name the rest. */
const PRODUCT_CODES: Record<string, string> = {
	booking_code_repeated: 'This code appears earlier in the file',
	booking_code_taken: 'A booking with this code already exists',
}

function rowErrorLabel(error: DataTransferRowError) {
	return PRODUCT_CODES[error.code]
}

/**
 * What the API keeps of an import: every record with the fate the worker
 * will reach, and when the job was opened. It belongs to the API, not to the
 * surface that started it — the import's own page further down reads the very
 * same job.
 */
type ImportJob = {
	/** The worker could not read the file at all: the job fails as a whole. */
	failed: boolean
	records: DataTransferRecord<Booking>[]
	startedAt: number
}

const importsById = new Map<string, ImportJob>()
const listeners = new Set<() => void>()
let latestImport: DataTransferJobAccepted | null = null

function wait(milliseconds: number) {
	return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

/**
 * The checks the worker runs on every row, as codes: the schema's (`required`,
 * `invalid_type`) and the resource's own (`booking_code_taken`).
 */
function verdict(
	row: Record<string, string>,
	seen: Set<string>,
): DataTransferRowError[] {
	const errors: DataTransferRowError[] = []
	const code = (row.code ?? '').trim()
	const price = (row.price ?? '').trim()
	const guest = (row.guest ?? '').trim()
	const taken = TAKEN.has(code)
	const repeated = seen.has(code)
	const priceInvalid = Number.isNaN(Number(price))

	if (code === '') {
		errors.push({
			code: 'required',
			column: 'code',
		})
	} else if (taken) {
		errors.push({
			code: 'booking_code_taken',
			column: 'code',
		})
	} else if (repeated) {
		errors.push({
			code: 'booking_code_repeated',
			column: 'code',
		})
	} else {
		seen.add(code)
	}

	if (guest === '') {
		errors.push({
			code: 'required',
			column: 'guest',
		})
	}

	if (price !== '' && priceInvalid) {
		errors.push({
			code: 'invalid_type',
			column: 'price',
		})
	}

	return errors
}

/**
 * The page's stand-in for the product's API. `onImport` opens a job from the
 * storage key and answers at once; the worker reads the file afterwards, on
 * its own time, and records every row — failed ones included.
 */
async function startImport({
	format,
	mapping,
	storage_key,
}: DataTransferImportRequest<Booking>): Promise<DataTransferJobAccepted> {
	await wait(SEND_MILLISECONDS)

	// The API accepts the job either way; a file the worker cannot read
	// fails the job (`processing_error`), never the request.
	const rows = await readStoredRows(storage_key, format).catch(() => null)
	const data_transfer_job_id = `imp_${Math.random().toString(36).slice(2, 8)}`
	const seen = new Set<string>()

	importsById.set(data_transfer_job_id, {
		failed: rows === null,
		records: (rows ?? []).map((source, index) => {
			// Only the columns the mapping feeds: the worker never reads the rest.
			const row = Object.fromEntries(
				COLUMNS.flatMap((column) => {
					const header = mapping[column.key]

					return header
						? [
								[
									column.key,
									source[header] ?? '',
								],
							]
						: []
				}),
			)
			const errors = verdict(row, seen)

			return {
				errors,
				row_number: index + 1,
				row_values: row,
				status: errors.length > 0 ? 'failed' : 'succeeded',
			}
		}),
		startedAt: Date.now() + QUEUE_MILLISECONDS,
	})

	latestImport = {
		data_transfer_job_id,
		status: 'queued',
	}
	for (const listener of listeners) {
		listener()
	}

	return latestImport
}

function subscribe(listener: () => void) {
	listeners.add(listener)

	return () => {
		listeners.delete(listener)
	}
}

/**
 * The job and one page of its records, as the API would answer them: the
 * rows the worker has reached carry their fate, the rest are still pending,
 * and the job's counts come from the records.
 */
function readImport(id: string, page: number, perPage: number) {
	const job = importsById.get(id)
	const all = job?.records ?? []
	const elapsed = job ? Date.now() - job.startedAt : -1
	const reached =
		elapsed < 0
			? 0
			: Math.min(all.length, Math.floor(elapsed / STEP_MILLISECONDS) * BATCH)
	const records = all.map(
		(record, index): DataTransferRecord<Booking> =>
			index < reached
				? record
				: {
						errors: [],
						row_number: record.row_number,
						row_values: record.row_values,
						status: 'pending',
					},
	)
	const failed = records.filter((record) => record.status === 'failed').length
	const progress: DataTransferJobProgress = {
		counts: {
			failed,
			pending: all.length - reached,
			succeeded: reached - failed,
			total: all.length,
		},
		failure_code: job?.failed && elapsed >= 0 ? 'processing_error' : null,
		status:
			elapsed < 0
				? 'queued'
				: job?.failed
					? 'failed'
					: reached < all.length
						? 'running'
						: 'succeeded',
	}

	return {
		job: progress,
		records: records.slice((page - 1) * perPage, page * perPage),
		total: all.length,
	}
}

/**
 * Stands in for the product's queries — the job and its records — with a
 * `refetchInterval` that stops once the job is final. It asks again while
 * the worker runs and never after.
 */
function useImportQuery(id: string, page: number, perPage: number) {
	const [, setAsked] = useState(0)
	const data = readImport(id, page, perPage)
	const working = data.job.status === 'queued' || data.job.status === 'running'

	useEffect(() => {
		if (!working) {
			return
		}

		const timer = window.setInterval(
			() => setAsked((count) => count + 1),
			POLL_MILLISECONDS,
		)

		return () => window.clearInterval(timer)
	}, [
		working,
	])

	return {
		data,
		// Not a refetch the reader started: the pending badges already say the
		// worker is running, and a table dimmed under a spinner would hide the
		// very rows that are settling.
		isFetching: false,
		isPending: false,
		refetch: () => setAsked((count) => count + 1),
	}
}

/** One component for the Result step and for the import's own page. */
function ImportRecords({ job }: { job: DataTransferJobAccepted }) {
	const [page, setPage] = useState(1)
	const [perPage, setPerPage] = useState(5)
	const query = useImportQuery(job.data_transfer_job_id, page, perPage)
	const outcome = useDataOutcome({
		query,
		select: (answer) => answer.records,
	})

	return (
		<DataTransferImport.Records
			columns={COLUMNS}
			job={query.data.job}
			outcome={outcome}
			pagination={{
				mode: 'offset',
				onPageChange: setPage,
				onRowsPerPageChange: (next) => {
					setPerPage(next)
					setPage(1)
				},
				page,
				rowsPerPage: perPage,
				rowsPerPageOptions: [
					5,
					10,
					20,
				],
				total: query.data.total,
			}}
			rowErrorLabel={rowErrorLabel}
		/>
	)
}

/**
 * Controlled only so the link can close the surface. In an app the link goes
 * to another route and the surface goes with the page it was on; here the
 * import's page is a section of this same route, so the link closes it on the
 * way there.
 */
function ImportDemo({
	noun,
	surface,
	trigger,
}: {
	noun: string
	surface?: DataTransferSurface
	trigger: ReactElement
}) {
	const [open, setOpen] = useState(false)

	return (
		<DataTransferImport<Booking>
			columns={COLUMNS}
			entity={{
				plural: noun,
			}}
			maxFileSize={5_000_000}
			onImport={startImport}
			onOpenChange={setOpen}
			onUpload={(file) => uploadToFakeStorage(file, UPLOAD_MILLISECONDS)}
			open={open}
			result={(job) => <ImportRecords job={job} />}
			resultLink={(job) => (
				<Link
					hash="import-result"
					onClick={() => {
						setOpen(false)
						// The router scrolls to a hash only when the URL changes, so a
						// second trip, with the hash already there, would stay put.
						document.getElementById('import-result')?.scrollIntoView()
					}}
					to="/libs/react-ui/components/data-transfer-import"
				>
					Import {job.data_transfer_job_id}
				</Link>
			)}
			surface={surface}
			templateFileName={`${noun}-template.csv`}
			trigger={trigger}
		/>
	)
}

function Code({ children }: { children: string }) {
	return (
		<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
			{children}
		</code>
	)
}

function Page() {
	const latest = useSyncExternalStore(subscribe, () => latestImport)

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					DataTransfer
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					DataTransferImport
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Rows in from a file: upload, preview in the browser, map, and follow
					the worker.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={importProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					DataTransferImport.Records
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Every row the worker recorded, with the job above it. Takes a{' '}
					<Code>DataOutcome</Code>; always paginated.
				</p>
				<PropsTable props={recordsProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					<Code>DataTransferRecord&lt;T&gt;</Code> — one row as the worker
					recorded it.
				</p>
				<PropsTable props={recordShape} />
			</section>

			<SlotsSection slug="data-transfer-import" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The four steps</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Try{' '}
					<a
						className="text-lib underline underline-offset-4"
						download="bookings-sample.csv"
						href={SAMPLE_HREF}
					>
						the sample file
					</a>{' '}
					(with errors) or any CSV, JSON or JSONL with{' '}
					<Code>Code, Guest, Price</Code>.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Import opens a fake job; rows settle two at a time, failed ones with
					their codes in words.
				</p>
				<ComponentPreview title="File, Columns, Preview, Result">
					<ImportDemo
						noun="bookings"
						trigger={
							<Button leftSection={<FileUp className="size-4" />}>
								Import bookings
							</Button>
						}
					/>
				</ComponentPreview>
			</section>

			<section
				className="scroll-mt-8 space-y-4"
				id="import-result"
			>
				<h2 className="font-display font-semibold text-xl">
					The import’s own page
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Where <Code>resultLink</Code> leads: the same{' '}
					<Code>DataTransferImport.Records</Code> over the same job. Close early
					and watch rows settle here.
				</p>
				<ComponentPreview
					className="items-stretch"
					title={
						latest ? `imports/${latest.data_transfer_job_id}` : 'no import yet'
					}
				>
					{latest ? (
						<div className="w-full">
							<ImportRecords
								job={latest}
								key={latest.data_transfer_job_id}
							/>
						</div>
					) : (
						<EmptyState
							description="Start one above and its rows appear here, still settling if the API has not reached them all."
							icon={<FileUp />}
							title="No import yet"
						/>
					)}
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Modal or sheet</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The same four steps, in whichever surface the screen wants.{' '}
					<Code>size</Code> sets the width in the Modal’s and the Sheet’s own
					scale, and starts at <Code>md</Code>.
				</p>
				<ComponentPreview title="Same four steps, two surfaces">
					<div className="flex flex-wrap items-center justify-center gap-3">
						<ImportDemo
							noun="guests"
							surface="modal"
							trigger={<Button variant="outline">In a modal</Button>}
						/>
						<ImportDemo
							noun="invoices"
							surface="sheet"
							trigger={<Button variant="outline">In a sheet</Button>}
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What crosses the boundary
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The file goes to storage; the browser reads its first 64 KB. The API
					gets <Code>{'{ storage_key, mapping, format }'}</Code>.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute(
	'/libs/react-ui/components/data-transfer-import',
)({
	component: Page,
})
