import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-serverless/build')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					nestjs-serverless build
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Cuts the compiled API into one bundle per function.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Command</h2>
				<CodeBlock
					code={`pnpm build                              # dist/ first
nestjs-serverless build                 # the app of this folder
nestjs-serverless build --app apps/api  # another folder`}
					filename="terminal"
					language="bash"
				/>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Output</h2>
				<CodeBlock
					code={`dist-functions/
  console-event/index.mjs
  shared/index.mjs
  plan.json                # each function and its gateway routes`}
					filename="dist-functions"
					language="bash"
				/>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Gateway routes</h2>
				<p className="text-muted-foreground">
					A prefix that is one function’s becomes a wildcard. Where two
					functions share it, the routes are listed.
				</p>
				<CodeBlock
					code={`ANY /api/v1/console/events                → console-event
ANY /api/v1/console/events/{proxy+}       → console-event
$default                                  → shared`}
					filename="routes"
					language="bash"
				/>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What stops the build
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Two functions that answer the same method and path</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>More than 300 gateway routes</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A path segment that is neither a word nor starts with one
							parameter
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
