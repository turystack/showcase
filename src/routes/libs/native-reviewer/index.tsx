import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-reviewer/')({
	component: Page,
})

const options = [
	{
		default: '4748',
		description: 'Where the apps find it. Give the same one to start',
		name: '--port',
		type: 'number',
	},
	{
		default: '.review at the workspace root',
		description: 'Where the records go',
		name: '--directory',
		type: 'string',
	},
	{
		default: 'cases in the folder of the records',
		description: 'Where the test cases are',
		name: '--cases',
		type: 'string',
	},
]

const steps = [
	{
		description: 'The screen stands still, dialogs included',
		name: 'Review',
		type: 'button',
	},
	{
		description:
			'Slide a finger: what is under it lights up with its name. Let go to choose',
		name: 'Element',
		type: 'touch',
	},
	{
		description: 'Go to what is around the element and back',
		name: 'Larger, Smaller',
		type: 'buttons',
	},
	{
		description: 'Drag an area, or take the screen as it is',
		name: 'Area, Whole page',
		type: 'buttons',
	},
	{
		description: 'Only here, or everywhere that component is used',
		name: 'Comment',
		type: 'text',
	},
	{
		description: 'Note, List, Test cases and Done, as on the web',
		name: 'More',
		type: 'menu',
	},
]

const fields = [
	{
		description: 'The app, the platform and the screen: shop://ios/orders',
		name: 'url',
		type: 'string',
	},
	{
		description:
			'By testId and position: [testId="orders"] > Item:nth-of-type(2)',
		name: 'element.selector',
		type: 'string',
	},
	{
		description:
			'The file that declares the component. Missing when it cannot be told',
		name: 'component_files',
		type: 'string[]',
	},
	{
		description: 'Always empty',
		name: 'scroll',
		type: 'object',
	},
]

const limits = [
	'SwiftUI does not name what is inside a ForEach. A row of a List is named.',
	'It reads SwiftUI through debug APIs: a new iOS may need a fix here.',
	'A map or a video may come out blank in the screenshot.',
	'What a password field holds is never read.',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/native-reviewer
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A Review button over an iPhone or Android app in development. Each
					mark becomes the same record{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/react-reviewer"
					>
						react-reviewer
					</Link>{' '}
					writes, for an agent to resolve.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Add</h2>
				<CodeBlock
					code="pnpm add -D @turystack/native-reviewer"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Both platforms read it from node_modules. A release build has none of
					it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">iOS</h2>
				<p className="max-w-3xl text-muted-foreground">
					iOS 18 or later. The Swift package is ios/NativeReviewer, and
					Info.plist needs NSAllowsLocalNetworking.
				</p>
				<CodeBlock
					code={`import NativeReviewer

init() {
    NativeReviewer.start(app: "shop")
}`}
					language="swift"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Android</h2>
				<p className="max-w-3xl text-muted-foreground">
					Android 10 or later. The module is android/nativereviewer, from
					debugImplementation. A debug build needs usesCleartextTraffic.
				</p>
				<CodeBlock
					code={`// before setContent, in the debug source set
NativeReviewer.start(application, app = "shop")`}
					language="kotlin"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Open</h2>
				<CodeBlock
					code="pnpm native-reviewer"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Run it at the root of the project: it writes the records, and the
					button stays on the app while it is open. It reaches simulators,
					emulators and an Android phone on the cable, not an iPhone.
				</p>
				<PropsTable props={options} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Use</h2>
				<PropsTable props={steps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What changes in a record
				</h2>
				<PropsTable props={fields} />
				<p className="max-w-3xl text-muted-foreground">
					The path comes from the screen's name in the code: OrderDetailsPage is
					/order-details on both platforms, so one test case serves both.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Limits</h2>
				<ul className="list-disc space-y-2 pl-5 text-muted-foreground">
					{limits.map((limit) => (
						<li key={limit}>{limit}</li>
					))}
				</ul>
			</section>
		</div>
	)
}
