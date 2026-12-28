import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TuryProvider } from '@turystack/react-ui'
import { useState } from 'react'

import { SpotlightSearch } from '@/components/SpotlightSearch'
import { ThemeLabProvider } from '@/lib/theme-lab'

/**
 * The host every react-ui overlay portals into.
 *
 * Both stylesheets on this page declare the same design tokens at `:root`, and
 * this site's is imported second, so it wins. `.react-ui-surface` restores the
 * library's palette for a subtree — but an overlay does not stay in that
 * subtree. Modal, Sheet, Popover, Tooltip, DropdownMenu and Select all render
 * through a portal, which mounts on `document.body`, outside every surface. So
 * a Modal opened from a preview showed its trigger in the library's colours and
 * its contents in this site's, which is exactly the drift these previews exist
 * to rule out.
 *
 * Mounting one host that wears the scope class and naming it as the provider's
 * `portalContainer` puts every portalled surface back inside the library's
 * tokens. It sits at the root rather than inside `ComponentPreview` because the
 * preview box is `overflow-hidden` and 8rem tall: a modal parented there would
 * render in the right colours and be clipped to a strip.
 *
 * It never takes the Theme Lab: themed previews re-point their overlays at the
 * themed host `ThemeLabProvider` mounts. The site's own chrome (the header
 * library picker) re-points at the body, under this site's tokens.
 */
function Root() {
	const [portalHost, setPortalHost] = useState<HTMLElement | null>(null)

	return (
		<TuryProvider
			defaultColorScheme="system"
			portalContainer={portalHost}
		>
			<ThemeLabProvider>
				<SpotlightSearch />
				<Outlet />
				<div
					className="react-ui-surface"
					ref={setPortalHost}
				/>
			</ThemeLabProvider>
		</TuryProvider>
	)
}

export const Route = createRootRoute({
	component: Root,

	notFoundComponent: () => (
		<div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
			<h1 className="font-bold font-display text-4xl">404</h1>
			<p className="text-muted-foreground">Page not found.</p>
		</div>
	),
})
