import { useRouterState } from '@tanstack/react-router'
import type { CSSProperties, PropsWithChildren } from 'react'
import { useEffect, useRef, useState } from 'react'

import { DocsHeader } from '@/components/docs/DocsHeader'
import type { SidebarSection } from '@/components/docs/DocsSidebar'
import { DocsSidebar } from '@/components/docs/DocsSidebar'
import { libraries, libraryAccent } from '@/data/libraries'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'

type LibraryLayoutProps = PropsWithChildren<{
	libraryName?: string
	githubUrl: string
	sections: SidebarSection[]
	contentClassName?: string
	/**
	 * Hand the page the exact height left over and let it scroll its own parts.
	 * A catalogue that scrolls as one document drags its search field off the
	 * top the moment you start reading, which is the one control you still need.
	 */
	fillViewport?: boolean
}>

export function LibraryLayout({
	children,
	contentClassName,
	fillViewport,
	libraryName,
	githubUrl,
	sections,
}: LibraryLayoutProps) {
	const isMobile = useIsMobile()
	const [sidebarOpen, setSidebarOpen] = useState(!isMobile)

	// Turning a tablet crosses the breakpoint with the page open: the menu
	// follows the side it lands on, instead of covering the content.
	useEffect(() => {
		setSidebarOpen(!isMobile)
	}, [
		isMobile,
	])

	const mainRef = useRef<HTMLElement>(null)
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	})

	// The layout outlives its pages, so `<main>` — not the window — is what
	// scrolls, and it would keep the previous page's offset. A hash-only change
	// keeps the pathname, so in-page anchors still land where they point.
	useEffect(() => {
		mainRef.current?.scrollTo({
			top: 0,
		})
	}, [
		pathname,
	])

	const handleToggleSidebar = () => setSidebarOpen((prev) => !prev)
	const handleCloseSidebar = () => setSidebarOpen(false)

	const library = libraries.find((lib) => lib.name === libraryName)
	const accent = library ? libraryAccent(library) : undefined

	return (
		<div
			className="h-screen overflow-hidden"
			style={
				accent
					? ({
							'--lib-accent': accent,
						} as CSSProperties)
					: undefined
			}
		>
			<DocsHeader
				githubUrl={githubUrl}
				libraryName={libraryName}
				onToggleSidebar={handleToggleSidebar}
				sidebarOpen={sidebarOpen}
			/>

			<DocsSidebar
				onClose={handleCloseSidebar}
				open={sidebarOpen}
				sections={sections}
			/>

			<main
				className={cn(
					'fixed top-16 right-0 bottom-0 transition-all duration-300',
					fillViewport ? 'overflow-hidden' : 'overflow-y-auto',
					sidebarOpen && !isMobile ? 'left-64' : 'left-0',
				)}
				ref={mainRef}
			>
				<div
					className={cn(
						'mx-auto max-w-6xl p-8',
						fillViewport && 'flex h-full min-h-0 flex-col',
						contentClassName,
					)}
				>
					{children}
				</div>
			</main>
		</div>
	)
}
