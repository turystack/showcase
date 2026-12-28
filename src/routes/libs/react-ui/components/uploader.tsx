import { createFileRoute } from '@tanstack/react-router'
import {
	Button,
	readImageDimensions,
	Uploader,
	type UploaderItem,
	type UploaderRejection,
	useTuryMessages,
} from '@turystack/react-ui'
import { useEffect, useRef, useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/** Props read from `react-ui/src/components/uploader/uploader.types.ts`. */
const uploaderProps = [
	{
		description: 'Every file the control shows, owned by the app.',
		name: 'items',
		required: true,
		type: 'UploaderItem[]',
	},
	{
		description: 'The accepted files of one pick, never empty.',
		name: 'onSelect',
		required: true,
		type: '(files: File[]) => void',
	},
	{
		description: 'Cancel on an uploading row.',
		name: 'onCancel',
		required: true,
		type: '(id: string) => void',
	},
	{
		description: 'Retry on a failed or canceled row.',
		name: 'onRetry',
		required: true,
		type: '(id: string) => void',
	},
	{
		description: 'A checked file to swap in for a saved row.',
		name: 'onReplace',
		required: true,
		type: '(id: string, file: File) => void',
	},
	{
		description: 'Remove on any row but an uploading one.',
		name: 'onRemove',
		required: true,
		type: '(id: string) => void',
	},
	{
		description: 'The refused files of one pick, with reasons.',
		name: 'onReject',
		type: '(rejections: UploaderRejection[]) => void',
	},
	{
		description: 'MIME types or extensions, as in x-accept.',
		name: 'accept',
		type: 'string[]',
	},
	{
		description: 'Largest file in bytes, as in x-max-size.',
		name: 'maxSize',
		type: 'number',
	},
	{
		description: 'Rows the control holds, as in maxItems.',
		name: 'maxFiles',
		type: 'number',
	},
	{
		description: 'Pixel bounds of an image field.',
		name: 'imageBounds',
		type: '{ minWidth?, minHeight?, maxWidth?, maxHeight?: number }',
	},
	{
		default: 'false',
		description: 'Leaves the limits line out; a refusal still says why.',
		name: 'hideLimits',
		type: 'boolean',
	},
	{
		description: 'Blocks picking, Retry and Replace; says why.',
		name: 'disabledReason',
		type: 'string',
	},
	{
		default: "'md'",
		description: 'Drop zone size; sm is one compact row.',
		name: 'size',
		type: "'sm' | 'md'",
	},
]

const itemCode = `type UploaderItemStatus =
  | 'selected'
  | 'uploading'
  | 'failed'
  | 'canceled'
  | 'saved'

type UploaderItem = {
  id: string
  name: string
  status: UploaderItemStatus
  size?: number      // bytes
  progress?: number  // 0–100; absent is indeterminate
  error?: string     // failed: the reason, in the reader's words
}

type UploaderRejection = {
  file: File
  reason: 'accept' | 'imageBounds' | 'maxFiles' | 'maxSize'
  dimensions?: { width: number; height: number }
}`

const usageCode = `import { Button, Uploader, useTuryMessages } from '@turystack/react-ui'

// Limits come from the contract's file schema, never retyped
const { 'x-accept': accept, 'x-max-size': maxSize } = avatarSchema

function AvatarField() {
  const messages = useTuryMessages()
  const upload = useUploads() // the app signs, transfers, reports back
  const busy = upload.items.some((item) => item.status === 'uploading')

  return (
    <>
      <Uploader
        accept={accept}
        imageBounds={{ minWidth: 256, minHeight: 256 }}
        items={upload.items}
        maxFiles={1}
        maxSize={maxSize}
        onCancel={upload.cancel}
        onRemove={upload.remove}
        onReplace={upload.replace}
        onRetry={upload.retry}
        onSelect={upload.start}
      />
      <Button
        disabledReason={busy ? messages.uploader.waitForUploads : undefined}
        type="submit"
      >
        Save
      </Button>
    </>
  )
}

// Over quota: still on screen, inert, with the reason
<Uploader disabledReason="Your plan is out of storage" … />`

const STATES: UploaderItem[] = [
	{
		id: 'contract',
		name: 'contract.pdf',
		size: 182_000,
		status: 'selected',
	},
	{
		id: 'floor-plan',
		name: 'floor-plan.png',
		progress: 64,
		size: 2_400_000,
		status: 'uploading',
	},
	{
		error: 'The connection dropped. Nothing was saved.',
		id: 'passport',
		name: 'passport-scan.jpg',
		size: 1_100_000,
		status: 'failed',
	},
	{
		id: 'invoice',
		name: 'invoice-0425.pdf',
		size: 96_000,
		status: 'canceled',
	},
	{
		id: 'logo',
		name: 'logo.png',
		size: 48_000,
		status: 'saved',
	},
]

const ignore = () => undefined

let nextId = 0

/**
 * A stand-in for the app's upload module: no server, so each file "moves" on a
 * timer. A file whose name contains `fail` drops at 60%.
 */
function useSimulatedUploads(initial: UploaderItem[] = []) {
	const [items, setItems] = useState<UploaderItem[]>(initial)
	const timers = useRef(new Map<string, number>())
	const files = useRef(new Map<string, File>())

	useEffect(() => {
		const running = timers.current

		return () => {
			for (const timer of running.values()) {
				window.clearInterval(timer)
			}
		}
	}, [])

	function patch(id: string, changes: Partial<UploaderItem>) {
		setItems((current) =>
			current.map((item) =>
				item.id === id
					? {
							...item,
							...changes,
						}
					: item,
			),
		)
	}

	function stop(id: string) {
		window.clearInterval(timers.current.get(id))
		timers.current.delete(id)
	}

	function run(id: string) {
		const file = files.current.get(id)
		const failing = file?.name.includes('fail') ?? false
		let progress = 0

		stop(id)
		patch(id, {
			error: undefined,
			progress,
			status: 'uploading',
		})
		timers.current.set(
			id,
			window.setInterval(() => {
				progress += 10

				if (failing && progress >= 60) {
					stop(id)
					patch(id, {
						error: 'Storage refused the file.',
						status: 'failed',
					})

					return
				}

				if (progress >= 100) {
					stop(id)
					patch(id, {
						progress: 100,
						status: 'saved',
					})

					return
				}

				patch(id, {
					progress,
				})
			}, 300),
		)
	}

	function start(picked: File[]) {
		const added = picked.map((file) => {
			nextId += 1
			const id = `file-${nextId}`

			files.current.set(id, file)

			return {
				id,
				name: file.name,
				size: file.size,
				status: 'selected' as const,
			}
		})

		setItems((current) => [
			...current,
			...added,
		])

		for (const item of added) {
			window.setTimeout(() => run(item.id), 400)
		}
	}

	return {
		cancel(id: string) {
			stop(id)
			patch(id, {
				status: 'canceled',
			})
		},
		items,
		remove(id: string) {
			stop(id)
			setItems((current) => current.filter((item) => item.id !== id))
		},
		replace(id: string, file: File) {
			files.current.set(id, file)
			patch(id, {
				name: file.name,
				size: file.size,
			})
			run(id)
		},
		retry: run,
		start,
	}
}

function LiveExample() {
	const messages = useTuryMessages()
	const upload = useSimulatedUploads()
	const busy = upload.items.some((item) => item.status === 'uploading')

	return (
		<div className="flex w-full max-w-md flex-col gap-3">
			<Uploader
				items={upload.items}
				maxFiles={3}
				maxSize={20_000_000}
				onCancel={upload.cancel}
				onRemove={upload.remove}
				onReplace={upload.replace}
				onRetry={upload.retry}
				onSelect={upload.start}
			/>
			<div>
				<Button
					disabledReason={busy ? messages.uploader.waitForUploads : undefined}
				>
					Save
				</Button>
			</div>
		</div>
	)
}

function RejectionExample({ hideLimits }: { hideLimits?: boolean }) {
	const [log, setLog] = useState<string[]>([])

	return (
		<div className="flex w-full max-w-md flex-col gap-3">
			<Uploader
				accept={[
					'image/png',
					'image/jpeg',
				]}
				hideLimits={hideLimits}
				imageBounds={{
					minHeight: 300,
					minWidth: 400,
				}}
				items={[]}
				maxFiles={2}
				maxSize={500_000}
				onCancel={ignore}
				onReject={(rejections: UploaderRejection[]) => {
					setLog(
						rejections.map(
							(rejection) => `${rejection.file.name}: ${rejection.reason}`,
						),
					)
				}}
				onRemove={ignore}
				onReplace={ignore}
				onRetry={ignore}
				onSelect={ignore}
			/>
			{log.length > 0 && (
				<ul className="flex flex-col gap-1">
					{log.map((entry) => (
						<li key={entry}>
							<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
								{entry}
							</code>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}

function DimensionsExample() {
	const [measured, setMeasured] = useState('nothing picked yet')

	async function measure([file]: File[]) {
		const dimensions = file && (await readImageDimensions(file))

		setMeasured(
			dimensions
				? `${file.name}: ${dimensions.width} × ${dimensions.height}`
				: 'not an image this browser can read',
		)
	}

	return (
		<div className="flex w-full max-w-md flex-col gap-3">
			<Uploader
				hideLimits
				items={[]}
				onCancel={ignore}
				onRemove={ignore}
				onReplace={ignore}
				onRetry={ignore}
				onSelect={measure}
				size="sm"
			/>
			<code className="self-start rounded-lg bg-muted px-1.5 py-0.5 text-xs">
				{measured}
			</code>
		</div>
	)
}

const dimensionsCode = `import { readImageDimensions } from '@turystack/react-ui'

const dimensions = await readImageDimensions(file)
// { width: 1200, height: 800 }, or undefined when it is not an image

await signUploadUrl({
  content_type: file.type,
  context: 'cover',
  image_height: dimensions?.height,
  image_width: dimensions?.width,
  size_bytes: file.size,
})`

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Form
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Uploader
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A drop zone that states its limits, and one row per file showing its
					transfer.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={uploaderProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					It never sends a byte: the app transfers and reports each file's state
					through items.
				</p>
			</section>

			<SlotsSection slug="uploader" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">States</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Each file has its own state and the action that state needs.
				</p>
				<ComponentPreview title="Every state, side by side">
					<div className="w-full max-w-md">
						<Uploader
							accept={[
								'image/png',
								'image/jpeg',
								'.pdf',
							]}
							items={STATES}
							maxSize={10_000_000}
							onCancel={ignore}
							onRemove={ignore}
							onReplace={ignore}
							onRetry={ignore}
							onSelect={ignore}
							size="sm"
						/>
					</div>
				</ComponentPreview>
				<CodeBlock
					code={itemCode}
					filename="uploader.types.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Driven by the app
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Simulated transfers. A name with "fail" drops at 60%. Save waits for
					every upload.
				</p>
				<ComponentPreview title="Pick a file, cancel, retry, replace">
					<LiveExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Limits</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Said before the pick. A refused file is listed with its reason.
				</p>
				<ComponentPreview title="PNG or JPEG, 500 kB, 2 files, 400×300 px">
					<RejectionExample />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					With{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						hideLimits
					</code>{' '}
					the same limits hold, and one is only said when a file breaks it.
				</p>
				<ComponentPreview title="hideLimits, the same limits">
					<RejectionExample hideLimits />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					readImageDimensions
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The reading the control does before it accepts an image, for the app
					that has to send the pixels along.
				</p>
				<ComponentPreview title="Pick an image">
					<DimensionsExample />
				</ComponentPreview>
				<CodeBlock
					code={dimensionsCode}
					filename="sign-upload.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Blocked</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					It stays on screen with the reason. Cancel and Remove stay live.
				</p>
				<ComponentPreview title="disabledReason: over quota">
					<div className="w-full max-w-md">
						<Uploader
							disabledReason="Your plan is out of storage"
							items={[
								STATES[2] as UploaderItem,
								STATES[4] as UploaderItem,
							]}
							onCancel={ignore}
							onRemove={ignore}
							onReplace={ignore}
							onRetry={ignore}
							onSelect={ignore}
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="maxFiles reached">
					<div className="w-full max-w-md">
						<Uploader
							items={[
								STATES[4] as UploaderItem,
							]}
							maxFiles={1}
							onCancel={ignore}
							onRemove={ignore}
							onReplace={ignore}
							onRetry={ignore}
							onSelect={ignore}
						/>
					</div>
				</ComponentPreview>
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

export const Route = createFileRoute('/libs/react-ui/components/uploader')({
	component: Page,
})
