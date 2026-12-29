import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/native-reviewer/ios')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">iOS</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					iOS 18 or later. A Swift package and one line in the app.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Add the package</h2>
				<p className="max-w-3xl text-muted-foreground">
					The package is in
					node_modules/@turystack/native-reviewer/ios/NativeReviewer. Add it to
					the app as a local package.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Start</h2>
				<p className="max-w-3xl text-muted-foreground">
					In the init of the app, before any view is made.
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
				<h2 className="font-display font-semibold text-xl">
					Allow the local server
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The button talks to this computer over HTTP, so Info.plist needs this
					key.
				</p>
				<CodeBlock
					code={`<key>NSAppTransportSecurity</key>
<dict>
    <key>NSAllowsLocalNetworking</key>
    <true/>
</dict>`}
					language="xml"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Turn it off for a launch
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Set it in the environment of the scheme.
				</p>
				<CodeBlock
					code={`NATIVE_REVIEWER=off`}
					language="bash"
				/>
			</section>
		</div>
	)
}
