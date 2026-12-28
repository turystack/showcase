import { createFileRoute } from '@tanstack/react-router'
import { Button, QrScanner } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/qr-scanner/qr-scanner.types.ts`
 * and the destructuring defaults in `qr-scanner.tsx`.
 */
const qrScannerProps = [
	{
		description: 'Accessible name. Say what reading a code does.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'Fires with the decoded or typed text.',
		name: 'onScan',
		required: true,
		type: '(value: string) => void',
	},
	{
		default: "['qr_code']",
		description: 'What the camera reads. Fewer is faster.',
		name: 'formats',
		type: 'QrScannerFormat[]',
	},
	{
		description: 'Stops decoding; the camera stays live.',
		name: 'paused',
		type: 'boolean',
	},
	{
		default: '"environment"',
		description: 'Back or front camera. The front one is mirrored.',
		name: 'facing',
		type: '"environment" | "user"',
	},
	{
		default: '"both"',
		description: 'Viewfinder, typed field, or both.',
		name: 'source',
		type: '"camera" | "manual" | "both"',
	},
	{
		description: 'Fires with why the camera cannot be used.',
		name: 'onUnavailable',
		type: '(reason: QrScannerUnavailableReason) => void',
	},
	{
		default: 'jsDelivr CDN',
		description: 'Your own URL for the ZXing .wasm decoder.',
		name: 'wasmUrl',
		type: 'string',
	},
]

const usageCode = `import { QrScanner } from '@turystack/react-ui'

// Check-in: hold decoding while the ticket is checked
<QrScanner
  label="Scan the guest's ticket"
  onScan={(ticketId) => {
    setChecking(true)
    checkIn(ticketId).finally(() => setChecking(false))
  }}
  paused={checking}
/>

// A product counter: barcodes only
<QrScanner
  formats={['ean_13', 'code_128']}
  label="Scan the product"
  onScan={addItem}
/>

// No camera: typed codes and USB keyboard scanners
<QrScanner label="Voucher code" onScan={redeem} source="manual" />`

function CheckInExample() {
	const [started, setStarted] = useState(false)
	const [ticket, setTicket] = useState<string | null>(null)

	if (!started) {
		return (
			<div className="flex flex-col items-center gap-3 text-center">
				<p className="max-w-xs text-muted-foreground text-sm">
					The browser asks for the camera first.
				</p>
				<Button onClick={() => setStarted(true)}>Start the camera</Button>
			</div>
		)
	}

	return (
		<div className="flex w-full max-w-xs flex-col gap-4">
			<QrScanner
				label="Scan the guest's ticket"
				onScan={setTicket}
				paused={ticket !== null}
			/>
			{ticket === null ? null : (
				<div className="flex flex-col gap-2 rounded-lg border p-3">
					<p className="text-muted-foreground text-xs">Read</p>
					<p className="break-all font-mono text-sm">{ticket}</p>
					<Button
						onClick={() => setTicket(null)}
						size="sm"
						variant="outline"
					>
						Scan the next one
					</Button>
				</div>
			)}
		</div>
	)
}

function VoucherExample() {
	const [vouchers, setVouchers] = useState<
		{
			code: string
			readAt: number
		}[]
	>([])

	return (
		<div className="flex w-full max-w-sm flex-col gap-3">
			<QrScanner
				label="Voucher code"
				onScan={(voucher) =>
					setVouchers((current) => [
						{
							code: voucher,
							readAt: Date.now() + current.length,
						},
						...current,
					])
				}
				source="manual"
			/>
			<ul className="flex flex-col gap-1 text-sm">
				{vouchers.length === 0 ? (
					<li className="text-muted-foreground">
						Type a code and press Enter.
					</li>
				) : (
					vouchers.map((voucher) => (
						<li
							className="font-mono"
							key={voucher.readAt}
						>
							{voucher.code}
						</li>
					))
				)}
			</ul>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Form
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					QrScanner
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Reads QR codes and barcodes with the camera, or a code typed by hand.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={qrScannerProps} />
			</section>

			<SlotsSection slug="qr-scanner" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Camera</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Each read pauses the scanner until you ask for the next one.
				</p>
				<ComponentPreview title="Check-in at the door">
					<CheckInExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Manual entry</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					No camera. Also takes USB scanners that type the code and press Enter.
				</p>
				<ComponentPreview title='source="manual"'>
					<VoucherExample />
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

export const Route = createFileRoute('/libs/react-ui/components/qr-scanner')({
	component: Page,
})
