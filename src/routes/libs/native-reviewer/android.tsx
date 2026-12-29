import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/native-reviewer/android')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Android
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Android 10 or later. A Gradle module and one line in the app.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Add the module</h2>
				<p className="max-w-3xl text-muted-foreground">
					The module is in
					node_modules/@turystack/native-reviewer/android/nativereviewer.
					Include it in the settings, then use it only in debug.
				</p>
				<CodeBlock
					code={`debugImplementation(project(":nativereviewer"))`}
					language="kotlin"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Start</h2>
				<p className="max-w-3xl text-muted-foreground">
					Before setContent, from the debug source set.
				</p>
				<CodeBlock
					code={`NativeReviewer.start(application, app = "shop")`}
					language="kotlin"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Allow the local server
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The button talks to this computer over HTTP, so the debug manifest
					needs this.
				</p>
				<CodeBlock
					code={`<application android:usesCleartextTraffic="true" />`}
					language="xml"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The command runs adb reverse on each emulator or phone on the cable.
				</p>
			</section>
		</div>
	)
}
