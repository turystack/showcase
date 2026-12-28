import { createFileRoute } from '@tanstack/react-router'
import {
	boundingBox,
	type Coordinate,
	distanceKm,
	EARTH_RADIUS_KM,
	isInBoundingBox,
	isValidCoordinate,
	isWithinRadius,
	METERS_PER_KILOMETER,
} from '@turystack/units'
import { useState } from 'react'

import {
	attempt,
	Controls,
	LiveBlock,
	ResultTable,
	SelectField,
	TextField,
} from './-demo'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/units/geo')({
	component: Page,
})

/** Stores in Brazilian cities. Coordinates are approximate. */
const STORES = {
	'Campinas (SP)': {
		latitude: -22.9056,
		longitude: -47.0608,
	},
	'Rio de Janeiro (RJ)': {
		latitude: -22.9068,
		longitude: -43.1729,
	},
	'Santos (SP)': {
		latitude: -23.9608,
		longitude: -46.3336,
	},
	'São Paulo (SP)': {
		latitude: -23.5505,
		longitude: -46.6333,
	},
} satisfies Record<string, Coordinate>

type StoreName = keyof typeof STORES

const STORE_NAMES = Object.keys(STORES) as StoreName[]

const round = (value: number, digits = 4) => Number(value.toFixed(digits))

function GeoDemo() {
	const [from, setFrom] = useState<StoreName>('São Paulo (SP)')
	const [to, setTo] = useState<StoreName>('Santos (SP)')
	const [radius, setRadius] = useState('60')
	const a = STORES[from]
	const b = STORES[to]
	const radiusKm = Number(radius)
	const box = attempt(() => {
		const result = boundingBox(a, radiusKm)

		return {
			...result,
			maxLatitude: round(result.maxLatitude),
			maxLongitude: round(result.maxLongitude),
			minLatitude: round(result.minLatitude),
			minLongitude: round(result.minLongitude),
		}
	})

	return (
		<LiveBlock title="distanceKm · isWithinRadius · boundingBox">
			<Controls>
				<SelectField
					label="center (a)"
					onChange={setFrom}
					options={STORE_NAMES}
					value={from}
				/>
				<SelectField
					label="point (b)"
					onChange={setTo}
					options={STORE_NAMES}
					value={to}
				/>
				<TextField
					label="radiusKm"
					onChange={setRadius}
					type="number"
					value={radius}
				/>
			</Controls>
			<p className="text-muted-foreground text-xs">
				a = <code>{JSON.stringify(a)}</code> · b ={' '}
				<code>{JSON.stringify(b)}</code>
			</p>
			<ResultTable
				rows={[
					{
						call: 'distanceKm(a, b)',
						note: 'great circle, haversine, IUGG mean radius',
						outcome: attempt(() => `${round(distanceKm(a, b), 2)} km`),
					},
					{
						call: 'distanceKm(a, b) * METERS_PER_KILOMETER',
						outcome: attempt(
							() => `${Math.round(distanceKm(a, b) * METERS_PER_KILOMETER)} m`,
						),
					},
					{
						call: `isWithinRadius(a, b, ${radius})`,
						note: 'inclusive',
						outcome: attempt(() => isWithinRadius(a, b, radiusKm)),
					},
					{
						call: `boundingBox(a, ${radius})`,
						note: 'cheap pre-filter for an index; rounded here for display',
						outcome: box,
					},
					{
						call: `isInBoundingBox(boundingBox(a, ${radius}), b)`,
						note: 'in the box is not in the circle: confirm with distanceKm',
						outcome: attempt(() =>
							isInBoundingBox(boundingBox(a, radiusKm), b),
						),
					},
				]}
			/>
		</LiveBlock>
	)
}

function CoordinateDemo() {
	const [latitude, setLatitude] = useState('-46.6')
	const [longitude, setLongitude] = useState('-23.5')
	const value = {
		latitude: Number(latitude),
		longitude: Number(longitude),
	}

	return (
		<LiveBlock title="isValidCoordinate · antimeridian">
			<Controls>
				<TextField
					label="latitude"
					onChange={setLatitude}
					type="number"
					value={latitude}
				/>
				<TextField
					label="longitude"
					onChange={setLongitude}
					type="number"
					value={longitude}
				/>
			</Controls>
			<ResultTable
				rows={[
					{
						call: `isValidCoordinate({ latitude: ${latitude}, longitude: ${longitude} })`,
						note: 'ranges only: a swapped pair that fits both ranges passes',
						outcome: attempt(() => isValidCoordinate(value)),
					},
					{
						call: 'boundingBox({ latitude: 0, longitude: 179.9 }, 50)',
						note: 'wraps ±180°: min > max, query with OR, not BETWEEN',
						outcome: attempt(() => {
							const result = boundingBox(
								{
									latitude: 0,
									longitude: 179.9,
								},
								50,
							)

							return {
								crossesAntimeridian: result.crossesAntimeridian,
								maxLongitude: round(result.maxLongitude),
								minLongitude: round(result.minLongitude),
							}
						}),
					},
					{
						call: 'distanceKm({ latitude: 0, longitude: 179 }, { latitude: 0, longitude: -179 })',
						note: '2° apart, not 358°',
						outcome: attempt(
							() =>
								`${round(
									distanceKm(
										{
											latitude: 0,
											longitude: 179,
										},
										{
											latitude: 0,
											longitude: -179,
										},
									),
									2,
								)} km`,
						),
					},
				]}
			/>
		</LiveBlock>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">Geo</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Distance between coordinates, radius checks and a bounding box that
					survives the poles and the antimeridian.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Between two stores
				</h2>
				<p className="text-muted-foreground">
					<code>distanceKm</code> is the haversine distance on a sphere of{' '}
					<code>EARTH_RADIUS_KM</code> ({EARTH_RADIUS_KM} km). Up to ~0.5% off
					the ellipsoid: right for "stores near me", wrong for surveying.
				</p>
				<GeoDemo />
				<CodeBlock
					code={`import { boundingBox, distanceKm, isWithinRadius } from '@turystack/units'

const saoPaulo = { latitude: -23.5505, longitude: -46.6333 }
const campinas = { latitude: -22.9056, longitude: -47.0608 }
const santos = { latitude: -23.9608, longitude: -46.3336 }

distanceKm(saoPaulo, campinas)        // ≈ 84.0
isWithinRadius(saoPaulo, santos, 60)  // true — ≈ 54.9 km

// the index-friendly pre-filter, then the exact check
const box = boundingBox(saoPaulo, 60)
// WHERE latitude BETWEEN box.minLatitude AND box.maxLatitude
//   AND longitude BETWEEN box.minLongitude AND box.maxLongitude
// …then distanceKm(saoPaulo, row) <= 60`}
					filename="stores.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Edges a naive box gets wrong
				</h2>
				<p className="text-muted-foreground">
					A circle holding a pole spans every longitude. A circle crossing ±180°
					wraps: <code>crossesAntimeridian</code> is true and{' '}
					<code>minLongitude &gt; maxLongitude</code>, so the query is{' '}
					<code>lng &gt;= min OR lng &lt;= max</code>.
				</p>
				<CoordinateDemo />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">API</h2>
				<PropsTable
					props={[
						{
							description: 'Great-circle distance in km.',
							name: 'distanceKm',
							type: '(a: Coordinate, b: Coordinate) => number',
						},
						{
							description: 'distanceKm(center, point) <= radiusKm.',
							name: 'isWithinRadius',
							type: '(center, point, radiusKm: number) => boolean',
						},
						{
							description: 'Smallest lat/lng box holding the circle.',
							name: 'boundingBox',
							type: '(center: Coordinate, radiusKm: number) => BoundingBox',
						},
						{
							description: 'Box test that honours a wrapped box.',
							name: 'isInBoundingBox',
							type: '(box: BoundingBox, point: Coordinate) => boolean',
						},
						{
							description:
								'Finite latitude in [-90, 90], longitude in [-180, 180].',
							name: 'isValidCoordinate',
							type: '(value: unknown) => value is Coordinate',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Also <code>isValidLatitude</code>, <code>isValidLongitude</code>,{' '}
					<code>MIN_/MAX_LATITUDE</code>, <code>MIN_/MAX_LONGITUDE</code> and{' '}
					<code>METERS_PER_KILOMETER</code>. An invalid coordinate or a negative
					radius throws <code>RangeError</code>.
				</p>
			</div>
		</div>
	)
}
