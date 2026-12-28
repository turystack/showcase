import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-server/shutdown')({
	component: Page,
})

/** Read from `nestjs-server/README.md`, "Shutdown". */
const steps = [
	"GET /health answers 503 { status: 'draining' }; no new connections",
	'The requests in flight finish, up to shutdownTimeoutMilliseconds',
	'app.close() runs the destroy and shutdown hooks, after the last response',
	'The process exits 0 when every request was answered, 1 otherwise',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Shutdown
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Server.create handles SIGTERM and SIGINT once. It drains, then closes:
					no request is cut by a deploy.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The order</h2>
				<ol className="max-w-3xl list-decimal space-y-2 pl-5 text-muted-foreground">
					{steps.map((step) => (
						<li key={step}>{step}</li>
					))}
				</ol>
				<p className="text-muted-foreground text-sm">
					From the drain on, every response carries Connection: close. Past the
					timeout, the connections are closed.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					shutdownTimeoutMilliseconds
				</h2>
				<CodeBlock
					code={`Server.create(AppModule, (config) => ({
  …,
  shutdownTimeoutMilliseconds: config.get('SHUTDOWN_TIMEOUT_MILLISECONDS'),
}))`}
					filename="main.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					25000 by default: below the 30 seconds ECS waits between SIGTERM and
					SIGKILL, so the pools close before the kill.
				</p>
				<p className="text-muted-foreground text-sm">
					A project reads it from SHUTDOWN_TIMEOUT_MILLISECONDS, in the
					envSchema of @turystack/nestjs-config.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Why not enableShutdownHooks
				</h2>
				<p className="text-muted-foreground">
					Nest's enableShutdownHooks is not called: it runs the destroy hooks
					before it closes the server.
				</p>
				<p className="text-muted-foreground text-sm">
					The database pool, the Redis client and the event publisher close
					after the last response, never under it.
				</p>
			</div>
		</div>
	)
}
