import { createFileRoute } from '@tanstack/react-router'
import { PortalProvider } from '@turystack/react-ui'
import { useEffect, useState } from 'react'

import { findAudience } from '@/data/react-ui-audiences'
import { THEMED_SURFACE, ThemedDefaults } from '@/lib/theme-lab'
import { cn } from '@/lib/utils'

/**
 * One audience screen and nothing else, for the stage's width frames.
 *
 * react-ui breakpoints are viewport media queries. A narrower div on the docs
 * page never trips them, so the phone and tablet frames load this route in an
 * iframe of that width: the iframe is the viewport, and the screen meets the
 * same queries it would meet on a real device.
 *
 * It mirrors the stage's render path — the same surface classes (library
 * palette plus the Theme Lab scope), the same portal host at the end of the
 * box, the same `fill`/`center` fit — so a frame differs from the inline
 * stage in width only. The root route already gives it `TuryProvider` and the
 * Theme Lab, both reading the same storage as the parent page.
 */
function Page() {
	const params = Route.useParams()
	const [overlayHost, setOverlayHost] = useState<HTMLDivElement | null>(null)

	useParentColorScheme()

	const layout = findAudience(params.audience)?.layouts.find(
		(item) => item.id === params.layout,
	)

	if (!layout) {
		return null
	}

	const activeVariant = layout.variants.find(
		(item) => item.id === params.variant,
	)
	const fit = activeVariant?.stage ?? layout.stage ?? 'center'

	return (
		<div
			className={cn(
				'react-ui-surface relative h-dvh overflow-clip bg-background',
				THEMED_SURFACE,
			)}
			style={{
				transform: 'translate(0)',
			}}
		>
			<div className="h-full overflow-auto">
				<PortalProvider container={overlayHost}>
					<ThemedDefaults>
						<div
							className={cn(
								'flex',
								fit === 'fill' ? 'h-full [&>*]:w-full' : 'min-h-full',
							)}
						>
							{fit === 'fill' ? (
								layout.render(params.variant)
							) : (
								<div className="m-auto w-full">
									{layout.render(params.variant)}
								</div>
							)}
						</div>
					</ThemedDefaults>
				</PortalProvider>
			</div>
			<div ref={setOverlayHost} />
		</div>
	)
}

/**
 * The frame wears the scheme of the page around it.
 *
 * Both documents read the same stored preference, so they normally agree on
 * their own. Copying the parent's resolved scheme closes the gap when they do
 * not, and follows a switch made on the docs page while the frame is open.
 */
function useParentColorScheme() {
	useEffect(() => {
		let parentRoot: HTMLElement

		try {
			if (window.parent === window) {
				return
			}
			parentRoot = window.parent.document.documentElement
		} catch {
			// A parent on another origin keeps its scheme to itself.
			return
		}

		const sync = () => {
			const scheme = parentRoot.dataset.colorScheme
			if (scheme !== 'dark' && scheme !== 'light') {
				return
			}
			const root = document.documentElement
			root.classList.remove('light', 'dark')
			root.classList.add(scheme)
			root.dataset.colorScheme = scheme
		}

		// The provider applies the stored scheme in its own effect, which runs
		// after this one; the next frame lands after it.
		const frame = requestAnimationFrame(sync)
		const observer = new MutationObserver(sync)
		observer.observe(parentRoot, {
			attributeFilter: [
				'class',
				'data-color-scheme',
			],
			attributes: true,
		})

		return () => {
			cancelAnimationFrame(frame)
			observer.disconnect()
		}
	}, [])
}

export const Route = createFileRoute(
	'/embed/audience/$audience/$layout/$variant',
)({
	component: Page,
})
