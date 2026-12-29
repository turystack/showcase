import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-config/generated-files')({
	component: Page,
})

const written = [
	{
		description: 'The project and its scheme, with the unit tests',
		name: 'apps/<app>/ios/<Name>.xcodeproj',
		type: 'iOS',
	},
	{
		description: 'The icon and the launch image',
		name: 'AppIcon, LaunchLogo',
		type: 'iOS',
	},
	{
		description: 'The icon, inside the circle the system cuts',
		name: 'app_icon.png',
		type: 'Android',
	},
	{
		description: 'Types, validation, client and queries of the API',
		name: 'clients',
		type: 'both',
	},
	{
		description: 'The String Catalog and the words of Android',
		name: 'texts',
		type: 'both',
	},
]

const yours = [
	{
		description: "The app's code",
		name: 'apps/<app>/ios/<Name>',
		type: 'folder',
	},
	{
		description: 'Its unit tests',
		name: 'apps/<app>/ios/<Name>Tests',
		type: 'folder',
	},
	{
		description: 'Beside the project',
		name: '<Name>-Info.plist',
		type: 'file',
	},
	{
		description: 'Beside the project',
		name: '<Name>.entitlements',
		type: 'file',
	},
	{
		description: 'The Gradle module :<app>',
		name: 'apps/<app>/android',
		type: 'folder',
	},
]

const icon = [
	{
		description: 'Changes the colours of the drawing',
		name: 'colors',
		type: 'object',
	},
	{
		description: 'Its size on the icon, 0.62 by default',
		name: 'scale',
		type: 'number',
	},
	{
		description: 'Its height, in the units of the svg',
		name: 'offset',
		type: 'number',
	},
	{
		description: 'The launch drawing, in the packages that show it',
		name: 'copies',
		type: 'object',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Generated files
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					What generate writes, what stays yours, and how the icon is drawn.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Written for you</h2>
				<PropsTable props={written} />
				<p className="max-w-3xl text-muted-foreground">
					check compares them with what the config gives now. A change by hand
					fails it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Yours</h2>
				<PropsTable props={yours} />
				<p className="max-w-3xl text-muted-foreground">
					Xcode keeps both folders in step: a new Swift file needs no change of
					the project.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The icon</h2>
				<CodeBlock
					code={`icon: {
  source: 'packages/brand/mark.svg',      // a square viewBox and one <g>
  background: '#101114',
  colors: { '#2F6BFF': '#3B85FF' },
  copies: { images: ['packages/mobile-ui/mark.png'] },
}`}
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The drawing is what is inside the &lt;g&gt;. What is outside, and the
					group's own transform, are the web's frame.
				</p>
				<PropsTable props={icon} />
				<p className="max-w-3xl text-muted-foreground">
					The check compares what is seen, not the bytes: another compression is
					not a difference.
				</p>
			</section>
		</div>
	)
}
