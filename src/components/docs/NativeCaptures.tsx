import { useState } from 'react'

import {
	type Capture,
	type CaptureVariant,
	demoCapture,
	type NativePlatform,
	printCapture,
} from '@/lib/native-captures'
import { cn } from '@/lib/utils'

/**
 * Native screens, iOS beside Android.
 *
 * The web stage renders the screen; a native screen cannot render here, so the
 * stage shows what each platform drew instead: an iOS and an Android capture
 * of the same state, side by side. The pickers are the web stage's — group,
 * screen, variant group, variant — so both libraries read alike.
 */

/**
 * Each platform's screen shape. The frame takes the capture's own aspect
 * (iPhone 402×874 pt, Android 1080×2400 px), so `object-cover` never crops
 * the status bar; Android's clock sits near the corner, so its radius is small.
 */
const PLATFORMS: {
	id: NativePlatform
	label: string
	screen: string
}[] = [
	{
		id: 'ios',
		label: 'iOS',
		screen: 'aspect-[402/874] rounded-[2rem]',
	},
	{
		id: 'android',
		label: 'Android',
		screen: 'aspect-[1080/2400] rounded-lg',
	},
]

function Frame({
	capture,
	label,
	missing,
	screen,
	size,
}: {
	capture: Capture
	label: string
	/** Why there is no frame on this platform, when there will never be one. */
	missing?: string
	/** The platform's screen aspect and corner radius. */
	screen: string
	size: 'md' | 'lg'
}) {
	return (
		<figure className="space-y-2">
			<div
				className={cn(
					'flex items-center justify-center overflow-hidden border border-border bg-muted/40',
					screen,
					size === 'lg' ? 'w-64' : 'w-52',
				)}
			>
				{missing ? (
					<span className="px-5 text-center text-muted-foreground text-xs">
						{missing}
					</span>
				) : capture.url && capture.kind === 'video' ? (
					<video
						aria-label={label}
						autoPlay
						className="size-full object-cover"
						loop
						muted
						playsInline
						src={capture.url}
					/>
				) : capture.url ? (
					<img
						alt={label}
						className="size-full object-cover"
						src={capture.url}
					/>
				) : (
					<span className="space-y-2 px-4 text-center">
						<span className="block text-muted-foreground text-xs">
							Capture pending
						</span>
						<code className="block break-all text-[0.625rem] text-muted-foreground/80">
							{capture.expected}
						</code>
					</span>
				)}
			</div>
			<figcaption className="text-muted-foreground text-xs">{label}</figcaption>
		</figure>
	)
}

/** The main animation, iOS beside Android. */
export function NativeDemo({
	scope,
	slug,
}: {
	scope: 'audiences' | 'components'
	slug: string
}) {
	return (
		<div className="flex flex-wrap gap-8">
			{PLATFORMS.map((platform) => (
				<Frame
					capture={demoCapture(scope, slug, platform.id)}
					key={platform.id}
					label={platform.label}
					screen={platform.screen}
					size="lg"
				/>
			))}
		</div>
	)
}

export type CaptureScreen = {
	id: string
	name: string
	group: string
	description: string
	variants: CaptureVariant[]
}

const chip = (active: boolean) =>
	cn(
		'rounded-md px-3 py-1.5 font-medium text-sm transition-colors',
		active
			? 'bg-lib text-white'
			: 'text-muted-foreground hover:bg-muted hover:text-foreground',
	)

const Divider = () => (
	<span
		aria-hidden="true"
		className="mx-1 h-4 w-px bg-border"
	/>
)

/**
 * Pick a screen and a variant; see both platforms' stills of it.
 *
 * `pathOf` turns a screen and a variant into the capture path, so audiences
 * and components share the stage and keep their own folder layout.
 */
export function CaptureBrowser({
	pathOf,
	screens,
}: {
	pathOf: (screen: CaptureScreen, variant: CaptureVariant) => string
	screens: CaptureScreen[]
}) {
	const [screenId, setScreenId] = useState(screens[0]?.id)
	const [group, setGroup] = useState(screens[0]?.group)
	const [variantId, setVariantId] = useState(screens[0]?.variants[0]?.id)
	const [variantGroup, setVariantGroup] = useState(
		screens[0]?.variants[0]?.group,
	)

	const screen = screens.find((item) => item.id === screenId) ?? screens[0]

	if (!screen) {
		return null
	}

	const groups = Array.from(new Set(screens.map((item) => item.group)))
	const variantGroups = Array.from(
		new Set(screen.variants.map((item) => item.group)),
	)
	const variant =
		screen.variants.find((item) => item.id === variantId) ?? screen.variants[0]

	const selectScreen = (next: CaptureScreen) => {
		setScreenId(next.id)
		setVariantId(next.variants[0]?.id)
		setVariantGroup(next.variants[0]?.group)
	}

	return (
		<div className="overflow-hidden rounded-lg border border-border">
			{screens.length > 1 && (
				<div className="flex flex-wrap items-center gap-2 border-border border-b px-4 py-2.5">
					{groups.length > 1 && (
						<>
							{groups.map((item) => (
								<button
									className={chip(item === group)}
									key={item}
									onClick={() => {
										setGroup(item)
										const first = screens.find(
											(candidate) => candidate.group === item,
										)
										if (first) {
											selectScreen(first)
										}
									}}
									type="button"
								>
									{item}
								</button>
							))}
							<Divider />
						</>
					)}
					{screens
						.filter((item) => item.group === group)
						.map((item) => (
							<button
								className={chip(item.id === screen.id)}
								key={item.id}
								onClick={() => selectScreen(item)}
								type="button"
							>
								{item.name}
							</button>
						))}
				</div>
			)}

			<div className="flex flex-wrap items-center gap-2 border-border border-b bg-muted/30 px-4 py-2">
				{variantGroups.length > 1 && (
					<>
						{variantGroups.map((item) => (
							<button
								className={cn(
									'rounded-md px-2.5 py-1 font-medium text-xs transition-colors',
									item === variantGroup
										? 'bg-muted text-foreground'
										: 'text-muted-foreground hover:text-foreground',
								)}
								key={item}
								onClick={() => {
									setVariantGroup(item)
									const first = screen.variants.find(
										(candidate) => candidate.group === item,
									)
									if (first) {
										setVariantId(first.id)
									}
								}}
								type="button"
							>
								{item}
							</button>
						))}
						<Divider />
					</>
				)}
				{screen.variants
					.filter((item) => item.group === (variantGroup ?? item.group))
					.map((item) => (
						<button
							className={cn(
								'rounded-full border px-3 py-1 font-medium text-xs transition-colors',
								item.id === variant?.id
									? 'border-lib bg-lib/10 text-lib'
									: 'border-border text-muted-foreground hover:text-foreground',
							)}
							key={item.id}
							onClick={() => setVariantId(item.id)}
							type="button"
						>
							{item.label}
						</button>
					))}
				{(variant?.description || screen.description) && (
					<span className="block basis-full truncate text-muted-foreground text-xs">
						{variant?.description || screen.description}
					</span>
				)}
			</div>

			{variant && (
				<div className="flex flex-wrap justify-center gap-10 bg-background px-4 py-8">
					{PLATFORMS.map((platform) => (
						<Frame
							capture={printCapture(pathOf(screen, variant), platform.id)}
							key={platform.id}
							label={`${platform.label} · ${variant.label}`}
							missing={
								variant.platforms && !variant.platforms.includes(platform.id)
									? `Not on ${platform.label}`
									: undefined
							}
							screen={platform.screen}
							size="md"
						/>
					))}
				</div>
			)}
		</div>
	)
}
