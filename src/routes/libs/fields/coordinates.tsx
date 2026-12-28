import { createFileRoute } from '@tanstack/react-router'
import { CoordinateSchema } from '@turystack/fields'
import { distanceKm } from '@turystack/units'
import { useState } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/fields/coordinates')({
	component: Page,
})

type Issue = {
	path: PropertyKey[]
	params?: Record<string, unknown>
	code: string
}

/** São Paulo (SP), approximately — the reference the live distance is measured from. */
const SAO_PAULO = {
	latitude: -23.5505,
	longitude: -46.6333,
}

/**
 * Parses with the CoordinateSchema the showcase loads (the package's dist), so
 * the result is what the build on disk answers.
 */
function CoordinateLive() {
	const [latitude, setLatitude] = useState('-22,9056')
	const [longitude, setLongitude] = useState('-47.0608')
	const result = CoordinateSchema().safeParse({
		latitude,
		longitude,
	})
	const issues = result.success
		? []
		: (result.error.issues as Issue[]).map((issue) => ({
				path: issue.path.join('.'),
				...(issue.params ?? {
					code: issue.code,
				}),
			}))

	return (
		<div className="space-y-4 rounded-lg border border-border p-4">
			<p className="font-medium text-lib text-xs">Live · CoordinateSchema()</p>
			<div className="grid gap-3 sm:grid-cols-2">
				<label className="block min-w-0 space-y-1.5">
					<span className="font-medium text-sm">latitude</span>
					<input
						className="h-10 w-full rounded-md border border-border bg-background px-3 font-mono text-sm outline-none transition-colors focus:border-lib"
						onChange={(event) => setLatitude(event.target.value)}
						spellCheck={false}
						type="text"
						value={latitude}
					/>
				</label>
				<label className="block min-w-0 space-y-1.5">
					<span className="font-medium text-sm">longitude</span>
					<input
						className="h-10 w-full rounded-md border border-border bg-background px-3 font-mono text-sm outline-none transition-colors focus:border-lib"
						onChange={(event) => setLongitude(event.target.value)}
						spellCheck={false}
						type="text"
						value={longitude}
					/>
				</label>
			</div>
			<div className="space-y-2 text-sm">
				<p>
					<span className="text-muted-foreground">safeParse → </span>
					<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-lib text-xs">
						{result.success
							? JSON.stringify(result.data)
							: JSON.stringify(issues)}
					</code>
				</p>
				{result.success ? (
					<p>
						<span className="text-muted-foreground">
							distanceKm(saoPaulo, parsed) →{' '}
						</span>
						<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-lib text-xs">
							{distanceKm(SAO_PAULO, result.data).toFixed(2)} km
						</code>
					</p>
				) : null}
			</div>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Coordinates
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A point on the map as <code>{'{ latitude, longitude }'}</code> in
					decimal degrees, bounded by the ranges <code>@turystack/units</code>{' '}
					uses — so a value this field accepts never makes the geo math throw.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">CoordinateSchema</h2>
				<p className="text-muted-foreground">
					Each axis is a <code>NumberSchema</code> bounded to [-90, 90] and
					[-180, 180]. A form may send either decimal mark, and each axis
					reports on its own path: a blank latitude is <code>required</code> at{' '}
					<code>latitude</code>, a longitude of 181 is <code>out_of_range</code>{' '}
					at <code>longitude</code>.
				</p>
				<CoordinateLive />
				<CodeBlock
					code={`import { CoordinateSchema } from '@turystack/fields'
import { distanceKm, isWithinRadius } from '@turystack/units'

const CreateStore = z.object({
  name: RequiredStringSchema({ max: 120 }),
  location: CoordinateSchema(),
})

CoordinateSchema().parse({ latitude: '-23,5505', longitude: -46.6333 })
// { latitude: -23.5505, longitude: -46.6333 }

CoordinateSchema().safeParse({ latitude: 91, longitude: '' })
// out_of_range at latitude (max 90) · required at longitude

// what it accepts, the geo math takes without a RangeError
isWithinRadius(store.location, customer.location, 30)`}
					filename="coordinate.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A swapped pair whose values both fit —{' '}
					<code>{'{ latitude: -46.6, longitude: -23.5 }'}</code> — is a valid
					point elsewhere on Earth. Only the domain can tell it is the wrong
					one. Both axes publish <code>minimum</code>/<code>maximum</code> in
					the OpenAPI.
				</p>
			</div>
		</div>
	)
}
