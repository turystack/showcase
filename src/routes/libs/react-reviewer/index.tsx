import { createFileRoute } from '@tanstack/react-router'

import listLight from '@/assets/react-reviewer/list.png'
import listDark from '@/assets/react-reviewer/list-dark.png'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { ThemedCapture } from '@/components/docs/ThemedCapture'

export const Route = createFileRoute('/libs/react-reviewer/')({
	component: Page,
})

/** Read from `ReactReviewerOptions` in `src/server/gate.ts`. */
const options = [
	{
		default: "the app folder's name",
		description: "The app's name in the records",
		name: 'app',
		type: 'string',
	},
	{
		default: '.review at the workspace root',
		description: 'Where the records go. Apps of one workspace share it',
		name: 'directory',
		type: 'string',
	},
	{
		default: 'cases in the folder of the records',
		description: 'Where the test cases are, a file per feature',
		name: 'cases',
		type: 'string',
	},
	{
		default: "'bottom'",
		description:
			'Where the bar starts: bottom, bottom-right, bottom-left, top-right or top-left. Whoever moves it keeps their own choice',
		name: 'position',
		type: 'Position',
	},
]

const switches = [
	{
		description: "In the environment or in the app's .env: no script, no route",
		name: 'REACT_REVIEWER=off',
		type: 'project',
	},
	{
		description: 'Gone from this browser until someone opens with ?reviewer=on',
		name: '?reviewer=off',
		type: 'browser',
	},
	{
		description:
			'Shows it inside an iframe or in an automated browser, where it stays out by default',
		name: '?reviewer=on',
		type: 'tab',
	},
]

const steps = [
	{
		description:
			'Click an element, drag an area, or press P for the whole page. The shortcut closes nothing, so an open dialog or menu can be marked too',
		name: 'Review',
		type: 'Alt+R',
	},
	{
		description:
			'What applies to the whole product. No place on the screen, no screenshot',
		name: 'Note',
		type: 'general',
	},
	{
		description:
			'Every mark, by screen. Press one to go to where it was made: the list stays open',
		name: 'List',
		type: 'marks',
	},
	{
		description: 'Before and after a resolved mark, to approve or reopen',
		name: 'Check',
		type: 'resolved',
	},
	{
		description: 'Closes the round. The next mark opens another',
		name: 'Done',
		type: 'round',
	},
	{
		description:
			'What this screen does, for a person to answer. Only in a project with cases',
		name: 'Test cases',
		type: 'cases',
	},
]

/** Read from `POSITIONS` in `src/positions.ts`. */
const positions = [
	{
		className: 'top-1.5 left-1.5',
		name: 'top-left',
	},
	{
		className: 'top-1.5 right-1.5',
		name: 'top-right',
	},
	{
		className: 'bottom-1.5 left-1.5',
		name: 'bottom-left',
	},
	{
		className: 'bottom-1.5 left-1/2 -translate-x-1/2',
		name: 'bottom',
	},
	{
		className: 'right-1.5 bottom-1.5',
		name: 'bottom-right',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/react-reviewer
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A floating bar for the Vite and Next.js dev servers: mark any part of
					a screen with a comment, and each mark becomes a JSON record with its
					screenshots, for an agent to resolve. It also shows the test cases of
					the open screen, for a person to answer.
				</p>
			</div>

			<ThemedCapture
				alt="A page of orders with numbered marks on it, and the list of marks open beside it"
				caption="The number on the page is the number on the card."
				dark={listDark}
				light={listLight}
			/>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Add</h2>
				<CodeBlock
					code="pnpm add -D @turystack/react-reviewer"
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					One line in the app's Vite config, and nothing in the app's code.
				</p>
				<CodeBlock
					code={`import { reactReviewer } from '@turystack/react-reviewer/vite'

export default defineConfig({
  plugins: [react(), reactReviewer()],
})`}
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Next.js</h2>
				<p className="max-w-3xl text-muted-foreground">
					Wrap the config and draw the script in the root layout. It only acts
					on next dev, and takes the same options.
				</p>
				<CodeBlock
					code={`// next.config.mjs
import { withReactReviewer } from '@turystack/react-reviewer/next'

export default withReactReviewer({ reactStrictMode: true })`}
					language="ts"
				/>
				<CodeBlock
					code={`// app/layout.tsx, inside <body>
const reviewer =
  process.env.NODE_ENV === 'development' && process.env.REACT_REVIEWER_SCRIPT

{reviewer ? <script {...JSON.parse(reviewer)} /> : null}`}
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground">
					With a proxy.ts that asks for a login, let /@react-reviewer/ through
					in development.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Apps inside a page
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A page that shows apps in an iframe allows the bar of the one on view.
					App | Design page changes between the two bars.
				</p>
				<CodeBlock
					code={`<iframe
  data-react-reviewer-frame={JSON.stringify({
    scenarios: { listOrders: 'empty' },
    session: 'mocked',
  })}
  src="http://shop.localhost:5173"
/>`}
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Remove</h2>
				<p className="max-w-3xl text-muted-foreground">
					Delete those lines. The records stay in .review/, at the workspace
					root. Commit the folder, and leave it out of your formatter: the bar
					has its own order and line breaks. To keep the records on one
					computer, add it to your .gitignore.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<PropsTable props={options} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Only in development
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					It only acts on the dev server: a production build never sees it. On
					the dev server the bar waits for the browser to be idle, so the app
					paints first, and the code that takes screenshots loads with the first
					one.
				</p>
				<PropsTable props={switches} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The bar</h2>
				<PropsTable props={steps} />
				<p className="max-w-3xl text-muted-foreground">
					The arrow at the end folds the bar, and the numbers on the page go
					with it.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Five positions</h2>
				<ul className="grid grid-cols-2 gap-4 sm:grid-cols-5">
					{positions.map(({ className, name }) => (
						<li
							className="space-y-2"
							key={name}
						>
							<div className="relative aspect-video rounded-md border border-border bg-muted">
								<span
									className={`absolute h-1.5 w-8 rounded-full bg-foreground ${className}`}
								/>
							</div>
							<code className="text-muted-foreground text-xs">{name}</code>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground">
					The button with the small screen moves the bar, and the choice stays
					in that browser. The position option sets where it starts. If the bar
					would cover a button of an open dialog, it moves to another position
					until the dialog closes.
				</p>
			</section>
		</div>
	)
}
