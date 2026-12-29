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
				<h2 className="font-display font-semibold text-xl">
					Start it in the app
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					One line in each app:{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/native-reviewer/ios"
					>
						iOS
					</Link>{' '}
					and{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/native-reviewer/android"
					>
						Android
					</Link>
					. Nothing to add to a screen.
				</p>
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
		</div>
	)
}
