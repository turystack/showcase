import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock, PropsTable, SlotsSection } from '@/components/docs'

/**
 * Props read from `react-ui/src/components/map-view/map-view.types.ts` and the
 * `defaultVariants` / destructuring defaults in `map-view.tsx`.
 */
const mapViewProps = [
	{
		description: 'Google Maps browser key, restricted to your domains.',
		name: 'apiKey',
		required: true,
		type: 'string',
	},
	{
		default: 'Google’s demo map id',
		description: 'A cloud map style of your Google project.',
		name: 'mapId',
		type: 'string',
	},
	{
		description: 'Names the map region.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'The places to mark.',
		name: 'items',
		required: true,
		type: 'T[]',
	},
	{
		description: 'Stable identity; what onSelect reports.',
		name: 'itemKey',
		required: true,
		type: 'keyof T | ((item: T) => string)',
	},
	{
		description: 'Marker text and accessible name.',
		name: 'itemLabel',
		required: true,
		type: 'keyof T | ((item: T) => string)',
	},
	{
		description: 'Where the marker sits.',
		name: 'itemPosition',
		required: true,
		type: 'keyof T | ((item: T) => MapViewCoordinates)',
	},
	{
		default: '"default"',
		description: 'Colour of the marker’s dot.',
		name: 'itemTone',
		type: '(item: T) => "default" | "info" | "success" | "warning" | "danger"',
	},
	{
		description: 'Replaces the dot, e.g. an icon.',
		name: 'itemLeftSection',
		type: '(item: T) => React.ReactNode',
	},
	{
		description: 'First view’s centre; default fits every marker.',
		name: 'center',
		type: '{ latitude: number; longitude: number }',
	},
	{
		default: '10',
		description: 'Zoom with center, 0 to 22.',
		name: 'zoom',
		type: 'number',
	},
	{
		description: 'Controlled selected key.',
		name: 'selected',
		type: 'string | null',
	},
	{
		description: 'Uncontrolled selected key.',
		name: 'defaultSelected',
		type: 'string | null',
	},
	{
		description: 'A marker’s key, or null on the empty map.',
		name: 'onSelect',
		type: '(key: string | null) => void',
	},
	{
		default: '"md"',
		description: 'Height: 16, 24 or 32rem, or the parent’s.',
		name: 'height',
		type: '"sm" | "md" | "lg" | "fill"',
	},
	{
		description: 'A point the reader marks; null shows none.',
		name: 'pin',
		type: 'MapViewCoordinates | null',
	},
	{
		description: 'Turns pin mode on: click, drag or arrow keys move it.',
		name: 'onPinChange',
		type: '(point: MapViewCoordinates) => void',
	},
]

const selectCode = `import { MapView } from '@turystack/react-ui'

const [storeId, setStoreId] = useState<string | null>('downtown')

<MapView
  apiKey={googleMapsKey}
  itemKey="id"
  itemLabel="name"
  itemPosition="position"
  itemTone={(store) => store.tone}
  items={stores}
  label="Stores"
  onSelect={setStoreId}
  selected={storeId}
/>`

const pinCode = `const [point, setPoint] = useState<MapViewCoordinates | null>(null)

<MapView
  apiKey={googleMapsKey}
  height="fill"
  itemKey="id"
  itemLabel="name"
  itemPosition={(store) => store.coordinates}
  items={stores}
  label="Pickup point"
  onPinChange={setPoint}
  pin={point}
/>`

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Data
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					MapView
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					An interactive Google map of places, each a marker you can pick by
					pointer or keyboard.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={mapViewProps} />
			</section>

			<SlotsSection slug="map-view" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The key</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The map is Google’s and needs your own browser key, so this page draws
					none. Restrict the key to your domains.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Pick a store</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Markers are buttons in the tab order. A click on the empty map clears
					the selection.
				</p>
				<CodeBlock
					code={selectCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Mark a point</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					With onPinChange a click puts the pin there; drag it, or move it with
					the arrow keys.
				</p>
				<CodeBlock
					code={pinCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/map-view')({
	component: Page,
})
