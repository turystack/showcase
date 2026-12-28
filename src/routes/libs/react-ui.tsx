import { createFileRoute, Outlet, useMatchRoute } from '@tanstack/react-router'

import { LibraryLayout } from '@/layout'

import { uiSections } from '@/data/search-items'

function Page() {
	const matchRoute = useMatchRoute()

	/**
	 * Every audience is a stage now.
	 *
	 * These are screens, not prose: they need the full width the docs column
	 * deliberately withholds, and the stage only fills the window if the shell
	 * hands it the leftover height instead of letting the page scroll. The
	 * overview at `/audiences` is prose about them, so it keeps the reading
	 * column.
	 */
	const insideAudiences = matchRoute({
		fuzzy: true,
		to: '/libs/react-ui/audiences',
	})
	const audiencesOverview = matchRoute({
		to: '/libs/react-ui/audiences',
	})
	const isAudienceStage = !!insideAudiences && !audiencesOverview

	return (
		<LibraryLayout
			contentClassName={
				isAudienceStage ? 'max-w-none px-4 py-4 lg:px-6' : undefined
			}
			fillViewport={isAudienceStage}
			githubUrl="https://github.com/turystack/react-ui"
			libraryName="@turystack/react-ui"
			sections={uiSections}
		>
			<Outlet />
		</LibraryLayout>
	)
}

export const Route = createFileRoute('/libs/react-ui')({
	component: Page,
})
