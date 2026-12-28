import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-serverless/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-serverless
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Runs the same API as AWS Lambda functions, one per audience and
					domain.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-serverless esbuild',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-serverless esbuild',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-serverless esbuild',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-serverless esbuild',
							label: 'bun',
						},
					]}
				/>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Controllers, modules and use-cases stay as they are</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							One function per audience and domain, or the groups you name
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Guards, pipes, interceptors and middlewares run as in the server
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Routes grouped by prefix, within the 300 an API Gateway holds
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>A warmup event that starts a function and runs no route</span>
					</li>
				</ul>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Declare the functions
				</h2>
				<p className="text-muted-foreground">
					One file beside main.ts. The server keeps running from main.ts,
					unchanged.
				</p>
				<CodeBlock
					code={`import { defineServerless } from '@turystack/nestjs-serverless'

import { SharedModule } from './shared.module.js'

export default defineServerless({
  module: SharedModule,
  server: (config) => ({
    cors: { origins: [config.get('CONSOLE_ORIGIN')] },
  }),
})`}
					filename="src/serverless.ts"
					language="ts"
				/>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Build them</h2>
				<CodeBlock
					code={`pnpm build
nestjs-serverless build`}
					filename="terminal"
					language="bash"
				/>
				<CodeBlock
					code={`controllers/console/event/**   → console-event
controllers/console/term/**    → console-term
library routes, unknown paths  → shared`}
					filename="functions"
					language="bash"
				/>
			</div>
		</div>
	)
}
