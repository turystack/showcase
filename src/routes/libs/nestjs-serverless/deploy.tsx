import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-serverless/deploy')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Deploy
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					@turystack/infra creates the functions; the pipeline builds and ships
					them.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Declare the runtime
				</h2>
				<CodeBlock
					code={`api: service({
  app: 'api',
  memory: 1024,
  migrate: 'pnpm -w run database:migrate',
  runtime: 'serverless',
}),
workers: workers({ app: 'workers' }), // required`}
					filename="infra/infra.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Run bootstrap again before the first up: the deploy role gains the
					grants for the functions.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What a deploy does
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							up creates the functions a commit adds and moves no route
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>The migration runs on Fargate, with the API’s image</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							deploy-api publishes each function as a version nobody calls yet
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every version starts once: one that fails stops the deploy, with
							nothing changed
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>The live alias and the routes move to the new versions</span>
					</li>
				</ul>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Warmup</h2>
				<p className="text-muted-foreground">
					Each function is called every minute, which keeps one instance
					started. Requests that arrive together may still meet a cold one.
				</p>
				<CodeBlock
					code={`{ source: 'turystack.warmup' }  // answers { warm: true }`}
					filename="event"
					language="ts"
				/>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Changing a live stage
				</h2>
				<p className="text-muted-foreground">
					The API is without routes from up to the end of deploy-api, and no
					rollback crosses a change of runtime.
				</p>
			</div>
		</div>
	)
}
