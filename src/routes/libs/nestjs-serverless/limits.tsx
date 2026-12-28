import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/libs/nestjs-serverless/limits')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Limits
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What a function does not do as a server does.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Differences</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>No OpenAPI document and no /docs</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>A request ends in 29 s</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>A request or an answer holds 6 MB</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Nothing runs between requests: no timer, no state shared by
							instances
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Variables hold 4 KB in all</span>
					</li>
				</ul>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Database connections
				</h2>
				<p className="text-muted-foreground">
					Each instance opens its own pool. Keep it small and reach Postgres
					through a pooler.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Not exercised on AWS yet
				</h2>
				<p className="text-muted-foreground">
					Proven on Node only. To check on an account before the first real
					stage:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Paths with escaped characters</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Paths that end in a slash</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Paths such as rentals:export under a wildcard</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Permissions, cold start and deploy time</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
