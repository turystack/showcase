import { createFileRoute } from '@tanstack/react-router'
import type { LightboxCompareLayout, LightboxImage } from '@turystack/react-ui'
import {
	Button,
	Grid,
	Image,
	Lightbox,
	SegmentedControl,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/lightbox/lightbox.types.ts`.
 * The contract is a union on `mode`; the table lists both sides.
 */
const lightboxProps = [
	{
		description: 'Every image the viewer can show.',
		name: 'images',
		required: true,
		type: 'LightboxImage[]',
	},
	{
		description: 'Names the dialog.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		default: '"gallery"',
		description: 'gallery steps through images; compare shows two.',
		name: 'mode',
		type: '"gallery" | "compare"',
	},
	{
		description: 'gallery: the image shown; null keeps it closed.',
		name: 'openImageId',
		type: 'string | null',
	},
	{
		description: 'gallery: the next id, or null. compare: false.',
		name: 'onOpenChange',
		required: true,
		type: '(value: string | null | boolean) => void',
	},
	{
		description: 'compare: shows the comparison.',
		name: 'open',
		type: 'boolean',
	},
	{
		description: 'compare: id of the before image.',
		name: 'beforeImageId',
		type: 'string',
	},
	{
		description: 'compare: id of the after image.',
		name: 'afterImageId',
		type: 'string',
	},
	{
		default: '"slider"',
		description: 'compare: a draggable divider, or two columns.',
		name: 'layout',
		type: '"slider" | "side-by-side"',
	},
]

const imageProps = [
	{
		description: 'Stable key for openImageId and the compare ids.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: "The file's URL.",
		name: 'src',
		required: true,
		type: 'string',
	},
	{
		description: 'What the image shows.',
		name: 'alt',
		required: true,
		type: 'string',
	},
	{
		description: 'Shown under the image; describes the dialog.',
		name: 'caption',
		type: 'string',
	},
]

const usageCode = `import { Grid, Image, Lightbox } from '@turystack/react-ui'

const [openPhotoId, setOpenPhotoId] = useState<string | null>(null)

<Grid columns={4} gap="sm">
  {photos.map((photo) => (
    <Grid.Item key={photo.id}>
      <button onClick={() => setOpenPhotoId(photo.id)} type="button">
        <Image alt={photo.alt} ratio="square" src={photo.src} />
      </button>
    </Grid.Item>
  ))}
</Grid>

<Lightbox
  images={photos}
  label="Fotos do quarto"
  onOpenChange={setOpenPhotoId}
  openImageId={openPhotoId}
/>

// Before and after, with a divider the arrow keys move
<Lightbox
  afterImageId="after"
  beforeImageId="before"
  images={inspectionPhotos}
  label="Vistoria da parede"
  mode="compare"
  onOpenChange={setComparing}
  open={comparing}
/>`

/**
 * Stand-in photographs, drawn as SVG so the page needs no network: a
 * landscape per room, tinted differently so stepping through is visible.
 */
function scene(
	sky: [
		string,
		string,
	],
	width = 1200,
	height = 800,
) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#s)"/><circle cx="${width * 0.72}" cy="${height * 0.34}" r="${Math.min(width, height) * 0.1}" fill="#fff7d6" fill-opacity=".9"/><path d="M0 ${height * 0.72} L${width * 0.22} ${height * 0.46} L${width * 0.42} ${height * 0.66} L${width * 0.62} ${height * 0.4} L${width} ${height * 0.7} V${height} H0Z" fill="#1e3a5f" fill-opacity=".75"/><path d="M0 ${height * 0.84} Q${width * 0.5} ${height * 0.74} ${width} ${height * 0.86} V${height} H0Z" fill="#0f2740"/></svg>`

	return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const photos: LightboxImage[] = [
	{
		alt: 'Vista da varanda ao entardecer',
		caption: 'Varanda do quarto 204, voltada para o mar.',
		id: 'varanda',
		src: scene([
			'#f59e0b',
			'#7c3aed',
		]),
	},
	{
		alt: 'Piscina com espreguiçadeiras',
		caption: 'Piscina aquecida, aberta das 7h às 22h.',
		id: 'piscina',
		src: scene([
			'#38bdf8',
			'#1d4ed8',
		]),
	},
	{
		alt: 'Trilha na mata atrás da pousada',
		id: 'trilha',
		src: scene(
			[
				'#86efac',
				'#166534',
			],
			800,
			1100,
		),
	},
	{
		alt: 'Terraço ao amanhecer',
		caption: 'O terraço fica no último andar, pela escada lateral.',
		id: 'terraco',
		src: scene([
			'#fda4af',
			'#be123c',
		]),
	},
	{
		alt: 'Restaurante com mesas ao ar livre',
		id: 'restaurante',
		src: scene([
			'#fde68a',
			'#b45309',
		]),
	},
	{
		alt: 'Panorama do vale',
		caption: 'Panorama do vale visto do mirante.',
		id: 'panorama',
		src: scene(
			[
				'#a5b4fc',
				'#312e81',
			],
			2100,
			900,
		),
	},
	{
		alt: 'Jardim interno com redes',
		id: 'jardim',
		src: scene([
			'#bef264',
			'#3f6212',
		]),
	},
	{
		alt: 'Céu estrelado sobre a pousada',
		caption: 'Noite sem lua, em julho.',
		id: 'noite',
		src: scene([
			'#1e293b',
			'#020617',
		]),
	},
]

/**
 * A wall photographed for an inspection: the same frame before and after the
 * repair, so the divider has something to reveal.
 */
function wall(repaired: boolean) {
	const crack = repaired
		? ''
		: '<path d="M520 120 L560 230 L530 300 L600 420 L570 520 L640 660" stroke="#3f3f46" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M600 420 L700 470" stroke="#3f3f46" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="560" rx="150" ry="90" fill="#a16207" fill-opacity=".28"/>'
	const paint = repaired ? '#e7e5e4' : '#d6d3d1'
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><rect width="1200" height="800" fill="${paint}"/><rect x="0" y="680" width="1200" height="120" fill="#78716c"/><rect x="820" y="160" width="240" height="300" rx="6" fill="#bae6fd" stroke="#57534e" stroke-width="12"/><path d="M940 160 V460 M820 310 H1060" stroke="#57534e" stroke-width="8"/>${crack}<rect x="90" y="250" width="70" height="110" rx="6" fill="#fafaf9" stroke="#a8a29e" stroke-width="4"/></svg>`

	return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const inspectionPhotos: LightboxImage[] = [
	{
		alt: 'Parede da sala com trinca e mancha de umidade',
		id: 'before',
		src: wall(false),
	},
	{
		alt: 'Parede da sala reparada e pintada',
		id: 'after',
		src: wall(true),
	},
]

function GalleryDemo() {
	const [openPhotoId, setOpenPhotoId] = useState<string | null>(null)

	return (
		<div className="w-full max-w-2xl">
			<Grid
				columns={{
					base: 2,
					sm: 4,
				}}
				gap="sm"
			>
				{photos.map((photo) => (
					<Grid.Item key={photo.id}>
						<button
							aria-label={photo.alt}
							className="block w-full cursor-zoom-in rounded-md outline-none ring-ring/50 focus-visible:ring-3"
							onClick={() => setOpenPhotoId(photo.id)}
							type="button"
						>
							<Image
								alt=""
								ratio="square"
								src={photo.src}
							/>
						</button>
					</Grid.Item>
				))}
			</Grid>
			<Lightbox
				images={photos}
				label="Fotos da Pousada Maré"
				onOpenChange={setOpenPhotoId}
				openImageId={openPhotoId}
			/>
		</div>
	)
}

const COMPARE_LAYOUTS: {
	id: LightboxCompareLayout
	name: string
}[] = [
	{
		id: 'slider',
		name: 'slider',
	},
	{
		id: 'side-by-side',
		name: 'side-by-side',
	},
]

function CompareDemo() {
	const [comparing, setComparing] = useState(false)
	const [layout, setLayout] = useState<LightboxCompareLayout>('slider')

	return (
		<div className="flex w-full max-w-md flex-col items-center gap-4">
			<SegmentedControl
				ariaLabel="Layout"
				onChange={(value) => setLayout(value as LightboxCompareLayout)}
				optionLabel="name"
				options={COMPARE_LAYOUTS}
				optionValue="id"
				value={layout}
			/>
			<div className="grid w-full grid-cols-2 gap-3">
				{inspectionPhotos.map((photo) => (
					<Image
						alt={photo.alt}
						key={photo.id}
						ratio="3/2"
						src={photo.src}
					/>
				))}
			</div>
			<Button
				onClick={() => setComparing(true)}
				variant="outline"
			>
				Comparar antes e depois
			</Button>
			<Lightbox
				afterImageId="after"
				beforeImageId="before"
				images={inspectionPhotos}
				label="Vistoria da parede da sala"
				layout={layout}
				mode="compare"
				onOpenChange={setComparing}
				open={comparing}
			/>
		</div>
	)
}

function SingleDemo() {
	const [openPhotoId, setOpenPhotoId] = useState<string | null>(null)
	const [photo] = photos

	return (
		<div className="w-full max-w-xs">
			<button
				aria-label={photo.alt}
				className="block w-full cursor-zoom-in rounded-md outline-none ring-ring/50 focus-visible:ring-3"
				onClick={() => setOpenPhotoId(photo.id)}
				type="button"
			>
				<Image
					alt=""
					ratio="4/3"
					src={photo.src}
				/>
			</button>
			<Lightbox
				images={[
					photo,
				]}
				label="Foto da varanda"
				onOpenChange={setOpenPhotoId}
				openImageId={openPhotoId}
			/>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Overlays
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Lightbox
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A full-screen image viewer: step through a gallery, zoom and pan, or
					compare a before and after.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<h3 className="font-medium text-sm">Lightbox</h3>
				<PropsTable props={lightboxProps} />
				<h3 className="font-medium text-sm">LightboxImage</h3>
				<PropsTable props={imageProps} />
			</section>

			<SlotsSection slug="lightbox" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Gallery</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					← → and the arrows move, wrapping at the ends. Wheel, pinch,
					double-click or + − zoom; drag pans. Escape closes.
				</p>
				<ComponentPreview title="Thumbnails from Grid and Image">
					<GalleryDemo />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					With one image there are no arrows and no counter.
				</p>
				<ComponentPreview title="One image">
					<SingleDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Compare</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The divider is a slider: drag it, or focus it and use ← → Home End.
					Zoom moves both photos together.
				</p>
				<ComponentPreview title="Inspection: before and after">
					<CompareDemo />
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

export const Route = createFileRoute('/libs/react-ui/components/lightbox')({
	component: Page,
})
