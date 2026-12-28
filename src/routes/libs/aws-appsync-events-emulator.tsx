import { createFileRoute, Outlet } from '@tanstack/react-router'

import { LibraryLayout } from '@/layout'

import { awsAppsyncEventsEmulatorSections } from '@/data/search-items'

function Page() {
	return (
		<LibraryLayout
			githubUrl="https://github.com/turystack/aws-appsync-events-emulator"
			libraryName="@turystack/aws-appsync-events-emulator"
			sections={awsAppsyncEventsEmulatorSections}
		>
			<Outlet />
		</LibraryLayout>
	)
}

export const Route = createFileRoute('/libs/aws-appsync-events-emulator')({
	component: Page,
})
